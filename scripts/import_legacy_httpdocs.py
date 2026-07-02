#!/usr/bin/env python3
"""Import public content and SEO metadata from app/httpdocs.zip.

The archive is the source of truth for Effortz legacy content. This script:
- parses sitemap, robots, top-level pages, and live service pages
- extracts page metadata, headings, paragraphs, images, downloads, video/embed refs
- copies public asset folders while excluding source/admin/private areas
- writes deterministic React data modules and an audit report
"""

from __future__ import annotations

import json
import os
import posixpath
import re
import shutil
import zipfile
from collections import Counter
from html import unescape
from pathlib import Path
from urllib.parse import unquote, urljoin, urlparse

import requests
from bs4 import BeautifulSoup, Comment

ROOT = Path(__file__).resolve().parents[1]
ZIP_PATH = ROOT / "httpdocs.zip"
FRONTEND = ROOT / "frontend"
PUBLIC = FRONTEND / "public"
SRC_DATA = FRONTEND / "src" / "data"
REPORT_DIR = ROOT / "legacy-audit"
CANONICAL_HOST = "https://effortz.com"
LIVE_SITEMAP_URL = f"{CANONICAL_HOST}/sitemap.xml"
REQUEST_TIMEOUT = 25

PUBLIC_ASSET_DIRS = {
    "images",
    "image",
    "video",
    "css",
    "js",
    "fonts",
    "accu-css",
    "accu-js",
    "accu-images",
    "ES",
    "Legal",
    "CaseStudy",
    "QRCode",
    "VCF",
    "identity",
}

UNSAFE_TOP_DIRS = {
    "Acme",
    "Analytics",
    "App_Code",
    "bk_Globalconservationseries",
    "ngtc",
    "service/bk",
    "GoogleLogin",
    "demo",
}

PAGE_EXTS = {".aspx", ".html", ".htm"}
ASSET_EXTS = {
    ".png",
    ".jpg",
    ".jpeg",
    ".gif",
    ".webp",
    ".svg",
    ".ico",
    ".mp4",
    ".webm",
    ".mov",
    ".pdf",
    ".doc",
    ".docx",
    ".xls",
    ".xlsx",
    ".ppt",
    ".pptx",
    ".vcf",
    ".css",
    ".js",
    ".woff",
    ".woff2",
    ".ttf",
    ".eot",
}

DOWNLOAD_EXTS = {
    ".pdf",
    ".doc",
    ".docx",
    ".xls",
    ".xlsx",
    ".ppt",
    ".pptx",
    ".zip",
    ".vcf",
}

VIDEO_EXTS = {".mp4", ".webm", ".mov"}
EXCLUDED_PAGE_STEMS = {
    "test",
    "tester",
    "thankyou",
    "feedbacksuccess",
    "pagenotfound",
    "htmlpage1",
    "web2lead",
    "google3987979288910307",
}

ALIASES = {
    "/default": "/",
    "/index": "/",
    "/home": "/",
    "/service/salesforce-consulting-services": "/service/salesforce_consulting_services",
    "/service/aws-consulting-migration-services": "/service/AWS_Consulting_Migration_Services",
    "/service/best-data-recovery-software": "/service/best_data_recovery_software",
    "/service/ecommerce": "/service/eCommerce",
}

BOILERPLATE_HEADINGS = {
    "contact info",
    "quick links",
    "useful links",
}

CONTENT_SELECTORS = (
    "article",
    ".sidebar-page-container .content-side .inner-box",
    ".sidebar-page-container .content-side",
    ".blog-single .inner-box",
    ".news-block .inner-box",
    ".service-details .inner-box",
    ".project-detail .inner-box",
    ".inner-box",
    ".blog-details",
    ".text",
    "main",
    ".main-content",
    ".content",
    ".auto-container",
)

BOILERPLATE_PREFIXES = (
    "our company our clients",
    "our services rpa",
    "our solutions erp",
    "home about",
    "copyright",
    "all rights reserved",
    "follow us",
    "quick links",
)


def new_session() -> requests.Session:
    session = requests.Session()
    session.headers.update(
        {
            "User-Agent": "Mozilla/5.0 (compatible; EffortzParityImporter/1.0)",
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        }
    )
    return session


def read_text(zf: zipfile.ZipFile, name: str) -> str:
    raw = zf.read(name)
    for enc in ("utf-8-sig", "utf-8", "windows-1252", "latin-1"):
        try:
            return raw.decode(enc)
        except UnicodeDecodeError:
            continue
    return raw.decode("utf-8", "ignore")


def clean_html(value: str) -> str:
    value = re.sub(r"<%--.*?--%>", " ", value, flags=re.S)
    value = re.sub(r"<%@.*?%>", " ", value, flags=re.S)
    value = re.sub(r"<%=? .*?%>", " ", value, flags=re.S)
    return value


def clean_text(value: str) -> str:
    value = unescape(value or "")
    value = value.replace("\xa0", " ")
    value = re.sub(r"\s+", " ", value)
    value = re.sub(r'^["\']?\s*>+', "", value)
    value = re.sub(r'^["\']?\s*style=["\'][^"\']*["\']\s*>?', "", value, flags=re.I)
    value = re.sub(r"\s+([,.;:?!])", r"\1", value)
    value = value.replace("'>ReadMore..", "").replace("ReadMore..", "")
    return value.strip(" \t\r\n-·|")


def first_url_candidate(value: str) -> str:
    value = clean_text(value)
    if not value:
        return ""
    return value.split(",", 1)[0].strip().split(" ", 1)[0].strip()


