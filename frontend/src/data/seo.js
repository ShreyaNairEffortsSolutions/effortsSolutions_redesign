import { findAssociatedLegacyPage, getAssociatedLegacyPath } from "./legacyAliases";
import { findLegacyPage, firstContentImage, normalizeLegacyRoute } from "./legacyContent";

const siteUrl = "https://effortz.com";
const home = findLegacyPage("/");
const defaultImage = "/legacy/images/logo.png";

export const defaultSeo = {
  title: home?.title || "IT Software Companies in Abu Dhabi | IT Solutions UAE",
  description:
    home?.description ||
    "Efforts Solutions IT provides dependable software and IT services in the UAE, offering 24/7 support for businesses. Reach out to us today!",
  keywords: home?.keywords || "it software companies in abu dhabi, it solutions company in uae, IT Companies In Abu Dhabi",
  canonical: `${siteUrl}/`,
  robots: home?.robots || "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
  image: defaultImage,
  schema: home?.schema || []
};

function absoluteUrl(value) {
  if (!value) return "";
  const cleaned = value.replace(/\/+$/, "");
  if (/^https?:\/\//i.test(cleaned)) return cleaned;
  return `${siteUrl}${cleaned.startsWith("/") ? cleaned : `/${cleaned}`}`;
}

export function getSeo(pathname) {
  const route = normalizeLegacyRoute(getAssociatedLegacyPath(pathname));
  const legacy = findAssociatedLegacyPage(pathname) || findLegacyPage(route);
  const image = firstContentImage(legacy)?.src || legacy?.openGraph?.["og:image"] || defaultImage;
  const canonical = legacy?.canonical || `${siteUrl}${route === "/" ? "/" : `${route}/`}`;

  return {
    ...defaultSeo,
    title: legacy?.title || defaultSeo.title,
    description: legacy?.description || defaultSeo.description,
    keywords: legacy?.keywords || defaultSeo.keywords,
    robots: legacy?.robots || defaultSeo.robots,
    canonical,
    image: absoluteUrl(image),
    openGraph: legacy?.openGraph || {},
    schema: legacy?.schema || []
  };
}
