import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getSeo } from "../data/seo";

function setMeta(selector, attr, value) {
  if (!value) return;
  const node = document.head.querySelector(selector);
  if (node) {
    node.setAttribute(attr, value);
    return;
  }
  const meta = document.createElement("meta");
  const nameMatch = selector.match(/meta\[name="([^"]+)"\]/);
  const propertyMatch = selector.match(/meta\[property="([^"]+)"\]/);
  if (nameMatch) meta.setAttribute("name", nameMatch[1]);
  if (propertyMatch) meta.setAttribute("property", propertyMatch[1]);
  meta.setAttribute(attr, value);
  document.head.appendChild(meta);
}

function setCanonical(value) {
  if (!value) return;
  let node = document.head.querySelector('link[rel="canonical"]');
  if (!node) {
    node = document.createElement("link");
    node.setAttribute("rel", "canonical");
    document.head.appendChild(node);
  }
  node.setAttribute("href", value);
}

function setRouteSchema(schema) {
  document.head.querySelectorAll('script[data-route-schema="true"]').forEach((node) => node.remove());
  if (!schema?.length) return;
  schema.forEach((item) => {
    const node = document.createElement("script");
    node.type = "application/ld+json";
    node.dataset.routeSchema = "true";
    node.text = typeof item === "string" ? item : JSON.stringify(item);
    document.head.appendChild(node);
  });
}

export default function RouteSEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getSeo(pathname);
    const twitterCard = (seo.openGraph?.["twitter:card"] || "summary_large_image").replace(/\s+/g, "_");
    document.title = seo.title;

    setMeta('meta[name="description"]', "content", seo.description);
    setMeta('meta[name="keywords"]', "content", seo.keywords);
    setMeta('meta[name="robots"]', "content", seo.robots);
    setCanonical(seo.canonical);
    setMeta('meta[property="og:url"]', "content", seo.canonical);
    setMeta('meta[property="og:title"]', "content", seo.title);
    setMeta('meta[property="og:description"]', "content", seo.description);
    setMeta('meta[property="og:image"]', "content", seo.image);
    setMeta('meta[property="og:image:alt"]', "content", seo.title);
    setMeta('meta[property="og:type"]', "content", seo.openGraph?.["og:type"] || "website");
    setMeta('meta[property="og:site_name"]', "content", seo.openGraph?.["og:site_name"] || "Efforts Solutions IT");
    setMeta('meta[name="twitter:card"]', "content", twitterCard);
    setMeta('meta[name="twitter:title"]', "content", seo.title);
    setMeta('meta[name="twitter:description"]', "content", seo.description);
    setMeta('meta[name="twitter:image"]', "content", seo.image);
    setRouteSchema(seo.schema);
  }, [pathname]);

  return null;
}