def route_from_source(source: str) -> str:
    rel = source.removeprefix("httpdocs/")
    stem = rel.rsplit(".", 1)[0]
    if stem.lower() in {"index", "default"}:
        return "/"
    return "/" + stem


def normalize_route(route: str, apply_aliases: bool = True) -> str:
    if not route:
        return "/"
    if route.startswith(CANONICAL_HOST):
        route = urlparse(route).path
    if route.startswith("http"):
        route = urlparse(route).path
    route = unquote(route)
    route = route.split("#", 1)[0].split("?", 1)[0]
    if not route.startswith("/"):
        route = "/" + route
    route = re.sub(r"/+", "/", route)
    route = re.sub(r"\.(aspx|html|htm)$", "", route, flags=re.I)
    route = route.rstrip("/") or "/"
    if apply_aliases:
        route = ALIASES.get(route, route)
    return route


def canonical_for(route: str) -> str:
    return f"{CANONICAL_HOST}{'/' if route == '/' else route + '/'}"


def safe_asset_path(value: str, source_dir: str) -> str | None:
    if not value:
        return None
    value = clean_text(value)
    if value.startswith(("data:", "mailto:", "tel:", "javascript:")):
        return None
    parsed = urlparse(value)
    if parsed.scheme in {"http", "https"}:
        return value
    path = unquote(parsed.path)
    if not path:
        return None
    path = path.replace("\\", "/")
    if path.startswith("~"):
        path = path[1:]
    if path.startswith("../"):
        if source_dir:
            path = posixpath.normpath(posixpath.join(source_dir, path))
        else:
            while path.startswith("../"):
                path = path[3:]
    elif path.startswith("./"):
        path = posixpath.normpath(posixpath.join(source_dir, path[2:]))
    elif not path.startswith("/"):
        path = posixpath.normpath(posixpath.join(source_dir, path))
    else:
        path = path.lstrip("/")
    path = path.lstrip("/")
    if not path or path.startswith("../"):
        return None
    return "/legacy/" + path


def safe_live_asset_path(value: str, page_url: str) -> str | None:
    if not value:
        return None
    value = clean_text(value)
    if value.startswith(("data:", "mailto:", "tel:", "javascript:")):
        return None
    absolute = urljoin(page_url, value)
    parsed = urlparse(absolute)
    host = parsed.netloc.lower().removeprefix("www.")
    if parsed.scheme in {"http", "https"} and host not in {"effortz.com"}:
        return absolute
    path = unquote(parsed.path or "")
    if not path or path == "/":
        return None
    path = re.sub(r"/+", "/", path).lstrip("/")
    return "/legacy/" + path


def zip_name_from_legacy(src: str) -> str | None:
    if not src or not src.startswith("/legacy/"):
        return None
    return "httpdocs/" + src.removeprefix("/legacy/")


def first_meta(soup: BeautifulSoup, selector: str, attr: str = "content") -> str:
    node = soup.select_one(selector)
    return clean_text(node.get(attr, "")) if node else ""


def parse_schema(soup: BeautifulSoup) -> list[object]:
    schemas = []
    for node in soup.select('script[type="application/ld+json"]'):
        text = node.string or node.get_text(" ", strip=True)
        text = clean_text(text)
        if not text:
            continue
        try:
            schemas.append(json.loads(text))
        except Exception:
            schemas.append(text)
    return schemas


def choose_content_root(soup: BeautifulSoup, hint: str = ""):
    hint_terms = {
        term
        for term in re.sub(r"[^a-z0-9]+", " ", (hint or "").lower()).split()
        if len(term) > 4
    }
    for selector in CONTENT_SELECTORS:
        best = None
        best_score = -1
        for node in soup.select(selector):
            text = clean_text(node.get_text(" ", strip=True))
            if len(text) < 220:
                continue
            lower = text.lower()
            if "lorem ipsum" in lower and len(text) < 900:
                continue
            score = sum(1 for term in hint_terms if term in lower)
            if score > best_score:
                best = node
                best_score = score
        if best is not None:
            return best
    return soup


def extract_headings(root) -> list[str]:
    headings = []
    for tag in root.find_all(re.compile("^h[1-6]$")):
        text = clean_text(tag.get_text(" ", strip=True))
        key = text.lower()
        if (
            text
            and text not in headings
            and len(text) <= 180
            and key not in BOILERPLATE_HEADINGS
            and "style=" not in key
            and "lorem ipsum" not in key
        ):
            headings.append(text)
    return headings


def extract_paragraphs(root, scoped: bool, limit: int) -> list[str]:
    paragraphs = []
    seen_text = set()
    selector = "p, li" if scoped else "main p, article p, .main-content p, .content p, .auto-container p, p, li"
    min_len = 10 if scoped else 38
    for tag in root.select(selector):
        text = clean_text(tag.get_text(" ", strip=True))
        lower = text.lower()
        if (
            len(text) < min_len
            or lower in seen_text
            or "window." in lower
            or "var " in lower
            or "lorem ipsum" in lower
            or lower.startswith(BOILERPLATE_PREFIXES)
        ):
            continue
        seen_text.add(lower)
        paragraphs.append(text)
        if len(paragraphs) >= limit:
            break
    return paragraphs


def description_from_body(paragraphs: list[str]) -> str:
    body = next((item for item in paragraphs if len(item) >= 80), paragraphs[0] if paragraphs else "")
    if not body:
        return ""
    body = re.sub(r"\s+", " ", body).strip()
    if len(body) <= 165:
        return body
    cutoff = body.rfind(".", 0, 165)
    if cutoff >= 90:
        return body[: cutoff + 1]
    clipped = body[:162].rstrip(" ,.;:")
    clipped = clipped.rsplit(" ", 1)[0] if " " in clipped else clipped
    return clipped + "..."


