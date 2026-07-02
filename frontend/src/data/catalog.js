import {
  findLegacyPage,
  firstContentImage,
  legacyPageList,
  legacyPublicAssets,
  legacyServicePages,
  pageLabel,
  pageSummary
} from "./legacyContent";

const serviceOrder = [
  "/service/robotic-process-automation-rpa",
  "/service/it-outsourcing",
  "/service/cyber-security",
  "/service/UAE-web-hosting-solutions",
  "/service/web-development",
  "/service/digital-marketing",
  "/service/wordpress-website",
  "/service/CCTV-security-solutions-abudhabi-uae",
  "/service/web-solutions",
  "/service/migration-to-oracle-cloud",
  "/service/legacy-to-latest-migration",
  "/service/offshore-development-outsourcing",
  "/service/network-security",
  "/service/ar-development",
  "/service/website-design-seo",
  "/service/salesforce-services",
  "/service/on-demand-apps",
  "/service/best-data-recovery-software",
  "/service/kofax-workflow-automation",
  "/service/web-hosting-solutions",
  "/service/CCTV-security-supplier-uae",
  "/service/salesforce-partner-in-abudhabi",
  "/service/pandemic-solutions",
  "/service/aws-consulting-migration-services",
  "/service/ai-ecommerce",
  "/service/eCommerce",
  "/service/codetwo-email-signatures-for-365"
];

const solutionOrder = [
  "/enterprise-resource-planning",
  "/wallet-hr",
  "/ai-agent-recruiter",
  "/service/AI_SafeEye_Solutions",
  "/service/mobile-applications-development",
  "/service/hybrid-application-development",
  "/service/SharePoint-Solutions-Partner",
  "/service/intelligent-content-automation",
  "/Asset-Management-Software",
  "/employee-monitoring-software",
  "/service/intelligent-automation-workflow",
  "/service/best-data-recovery-software",
  "/accu360",
  "/Asset-Management-Software",
  "/service/codetwo-email-signatures-for-365"
];

const titleCleanups = [
  /\s*[-–]\s*Efforts Solutions.*$/i,
  /\s*\|\s*Effortz.*$/i,
  /\s*\|\s*IT Solutions UAE.*$/i
];

function cleanTitle(value = "") {
  return titleCleanups.reduce((text, regex) => text.replace(regex, ""), value).trim();
}

function firstMeaningfulHeading(page) {
  const title = cleanTitle(page?.title || "");
  if (title) return title;
  return pageLabel(page);
}

const legacyAssetBytes = new Map(legacyPublicAssets.map((asset) => [asset.src, asset.bytes || 0]));
const playableLegacyVideos = new Set([
  "/legacy/image/video.mp4",
  "/legacy/images/video.mp4",
  "/legacy/video/AI_Anti_Collision/Ai_Anti_Collision_System.mp4",
  "/legacy/video/Dubai.mp4",
  "/legacy/video/Expo.mp4"
]);

function bestContentImage(page) {
  const candidates = (page?.images || [])
    .map((image) => ({ ...image, bytes: legacyAssetBytes.get(image.src) || 0 }))
    .filter((image) => {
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
        !src.includes("websafety") &&
        !src.includes("admcc") &&
        !src.includes("icv-identity");
    })
    .sort((a, b) => b.bytes - a.bytes);

  return candidates[0] || firstContentImage(page);
}

function catalogCategory(page) {
  const keyword = page?.keywords?.split(",")?.map((item) => item.trim()).find(Boolean);
  if (keyword) return keyword;
  const source = page?.source || "";
  if (source && !source.startsWith("live:")) return source;
  return page?.route?.startsWith("/service/") ? "Service" : "Solution";
}

function catalogItem(route, index = 0) {
  const page = findLegacyPage(route);
  if (!page) return null;
  const image = bestContentImage(page);
  const headings = (page.headings || []).filter((heading) => heading !== page.h1);
  const summary = pageSummary(page);

  const localVideos = legacyPublicAssets
    .filter((asset) => /\.(mp4|webm|mov)$/i.test(asset.src))
    .filter((asset) => playableLegacyVideos.has(asset.src))
    .filter((asset) => {
      if (route === "/service/AI_SafeEye_Solutions") return /anti_collision|safeeye|ai_/i.test(asset.src);
      if (route === "/about-us") return /abudhabi|dubai|expo/i.test(asset.src);
      return false;
    })
    .map((asset) => ({ src: asset.src, title: firstMeaningfulHeading(page) }));

  return {
    slug: route,
    label: firstMeaningfulHeading(page),
    eyebrow: catalogCategory(page),
    title: firstMeaningfulHeading(page),
    image: image?.src || "/legacy/images/resource/illustration-20.png",
    imageAlt: image?.alt || firstMeaningfulHeading(page),
    summary,
    paragraphs: (page.paragraphs?.length ? page.paragraphs : [summary]).slice(0, 8),
    benefits: headings.slice(0, 8),
    youtube: null,
    videos: [...(page.videos || []), ...localVideos],
    downloads: page.downloads || [],
    source: page.source,
    index
  };
}

function unique(items) {
  const seen = new Set();
  return items.filter((item) => {
    if (!item || seen.has(item.slug)) return false;
    seen.add(item.slug);
    return true;
  });
}

export const servicesCatalog = unique([
  ...serviceOrder.map((route, index) => catalogItem(route, index + 1)),
  ...legacyServicePages.map((page, index) => catalogItem(page.route, serviceOrder.length + index + 1))
]);

export const solutionsCatalog = unique(solutionOrder.map((route, index) => catalogItem(route, index + 1)));

export const allCatalog = unique([...solutionsCatalog, ...servicesCatalog]);

export function findCatalog(pathname) {
  const route = pathname?.replace(/\/$/, "") || "/";
  return allCatalog.find((item) => item.slug === route) || null;
}

export const youtubeChannel = {
  url: "https://www.youtube.com/@effortssolutions",
  uploadsPlaylistEmbed: "https://www.youtube.com/embed/videoseries?list=UUjccwhaKh4FMJejS2JwH_cg"
};

export const legacyCatalogPages = legacyPageList;