def repair_mismatched_description(description: str, title: str, h1: str, paragraphs: list[str]) -> str:
    hint = f"{title} {h1}".lower()
    desc = (description or "").lower()
    if "trusted sites" in hint and ("instagram" in desc or "contact button" in desc):
        return description_from_body(paragraphs) or description
    return description


def parse_page(zf: zipfile.ZipFile, source: str) -> dict:
    html = clean_html(read_text(zf, source))
    soup = BeautifulSoup(html, "html.parser")

    for tag in soup(["script", "style", "noscript"]):
        tag.decompose()
    for comment in soup.find_all(string=lambda s: isinstance(s, Comment)):
        comment.extract()

    source_dir = posixpath.dirname(source.removeprefix("httpdocs/"))
    if source_dir == ".":
        source_dir = ""

    title = clean_text(soup.title.string if soup.title and soup.title.string else "")
    description = first_meta(soup, 'meta[name="description"]')
    keywords = first_meta(soup, 'meta[name="keywords"]')
    robots = first_meta(soup, 'meta[name="robots"]')
    canonical = ""
    canonical_node = soup.select_one('link[rel="canonical"], link[rel="Canonical"]')
    if canonical_node:
        canonical = clean_text(canonical_node.get("href", ""))

    og = {}
    for node in soup.select("meta[property^='og:'], meta[name^='twitter:']"):
        key = node.get("property") or node.get("name")
        val = clean_text(node.get("content", ""))
        if key and val:
            og[key] = val

    content_root = choose_content_root(soup, title)
    headings = extract_headings(content_root)
    if not headings and content_root is not soup:
        headings = extract_headings(soup)
    h1 = headings[0] if headings else (title.split("|")[0].strip() if title else "")

    paragraphs = extract_paragraphs(content_root, content_root is not soup, 32)
    if not paragraphs and content_root is not soup:
        paragraphs = extract_paragraphs(soup, False, 32)
    description = repair_mismatched_description(description, title, h1, paragraphs)

    images = []
    seen_images = set()
    for img in soup.find_all("img"):
        src = img.get("src") or img.get("data-src") or img.get("data-original")
        legacy = safe_asset_path(src, source_dir)
        if not legacy or legacy in seen_images:
            continue
        seen_images.add(legacy)
        images.append(
            {
                "src": legacy,
                "alt": clean_text(img.get("alt", "")),
                "title": clean_text(img.get("title", "")),
            }
        )

    downloads = []
    videos = []
    seen_downloads = set()
    seen_videos = set()

    def add_download(raw: str, label: str = ""):
        legacy = safe_asset_path(raw, source_dir)
        if not legacy:
            return
        ext = os.path.splitext(urlparse(legacy).path)[1].lower()
        if ext not in DOWNLOAD_EXTS or legacy in seen_downloads:
            return
        seen_downloads.add(legacy)
        downloads.append({"src": legacy, "label": clean_text(label) or os.path.basename(legacy)})

    def add_video(raw: str, title_value: str = ""):
        if not raw:
            return
        parsed = urlparse(raw)
        is_youtube = "youtube.com" in parsed.netloc or "youtu.be" in parsed.netloc
        legacy = raw if is_youtube else safe_asset_path(raw, source_dir)
        if not legacy or legacy in seen_videos:
            return
        ext = os.path.splitext(urlparse(legacy).path)[1].lower()
        if is_youtube or ext in VIDEO_EXTS:
            seen_videos.add(legacy)
            videos.append({"src": legacy, "title": clean_text(title_value) or "Efforts Solutions IT video"})

    for a in soup.find_all("a"):
        add_download(a.get("href"), a.get_text(" ", strip=True))
    for iframe in soup.find_all("iframe"):
        add_video(iframe.get("src"), iframe.get("title"))
    for video in soup.find_all("video"):
        add_video(video.get("src"), video.get("title"))
        for src in video.find_all("source"):
            add_video(src.get("src"), video.get("title"))
    for src in soup.find_all("source"):
        add_video(src.get("src"), src.get("title"))

    return {
        "source": source.removeprefix("httpdocs/"),
        "title": title,
        "description": description,
        "keywords": keywords,
        "robots": robots,
        "canonical": canonical,
        "h1": h1,
        "headings": headings[:20],
        "paragraphs": paragraphs,
        "images": images,
        "downloads": downloads,
        "videos": videos,
        "embeds": [],
        "openGraph": og,
        "schema": parse_schema(soup),
    }


def is_page_not_found(page: dict, html: str = "") -> bool:
    text = f"{page.get('title', '')} {page.get('h1', '')} {' '.join(page.get('headings', [])[:3])}".lower()
    if "page not found" in text or "404" in text and "page" in text:
        return True
    body = clean_text(BeautifulSoup(html, "html.parser").get_text(" ", strip=True)).lower() if html else ""
    return "page not found" in body[:2000]


def parse_live_page(html: str, page_url: str, route: str) -> dict:
    original_html = html
    soup = BeautifulSoup(html, "html.parser")

    title = clean_text(soup.title.string if soup.title and soup.title.string else "")
    description = first_meta(soup, 'meta[name="description"]')
    keywords = first_meta(soup, 'meta[name="keywords"]')
    robots = first_meta(soup, 'meta[name="robots"]')
    canonical_node = soup.select_one('link[rel="canonical"], link[rel="Canonical"]')
    canonical = clean_text(canonical_node.get("href", "")) if canonical_node else ""

    og = {}
    for node in soup.select("meta[property^='og:'], meta[name^='twitter:']"):
        key = node.get("property") or node.get("name")
        val = clean_text(node.get("content", ""))
        if key and val:
            og[key] = val

    schemas = parse_schema(soup)

    for tag in soup(["script", "style", "noscript"]):
        tag.decompose()
    for comment in soup.find_all(string=lambda s: isinstance(s, Comment)):
        comment.extract()

    content_root = choose_content_root(soup, f"{route} {title}")
    headings = extract_headings(content_root)
    if not headings and content_root is not soup:
        headings = extract_headings(soup)
    h1_nodes = [clean_text(tag.get_text(" ", strip=True)) for tag in soup.find_all("h1")]
    h1 = next((item for item in h1_nodes if item), "")
    if not h1:
        h1 = headings[0] if headings else (title.split("|")[0].strip() if title else "")

    paragraphs = extract_paragraphs(content_root, content_root is not soup, 40)
    if not paragraphs and content_root is not soup:
        paragraphs = extract_paragraphs(soup, False, 40)
    description = repair_mismatched_description(description, title, h1, paragraphs)

    images = []
    seen_images = set()
    for img in soup.find_all("img"):
        src = img.get("src") or img.get("data-src") or img.get("data-original")
        legacy = safe_live_asset_path(src, page_url)
        if not legacy or legacy in seen_images:
            continue
        seen_images.add(legacy)
        images.append(
            {
                "src": legacy,
                "alt": clean_text(img.get("alt", "")),
                "title": clean_text(img.get("title", "")),
            }
        )

    downloads = []
    videos = []
    embeds = []
    seen_downloads = set()
    seen_videos = set()
    seen_embeds = set()

    def add_download(raw: str, label: str = ""):
        legacy = safe_live_asset_path(raw, page_url)
        if not legacy:
            return
        ext = os.path.splitext(urlparse(legacy).path)[1].lower()
        if ext not in DOWNLOAD_EXTS or legacy in seen_downloads:
            return
        seen_downloads.add(legacy)
        downloads.append({"src": legacy, "label": clean_text(label) or os.path.basename(legacy)})

    def add_video(raw: str, title_value: str = ""):
        raw = first_url_candidate(raw)
        if not raw:
            return
        absolute = urljoin(page_url, raw)
        parsed = urlparse(absolute)
        is_youtube = "youtube.com" in parsed.netloc or "youtu.be" in parsed.netloc
        legacy = absolute if is_youtube else safe_live_asset_path(raw, page_url)
        if not legacy or legacy in seen_videos:
            return False
        ext = os.path.splitext(urlparse(legacy).path)[1].lower()
        if is_youtube or ext in VIDEO_EXTS:
            seen_videos.add(legacy)
            videos.append({"src": legacy, "title": clean_text(title_value) or "Efforts Solutions IT video"})
            return True
        return False

    def add_embed(raw: str, title_value: str = ""):
        raw = first_url_candidate(raw)
        if not raw:
            return
        absolute = urljoin(page_url, raw)
        if absolute in seen_embeds:
            return
        if add_video(raw, title_value):
            return
        seen_embeds.add(absolute)
        embeds.append({"src": absolute, "title": clean_text(title_value) or "Efforts Solutions IT embed"})

    for a in soup.find_all("a"):
        add_download(a.get("href"), a.get_text(" ", strip=True))
    for iframe in soup.find_all("iframe"):
        add_embed(iframe.get("src") or iframe.get("data-src"), iframe.get("title"))
    for video in soup.find_all("video"):
        add_video(video.get("src") or video.get("data-src"), video.get("title"))
        for src in video.find_all("source"):
            add_video(src.get("src") or src.get("data-src") or src.get("srcset"), video.get("title"))
    for src in soup.find_all("source"):
        add_video(src.get("src") or src.get("data-src") or src.get("srcset"), src.get("title"))

    page = {
        "source": page_url,
        "title": title,
        "description": description,
        "keywords": keywords,
        "robots": robots,
        "canonical": canonical,
        "h1": h1,
        "headings": headings[:24],
        "paragraphs": paragraphs,
        "images": images,
        "downloads": downloads,
        "videos": videos,
        "embeds": embeds,
        "openGraph": og,
        "schema": schemas,
        "liveFinalUrl": page_url,
    }
    page["isPageNotFound"] = is_page_not_found(page, original_html)
    return page


def collect_sitemap(zf: zipfile.ZipFile) -> list[dict]:
    try:
        xml = read_text(zf, "httpdocs/sitemap.xml")
    except KeyError:
        return []
    rows = []
    for block in re.findall(r"<url>(.*?)</url>", xml, flags=re.S | re.I):
        loc_match = re.search(r"<loc>(.*?)</loc>", block, flags=re.S | re.I)
        if not loc_match:
            continue
        loc = clean_text(loc_match.group(1))
        route = normalize_route(loc, apply_aliases=False)
        lastmod_match = re.search(r"<lastmod>(.*?)</lastmod>", block, flags=re.S | re.I)
        priority_match = re.search(r"<priority>(.*?)</priority>", block, flags=re.S | re.I)
        rows.append(
            {
                "loc": canonical_for(route),
                "route": route,
                "lastmod": clean_text(lastmod_match.group(1) if lastmod_match else ""),
                "priority": clean_text(priority_match.group(1) if priority_match else ""),
            }
        )
    deduped = []
    seen = set()
    for row in rows:
        if row["route"] in seen:
            continue
        seen.add(row["route"])
        deduped.append(row)
    return deduped


def collect_live_sitemap(session: requests.Session) -> tuple[list[dict], str]:
    response = session.get(LIVE_SITEMAP_URL, timeout=REQUEST_TIMEOUT, allow_redirects=True)
    response.raise_for_status()
    xml = response.text
    rows = []
    for block in re.findall(r"<url>(.*?)</url>", xml, flags=re.S | re.I):
        loc_match = re.search(r"<loc>(.*?)</loc>", block, flags=re.S | re.I)
        if not loc_match:
            continue
        loc = clean_text(loc_match.group(1))
        route = normalize_route(loc, apply_aliases=False)
        lastmod_match = re.search(r"<lastmod>(.*?)</lastmod>", block, flags=re.S | re.I)
        priority_match = re.search(r"<priority>(.*?)</priority>", block, flags=re.S | re.I)
        rows.append(
            {
                "loc": canonical_for(route),
                "originalLoc": loc,
                "route": route,
                "lastmod": clean_text(lastmod_match.group(1) if lastmod_match else ""),
                "priority": clean_text(priority_match.group(1) if priority_match else ""),
            }
        )
    return rows, xml


def crawl_live_pages(session: requests.Session, sitemap_rows: list[dict], report: dict) -> tuple[dict, list[dict], dict]:
    pages = {}
    valid_sitemap = []
    aliases = {}
    seen_routes = set()

    for row in sitemap_rows:
        route = row["route"]
        original = row.get("originalLoc") or row["loc"]
        path = urlparse(original).path
        if re.search(r"\.(pdf|docx?|xlsx?|pptx?|zip|jpg|jpeg|png|gif|webp)$", path, flags=re.I):
            report.setdefault("liveNonHtmlSitemapAssets", []).append(row)
            continue
        if route in seen_routes:
            aliases[normalize_route(original, apply_aliases=False)] = route
            report.setdefault("liveDuplicateRoutes", []).append({"route": route, "originalLoc": original})
            continue

        url = canonical_for(route)
        try:
            response = session.get(url, timeout=REQUEST_TIMEOUT, allow_redirects=True)
        except Exception as exc:
            report.setdefault("liveFetchErrors", []).append({"route": route, "url": url, "error": repr(exc)})
            continue

        content_type = response.headers.get("content-type", "")
        if "html" not in content_type.lower():
            report.setdefault("liveNonHtmlResponses", []).append(
                {"route": route, "url": url, "status": response.status_code, "contentType": content_type}
            )
            continue

        page = parse_live_page(response.text, response.url, route)
        if page.get("isPageNotFound"):
            alias = find_safe_alias_for_broken_route(route, pages)
            if alias:
                aliases[route] = alias
                report.setdefault("liveBrokenAliases", []).append({"route": route, "alias": alias, "title": page.get("title")})
            else:
                report.setdefault("liveExcludedBrokenPages", []).append({"route": route, "title": page.get("title"), "url": response.url})
            continue

        expected_canonical = canonical_for(route)
        live_canonical = page.get("canonical")
        if should_correct_live_canonical(route, live_canonical, page):
            report.setdefault("correctedCanonicals", []).append(
                {
                    "route": route,
                    "liveCanonical": live_canonical,
                    "correctedCanonical": expected_canonical,
                }
            )
            page["canonical"] = expected_canonical
        elif live_canonical:
            page["canonical"] = live_canonical
        else:
            page["canonical"] = expected_canonical
        page["robots"] = page.get("robots") or "max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        page["source"] = f"live:{response.url}"
        pages[route] = page
        valid_sitemap.append({**row, "loc": expected_canonical})
        seen_routes.add(route)

    return pages, valid_sitemap, aliases


def should_correct_live_canonical(route: str, canonical: str, page: dict) -> bool:
    if not canonical:
        return False
    canonical_route = normalize_route(canonical, apply_aliases=False)
    canonical_lower = canonical.lower()
    page_text = " ".join([route, page.get("title", ""), page.get("h1", "")]).lower()
    if "salesforce" in page_text and "cctv" in canonical_lower:
        return True
    if canonical_route in {"/pagenotfound", "/page-not-found"}:
        return True
    return False


def find_safe_alias_for_broken_route(route: str, pages: dict) -> str | None:
    candidates = []
    if route == "/SharePoint-Solutions-Partner":
        candidates.append("/service/SharePoint-Solutions-Partner")
    if route == "/service/employee-monitoring-software":
        candidates.append("/employee-monitoring-software")
    if route == "/service/salesforce-consulting-services":
        candidates.extend(["/service/salesforce-services", "/service/salesforce_consulting_services"])
    basename = route.split("/")[-1]
    normalized_base = basename.replace("_", "-").lower()
    for existing in pages:
        existing_base = existing.split("/")[-1].replace("_", "-").lower()
        if existing_base == normalized_base:
            candidates.append(existing)
    for candidate in candidates:
        if candidate in pages:
            return candidate
    return None


def page_candidates(zf: zipfile.ZipFile, sitemap: list[dict]) -> tuple[dict[str, str], dict]:
    names = {info.filename for info in zf.infolist() if not info.is_dir()}
    pages = {}
    report = {
        "excludedPages": [],
        "unmappedSitemapRoutes": [],
        "sourceSelection": {},
    }

    def add(route: str, source: str, reason: str):
        stem = Path(source).stem.lower()
        if stem in EXCLUDED_PAGE_STEMS:
            report["excludedPages"].append({"route": route, "source": source.removeprefix("httpdocs/"), "reason": "utility/test page"})
            return
        route = normalize_route(route)
        if route not in pages:
            pages[route] = source
            report["sourceSelection"][route] = {"source": source.removeprefix("httpdocs/"), "reason": reason}

    def find_source_for_route(route: str) -> str | None:
        if route == "/":
            for source in ("httpdocs/index.aspx", "httpdocs/Default.aspx"):
                if source in names:
                    return source
            return None
        variants = [route.strip("/")]
        if route.startswith("/service/"):
            slug = route.split("/")[-1]
            variants.extend(
                [
                    "service/" + slug.replace("-", "_"),
                    "service/" + slug.replace("_", "-"),
                    "service/" + slug,
                    "service/" + slug.lower(),
                    "service/" + slug.upper(),
                ]
            )
        else:
            slug = route.strip("/")
            variants.extend([slug.replace("-", "_"), slug.replace("_", "-")])
        variants.append(ALIASES.get(route, route).strip("/"))
        seen = []
        for base in variants:
            if not base or base in seen:
                continue
            seen.append(base)
            for ext in (".aspx", ".html", ".htm"):
                exact = "httpdocs/" + base + ext
                if exact in names:
                    return exact
                lower = exact.lower()
                for candidate in names:
                    if candidate.lower() == lower:
                        return candidate
        return None

    for row in sitemap:
        source = find_source_for_route(row["route"])
        if source:
            add(row["route"], source, "sitemap")
        else:
            report["unmappedSitemapRoutes"].append(row)

    for info in zf.infolist():
        if info.is_dir():
            continue
        name = info.filename
        if not name.startswith("httpdocs/"):
            continue
        rel = name.removeprefix("httpdocs/")
        if "/" not in rel and Path(rel).suffix.lower() in PAGE_EXTS:
            add(route_from_source(name), name, "top-level public page")
        if rel.startswith("service/") and rel.count("/") == 1 and Path(rel).suffix.lower() in PAGE_EXTS:
            add(route_from_source(name), name, "service public page")

    return pages, report


def is_public_asset(info: zipfile.ZipInfo) -> bool:
    if info.is_dir() or not info.filename.startswith("httpdocs/"):
        return False
    rel = info.filename.removeprefix("httpdocs/")
    ext = Path(rel).suffix.lower()
    parts = rel.split("/")
    top = parts[0]
    if any(rel == unsafe or rel.startswith(unsafe + "/") for unsafe in UNSAFE_TOP_DIRS):
        return False
    if top in PUBLIC_ASSET_DIRS and ext in ASSET_EXTS:
        return True
    if "/" not in rel and ext in ASSET_EXTS:
        return True
    return False


def public_asset_name_index(zf: zipfile.ZipFile) -> dict[str, list[str]]:
    index: dict[str, list[str]] = {}
    for info in zf.infolist():
        if not is_public_asset(info):
            continue
        rel = info.filename.removeprefix("httpdocs/")
        index.setdefault(posixpath.basename(rel).lower(), []).append(rel)
    return index


def fix_missing_references(zf: zipfile.ZipFile, pages: dict, report: dict) -> None:
    names = set(zf.namelist())
    name_index = public_asset_name_index(zf)
    fixed = []
    removed = []
    pending_live = []

    for route, page in pages.items():
        for key in ("images", "downloads", "videos"):
            next_items = []
            for item in page.get(key, []):
                src = item.get("src")
                zip_name = zip_name_from_legacy(src)
                if not zip_name or zip_name in names:
                    next_items.append(item)
                    continue
                basename = posixpath.basename(zip_name).lower()
                candidates = name_index.get(basename, [])
                if candidates:
                    replacement = "/legacy/" + candidates[0]
                    fixed.append({"route": route, "from": src, "to": replacement})
                    item = {**item, "src": replacement}
                    next_items.append(item)
                elif str(page.get("source", "")).startswith("live:"):
                    pending_live.append({"route": route, "src": src, "field": key})
                    next_items.append(item)
                else:
                    removed.append({"route": route, "src": src, "field": key})
            page[key] = next_items

    report["fixedMissingAssetReferences"] = fixed
    report["pendingLiveAssetReferences"] = pending_live
    report["removedMissingAssetReferences"] = removed


def copy_public_assets(zf: zipfile.ZipFile, referenced: set[str]) -> list[dict]:
    target = PUBLIC / "legacy"
    if target.exists():
        shutil.rmtree(target)
    target.mkdir(parents=True, exist_ok=True)

    copied = []
    wanted = set()
    for info in zf.infolist():
        if is_public_asset(info):
            wanted.add(info.filename)
    for src in referenced:
        zip_name = zip_name_from_legacy(src)
        if zip_name:
            wanted.add(zip_name)

    for name in sorted(wanted):
        try:
            info = zf.getinfo(name)
        except KeyError:
            continue
        rel = name.removeprefix("httpdocs/")
        dest = target / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        with zf.open(info) as source, dest.open("wb") as out:
            shutil.copyfileobj(source, out)
        copied.append(
            {
                "src": "/legacy/" + rel,
                "bytes": info.file_size,
                "ext": Path(rel).suffix.lower(),
            }
        )
    return copied


def download_missing_live_assets(session: requests.Session, referenced: set[str], copied: list[dict], report: dict) -> list[dict]:
    copied_srcs = {asset["src"] for asset in copied}
    target = PUBLIC / "legacy"
    downloaded = []
    failed = []

    for src in sorted(ref for ref in referenced if ref.startswith("/legacy/")):
        if src in copied_srcs:
            continue
        rel = src.removeprefix("/legacy/")
        ext = Path(rel).suffix.lower()
        if ext not in ASSET_EXTS:
            continue
        url = f"{CANONICAL_HOST}/{rel}"
        dest = target / rel
        try:
            response = session.get(url, timeout=REQUEST_TIMEOUT, allow_redirects=True)
            response.raise_for_status()
            content_type = response.headers.get("content-type", "")
            if "text/html" in content_type.lower() and ext not in {".html", ".htm"}:
                raise ValueError(f"unexpected html response for asset {url}")
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(response.content)
            item = {"src": src, "bytes": len(response.content), "ext": ext, "source": "live"}
            copied.append(item)
            copied_srcs.add(src)
            downloaded.append({"src": src, "url": url, "bytes": len(response.content)})
        except Exception as exc:
            failed.append({"src": src, "url": url, "error": repr(exc)})

    report["downloadedLiveAssets"] = downloaded
    report["failedLiveAssetDownloads"] = failed
    return copied


def remove_failed_live_asset_references(pages: dict, report: dict) -> None:
    failed_srcs = {item["src"] for item in report.get("failedLiveAssetDownloads", [])}
    if not failed_srcs:
        report["removedFailedLiveAssetReferences"] = []
        return

    removed = []
    for route, page in pages.items():
        for key in ("images", "downloads", "videos"):
            next_items = []
            for item in page.get(key, []):
                if item.get("src") in failed_srcs:
                    removed.append({"route": route, "src": item.get("src"), "field": key})
                    continue
                next_items.append(item)
            page[key] = next_items

    report["removedFailedLiveAssetReferences"] = removed


def js_module(path: Path, body: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(body, encoding="utf-8")


def write_legacy_content(pages: dict, sitemap: list, assets: list, report: dict) -> None:
    page_items = dict(sorted(pages.items(), key=lambda item: (item[0] != "/", item[0].lower())))
    body = f"""// Generated by scripts/import_legacy_httpdocs.py from app/httpdocs.zip.
// Do not hand-edit page copy here; regenerate from the archive when source content changes.

export const legacyPages = {json.dumps(page_items, ensure_ascii=False, indent=2)};

export const legacySitemap = {json.dumps(sitemap, ensure_ascii=False, indent=2)};

export const legacyPublicAssets = {json.dumps(assets, ensure_ascii=False, indent=2)};

export const legacyImportReport = {json.dumps(report, ensure_ascii=False, indent=2)};

const routeLookup = Object.fromEntries(
  Object.keys(legacyPages).map((route) => [route.toLowerCase(), route])
);

export function normalizeLegacyRoute(pathname = "/") {{
  if (!pathname) return "/";
  let route = String(pathname).split("#")[0].split("?")[0];
  if (route.startsWith("https://effortz.com")) route = new URL(route).pathname;
  route = route.replace(/\\.(aspx|html|htm)$/i, "");
  if (!route.startsWith("/")) route = `/${{route}}`;
  route = route.replace(/\\/+/g, "/").replace(/\\/$/, "") || "/";
  return route;
}}

export function findLegacyPage(pathname = "/") {{
  const route = normalizeLegacyRoute(pathname);
  if (legacyPages[route]) return legacyPages[route];
  const key = routeLookup[route.toLowerCase()];
  return key ? legacyPages[key] : null;
}}

export const legacyPageList = Object.entries(legacyPages).map(([route, page]) => ({{ route, ...page }}));

export const legacyServicePages = legacyPageList.filter((page) => page.route.startsWith("/service/"));

export const legacyTechnologyPages = legacyPageList.filter((page) => {{
  const text = `${{page.route}} ${{page.title || ""}} ${{page.keywords || ""}} ${{page.h1 || ""}}`.toLowerCase();
  return !page.route.startsWith("/service/") && (
    text.includes("seo") ||
    text.includes("marketing") ||
    text.includes("cloud") ||
    text.includes("hosting") ||
    text.includes("mobile") ||
    text.includes("website") ||
    text.includes("cyber") ||
    text.includes("sharepoint") ||
    text.includes("erp") ||
    text.includes("technology") ||
    text.includes("business")
  );
}});

export function firstContentImage(page) {{
  const candidates = (page?.images || []).filter((image) => {{
    const src = image.src.toLowerCase();
    const file = src.split("?")[0].split("/").pop() || "";
    return /\.(png|jpe?g|webp|gif)$/i.test(src) &&
      !file.includes("logo") &&
      !file.includes("iso") &&
      !file.includes("favicon") &&
      !file.includes("pattern") &&
      !file.includes("anim-icon") &&
      !src.includes("/icons/") &&
      !src.includes("/clients/") &&
      !src.includes("/identity/") &&
      !src.includes("/qrcode/") &&
      !src.includes("/icons/") &&
      !src.includes("/clients/") &&
      !src.includes("/favicon") &&
      !src.includes("/subscribe-") &&
      !src.includes("/user-") &&
      !src.includes("/pc-1");
  }});
  if (!candidates.length) return null;
  const haystack = `${{page.route || ""}} ${{page.title || ""}} ${{page.h1 || ""}} ${{page.keywords || ""}}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ");
  const terms = Array.from(new Set(haystack.split(" ").filter((term) => term.length > 2)));
  const score = (image) => {{
    const src = image.src.toLowerCase();
    const file = src.split("?")[0].split("/").pop() || "";
    const alt = (image.alt || "").toLowerCase();
    let value = 0;
    terms.forEach((term) => {{
      if (file.includes(term)) value += 4;
      if (alt.includes(term)) value += 2;
    }});
    if (src.includes("/resource/")) value += 1;
    if (/illustration-\\d+|rpa_benefits|wifi6|websafety/i.test(file)) value -= 6;
    return value;
  }};
  return [...candidates].sort((a, b) => score(b) - score(a))[0] || null;
}}

export function pageSummary(page) {{
  return page?.description || page?.paragraphs?.[0] || page?.h1 || page?.title || "";
}}

export function pageLabel(page, route = "") {{
  return page?.h1 || (page?.title || route).split("|")[0].replace(/[-–]\\s*Efforts.*$/i, "").trim();
}}
"""
    js_module(SRC_DATA / "legacyContent.js", body)


def write_aliases(pages: dict, extra_aliases: dict | None = None) -> None:
    aliases = dict(ALIASES)
    aliases.update(extra_aliases or {})
    for route in pages:
        aliases[route + "/"] = route
        aliases[route + ".aspx"] = route
        aliases[route + ".html"] = route
        if "_" in route:
            aliases[route.replace("_", "-")] = route
    body = f"""// Generated by scripts/import_legacy_httpdocs.py from app/httpdocs.zip.

import {{ findLegacyPage, normalizeLegacyRoute }} from "./legacyContent";

export const legacyRouteAliases = {json.dumps(dict(sorted(aliases.items())), ensure_ascii=False, indent=2)};

export function getAssociatedLegacyPath(pathname) {{
  const route = normalizeLegacyRoute(pathname);
  return legacyRouteAliases[route] || route;
}}

export function findAssociatedLegacyPage(pathname) {{
  return findLegacyPage(pathname) || findLegacyPage(getAssociatedLegacyPath(pathname));
}}
"""
    js_module(SRC_DATA / "legacyAliases.js", body)


def write_sitemap_and_robots(sitemap: list, robots: str) -> None:
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    for row in sitemap:
        lines.append("  <url>")
        lines.append(f"    <loc>{row['loc']}</loc>")
        if row.get("lastmod"):
            lines.append(f"    <lastmod>{row['lastmod']}</lastmod>")
        if row.get("priority"):
            lines.append(f"    <priority>{row['priority']}</priority>")
        lines.append("  </url>")
    lines.append("</urlset>")
    (PUBLIC / "sitemap.xml").write_text("\n".join(lines) + "\n", encoding="utf-8")

    robots = robots or "User-agent: *\nDisallow:\nDisallow: /cgi-bin/\nSitemap: https://effortz.com/sitemap.xml\n"
    robots = re.sub(r"Sitemap:\s*\S+", "Sitemap: https://effortz.com/sitemap.xml", robots, flags=re.I)
    (PUBLIC / "robots.txt").write_text(robots.strip() + "\n", encoding="utf-8")


def main() -> None:
    if not ZIP_PATH.exists():
        raise SystemExit(f"Missing {ZIP_PATH}")

    REPORT_DIR.mkdir(parents=True, exist_ok=True)

    session = new_session()

    with zipfile.ZipFile(ZIP_PATH) as zf:
        zip_sitemap = collect_sitemap(zf)
        candidate_sources, report = page_candidates(zf, zip_sitemap)

        zip_pages = {}
        referenced = set()
        for route, source in sorted(candidate_sources.items()):
            try:
                page = parse_page(zf, source)
            except Exception as exc:
                report.setdefault("parseErrors", []).append({"route": route, "source": source, "error": str(exc)})
                continue
            page["canonical"] = canonical_for(route)
            zip_pages[route] = page

        live_sitemap_rows, live_sitemap_xml = collect_live_sitemap(session)
        live_pages, live_sitemap, live_aliases = crawl_live_pages(session, live_sitemap_rows, report)
        parsed_pages = live_pages or zip_pages
        sitemap = live_sitemap or zip_sitemap

        report["zipPageCount"] = len(zip_pages)
        report["zipSitemapUrlCount"] = len(zip_sitemap)
        report["liveRawSitemapUrlCount"] = len(live_sitemap_rows)
        report["liveValidPageCount"] = len(live_pages)
        report["liveValidSitemapUrlCount"] = len(live_sitemap)
        report["liveAliases"] = live_aliases
        report["zipOnlyPagesExcludedFromSitemap"] = sorted(set(zip_pages) - set(live_pages))

        fix_missing_references(zf, parsed_pages, report)
        for page in parsed_pages.values():
            for item in page["images"] + page["downloads"] + page["videos"] + page.get("embeds", []):
                if isinstance(item.get("src"), str) and item["src"].startswith("/legacy/"):
                    referenced.add(item["src"])

        assets = copy_public_assets(zf, referenced)
        assets = download_missing_live_assets(session, referenced, assets, report)
        remove_failed_live_asset_references(parsed_pages, report)
        robots = read_text(zf, "httpdocs/robots.txt") if "httpdocs/robots.txt" in zf.namelist() else ""

    asset_counts = Counter(asset["ext"] or "[none]" for asset in assets)
    report.update(
        {
            "sourceArchive": str(ZIP_PATH),
            "liveSitemapUrl": LIVE_SITEMAP_URL,
            "canonicalHost": CANONICAL_HOST,
            "pageCount": len(parsed_pages),
            "sitemapUrlCount": len(sitemap),
            "publicAssetCount": len(assets),
            "publicAssetBytes": sum(asset["bytes"] for asset in assets),
            "assetExtensionCounts": dict(sorted(asset_counts.items())),
            "excludedTopLevelFolders": sorted(UNSAFE_TOP_DIRS),
        }
    )

    write_legacy_content(parsed_pages, sitemap, assets, report)
    write_aliases(parsed_pages, report.get("liveAliases"))
    write_sitemap_and_robots(sitemap, robots)

    (REPORT_DIR / "legacy-import-report.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps({k: report[k] for k in ("pageCount", "sitemapUrlCount", "publicAssetCount", "publicAssetBytes")}, indent=2))


if __name__ == "__main__":
    main()
