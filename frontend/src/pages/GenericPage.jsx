import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight, CheckCircle2, Download, FileText, Film, Image as ImageIcon, Layers3 } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import Magnetic from "../components/Magnetic";
import ButtonLink from "../components/ButtonLink";
import Tilt3D, { Pointer3DLayer } from "../components/Tilt3D";
import VideoEmbed from "../components/VideoEmbed";
import ScrollMotionFrame from "../components/ScrollMotionFrame";
import { navigation, marqueeItems } from "../data/content";
import { findCatalog, allCatalog } from "../data/catalog";
import { findAssociatedLegacyPage, getAssociatedLegacyPath } from "../data/legacyAliases";
import { legacyPublicAssets } from "../data/legacyContent";

function normalizeText(value = "") {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function isUtilityParagraph(value = "") {
  const text = normalizeText(value);
  return (
    text.length < 24 ||
    text.includes("enterprise solutions it outsourcing digital solutions") ||
    text.includes("all rights reserved") ||
    text.includes("copyright")
  );
}

function isSupportImage(image) {
  const src = image?.src?.toLowerCase?.() || "";
  const file = src.split("?")[0].split("/").pop() || "";
  if (!/\.(png|jpe?g|webp|gif)$/i.test(src)) return false;
  if (file.includes("favicon") || file.includes("pattern") || file.includes("anim-icon")) return false;
  return (
    file.includes("logo") ||
    src.includes("/clients/") ||
    src.includes("/identity/") ||
    src.includes("admcc") ||
    src.includes("icv-identity") ||
    src.includes("iso-") ||
    src.includes("9001-iso") ||
    src.includes("websafety")
  );
}

const legacyAssetBytes = new Map(legacyPublicAssets.map((asset) => [asset.src, asset.bytes || 0]));
const playableLegacyVideos = new Set([
  "/legacy/image/video.mp4",
  "/legacy/images/video.mp4",
  "/legacy/video/AI_Anti_Collision/Ai_Anti_Collision_System.mp4",
  "/legacy/video/Dubai.mp4",
  "/legacy/video/Expo.mp4"
]);

const legacyVideoPosters = {
  "/legacy/image/video.mp4": "/legacy/images/video71sec-4k.webp",
  "/legacy/images/video.mp4": "/legacy/images/video71sec-4k.webp",
  "/legacy/video/Dubai.mp4": "/legacy/images/video-thumb-01-ver03-4k.webp",
  "/legacy/video/Expo.mp4": "/legacy/images/video-still-02b-4k.webp",
  "/legacy/video/AI_Anti_Collision/Ai_Anti_Collision_System.mp4": "/legacy/images/video-still-04-4k.webp"
};

/**
 * GenericPage — covers all `/service/*` and `/solutions/*` slug routes.
 *
 * If the slug exists in the rich catalog (solutionsCatalog + servicesCatalog),
 * we render a fully editorial page with hero image, multi-paragraph
 * description, benefits checklist, and an optional YouTube embed.
 *
 * Otherwise we fall back to a polished shell with breadcrumbs, delivery
 * pillars and related capability links so no link in the original nav
 * ever resolves to a 404.
 */
export default function GenericPage() {
  const { pathname } = useLocation();
  const rich = findCatalog(pathname);
  const legacyPath = getAssociatedLegacyPath(pathname);
  const legacy = findAssociatedLegacyPage(pathname);
  const rawLegacyImages = legacy?.images ?? [];
  const legacySupportImages = rawLegacyImages
    .filter(isSupportImage)
    .filter((image, idx, arr) => arr.findIndex((item) => item.src === image.src) === idx)
    .sort((a, b) => (legacyAssetBytes.get(b.src) || 0) - (legacyAssetBytes.get(a.src) || 0));
  const legacyImages = rawLegacyImages.filter((image) => {
    const src = image.src.toLowerCase();
    const file = src.split("?")[0].split("/").pop() || "";
    return /\.(png|jpe?g|webp|gif)$/i.test(src) &&
      !isSupportImage(image) &&
      !file.includes("logo") &&
      !file.includes("iso") &&
      !file.includes("favicon") &&
      !file.includes("pattern") &&
      !file.includes("anim-icon") &&
      !src.includes("effortz-logo") &&
      !src.includes("effortzl-logo") &&
      !src.includes("small-effortz") &&
      !src.includes("small-logo") &&
      !src.includes("/icons/") &&
      !src.includes("/clients/") &&
      !src.includes("/identity/") &&
      !src.includes("/qrcode/") &&
      !src.includes("websafety") &&
      !src.includes("admcc") &&
      !src.includes("icv-identity") &&
      !src.includes("iso-") &&
      !src.includes("9001-iso") &&
      !src.includes("rpa_benefits-1") &&
      !src.includes("wifi6-2") &&
      !src.includes("/pc-1") &&
      !src.includes("/subscribe-");
  }).sort((a, b) => (legacyAssetBytes.get(b.src) || 0) - (legacyAssetBytes.get(a.src) || 0));
  const richImage = legacyPath !== pathname && legacyImages[0] ? legacyImages[0] : null;
  const detailParagraphPool = uniqueParagraphs([...(legacy?.paragraphs ?? []), ...(rich?.paragraphs ?? [])])
    .filter((paragraph) => !isUtilityParagraph(paragraph));
  const preferredOverview = detailParagraphPool.filter((paragraph) => paragraph.length > 95);
  const richOverviewParagraphs = (preferredOverview.length ? preferredOverview : detailParagraphPool)
    .slice(0, 2);
  const richOverviewKeys = new Set(richOverviewParagraphs.map(normalizeText));
  const legacyDetailParagraphs = detailParagraphPool
    .filter((paragraph) => !richOverviewKeys.has(normalizeText(paragraph)));
  const richBaseBenefits = uniqueParagraphs(rich?.benefits ?? []);
  const supplementalBenefits = uniqueParagraphs([
    ...(legacy?.headings ?? []),
    ...detailParagraphPool
      .filter((paragraph) => paragraph.length >= 48 && paragraph.length <= 210)
      .slice(0, 6)
  ])
    .filter((item) => normalizeText(item) !== normalizeText(legacy?.h1))
    .filter((item) => !richBaseBenefits.some((benefit) => normalizeText(benefit) === normalizeText(item)));
  const richBenefits = uniqueParagraphs([...richBaseBenefits, ...supplementalBenefits]).slice(0, 9);
  const richBenefitKeys = new Set(richBenefits.map(normalizeText));
  const legacyDetailHeadings = (legacy?.headings ?? [])
    .filter((heading) => heading.length > 4 && normalizeText(heading) !== normalizeText(legacy?.h1))
    .filter((heading) => !richBenefitKeys.has(normalizeText(heading)))
    .filter((heading, idx, arr) => arr.findIndex((item) => normalizeText(item) === normalizeText(heading)) === idx);
  const hasRichLegacyDetails = legacyDetailParagraphs.length > 0 || legacyDetailHeadings.length > 0 || legacyImages.length > 1 || legacySupportImages.length > 0 || (legacy?.downloads ?? []).length > 0;
  const richDetailImages = legacyImages.slice(1);
  const detailSignals = uniqueParagraphs([...legacyDetailHeadings, ...richBenefits]).slice(0, 6);

  // Locate this slug across nav.items so we can surface its parent naturally.
  const all = navigation.flatMap((n) => [
    { label: n.label, href: n.href, parent: null },
    ...(n.items ?? []).map((i) => ({ ...i, parent: n.label }))
  ]);
  const match = all.find((i) => i.href === pathname);
  const parent = match?.parent ?? inferParent(pathname, rich, legacy);
  const label = rich?.label ?? match?.label ?? legacy?.h1 ?? humanise(pathname);
  const italic = label.split(" ").slice(-1)[0];

  const related = allCatalog
    .filter((c) => c.slug !== pathname)
    .slice(0, 6);
  const mediaVideos = Array.from(
    new Map([...(legacy?.videos ?? []), ...(rich?.videos ?? [])].map((video) => [video.src, video])).values()
  ).filter(isPlayableVideo);
  const mediaEmbeds = Array.from(
    new Map((legacy?.embeds ?? []).map((embed) => [embed.src, embed])).values()
  );
  const legacyVideos = (legacy?.videos ?? []).filter(isPlayableVideo);
  const legacyEmbeds = legacy?.embeds ?? [];
  const legacyDownloads = legacy?.downloads ?? [];
  const pageKind = getPageKind(pathname, parent);
  const heroEyebrow = rich?.eyebrow ?? pageKind;
  const legacyParagraphs = ((legacy?.paragraphs?.length ? legacy.paragraphs : [legacy?.description]) ?? [])
    .filter(Boolean)
    .filter((paragraph) => paragraph.length > 12 && !isUtilityParagraph(paragraph));
  const legacyLeadParagraphs = legacyParagraphs.slice(0, legacyParagraphs.length > 1 ? 2 : 1);
  const legacyBodyParagraphs = legacyParagraphs.slice(legacyLeadParagraphs.length);
  const legacyKeyHeadings = (legacy?.headings ?? [])
    .filter((heading) => heading.length > 4 && normalizeText(heading) !== normalizeText(legacy?.h1))
    .filter((heading, idx, arr) => arr.findIndex((item) => normalizeText(item) === normalizeText(heading)) === idx);
  const safeRouteToken = routeToken(legacy?.route || pathname);

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          parent ? { label: parent, href: navigation.find((n) => n.label === parent)?.href } : null,
          { label }
        ].filter(Boolean)}
        eyebrow={heroEyebrow}
        title={rich?.title ?? legacy?.h1 ?? label}
        italicWord={italic}
        subtitle={rich?.summary ?? legacy?.description ?? label}
      />

      {/* RICH SECTION — hero image + multi-paragraph + benefits */}
      {rich && (
        <section className="relative overflow-hidden bg-void text-vellum">
          <div className="premium-container py-8 md:py-10">
            <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
              <Reveal className="lg:col-span-7">
                <Tilt3D max={4} glare>
                  <div className="cine-frame media-showcase-card relative aspect-[16/9] overflow-hidden">
                    <Pointer3DLayer shift={10} className="absolute inset-0">
                      <img
                        src={richImage?.src || rich.image}
                        alt={richImage?.alt || rich.label}
                        className="legacy-media-image h-full w-full object-contain object-center p-1 md:p-2"
                      />
                    </Pointer3DLayer>
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />
                  </div>
                </Tilt3D>
              </Reveal>

              <Reveal delay={0.08} className="lg:col-span-5">
                <span className="section-index section-index--plain">Overview</span>
                <h2 className="display mt-5 text-balance text-[clamp(1.6rem,2.6vw,2.2rem)]">
                  {rich.label}
                </h2>
                  <div className="mt-4 space-y-3 text-[17px] leading-[1.68] text-smoke">
                  {(richOverviewParagraphs.length ? richOverviewParagraphs : rich.paragraphs.slice(0, 3)).map((p, idx) => (
                    <p key={`${rich.slug}-paragraph-${idx}`}>{p}</p>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Magnetic>
                    <ButtonLink href="/contact-us" variant="primary" testId="rich-cta-primary">
                      Talk to our team
                    </ButtonLink>
                  </Magnetic>
                  {rich.external && (
                    <Magnetic>
                      <ButtonLink href={rich.external} variant="secondary" external>
                        Open {rich.label.split(" ")[0]}
                      </ButtonLink>
                    </Magnetic>
                  )}
                </div>
              </Reveal>
            </div>

            {/* BENEFITS */}
            {richBenefits.length > 0 && (
              <Reveal delay={0.1}>
                <div className="mt-8">
                  <span className="section-index section-index--plain">What you get</span>
                  <h3 className="display mt-5 text-balance text-[clamp(1.4rem,2.4vw,2rem)]">
                    Key <em>benefits</em>
                  </h3>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {richBenefits.map((b, idx) => (
                      <li key={`${rich.slug}-benefit-${idx}`}>
                        <Tilt3D max={2}>
                          <div className="glass-card flex h-full items-start gap-4 p-4">
                            <span className="num-badge num-badge--gold shrink-0">
                              <CheckCircle2 className="h-4 w-4" />
                            </span>
                            <div>
                              <p className="mt-0.5 text-[16px] leading-7 text-vellum">{b}</p>
                            </div>
                          </div>
                        </Tilt3D>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}

            {hasRichLegacyDetails && (
              <Reveal delay={0.1}>
                <div className="mt-7">
                  <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                    <div>
                      <span className="section-index section-index--plain">Details</span>
                      <h3 className="display mt-4 text-balance text-[clamp(1.45rem,2.55vw,2.15rem)]">
                        Content, visuals and <em>delivery signals</em>
                      </h3>
                    </div>
                    {detailSignals.length > 0 && (
                      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3 lg:w-[58%]">
                        {detailSignals.map((signal, idx) => (
                          <div key={`${safeRouteToken}-signal-${idx}`} className="rounded-md border border-rule bg-surface/35 px-3 py-2.5">
                            <p className="min-w-0 break-words text-[13.5px] font-semibold leading-5 text-vellum/90">{signal}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="legacy-detail-panel grid gap-3">
                    {legacyDetailHeadings.length > 0 && (
                      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                        {legacyDetailHeadings.map((heading, idx) => (
                          <ScrollMotionFrame key={`${legacy.route || pathname}-detail-heading-${idx}`} distance={12} rotate={0.4}>
                            <div className="glass-card content-signal-card flex h-full items-start gap-4 p-4">
                              <span className="num-badge num-badge--gold shrink-0">
                                <CheckCircle2 className="h-4 w-4" />
                              </span>
                              <p className="text-[16px] font-semibold leading-7 text-vellum">{heading}</p>
                            </div>
                          </ScrollMotionFrame>
                        ))}
                      </div>
                    )}

                    {legacyDetailParagraphs.length > 0 && (
                      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                        {legacyDetailParagraphs.map((paragraph, idx) => (
                          <ScrollMotionFrame key={`${legacy.route || pathname}-detail-paragraph-${idx}`} distance={12} rotate={0.35}>
                            <div className="glass-card content-copy-card flex h-full gap-4 p-4 md:p-5">
                              <span className="num-badge num-badge--gold mt-1 shrink-0">
                                <FileText className="h-4 w-4" />
                              </span>
                              <p className="text-[16.5px] leading-[1.7] text-smoke md:text-[17px]">{paragraph}</p>
                            </div>
                          </ScrollMotionFrame>
                        ))}
                      </div>
                    )}

                    {richDetailImages.length > 0 && (
                      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                        {richDetailImages.map((image, idx) => (
                        <ScrollMotionFrame key={image.src} distance={8} rotate={0.2} className={idx % 9 === 0 ? "xl:col-span-2" : ""}>
                          <figure className="h-full">
                            <div className="cine-frame media-showcase-card aspect-[16/10] overflow-hidden bg-obsidian">
                              <img src={image.src} alt={image.alt || legacy.h1} loading="lazy" className="legacy-media-image h-full w-full object-contain object-center p-1" />
                            </div>
                            <figcaption className="media-caption">{image.alt || legacy.h1}</figcaption>
                          </figure>
                        </ScrollMotionFrame>
                      ))}
                      </div>
                    )}

                    {legacyDownloads.length > 0 && (
                      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        {legacyDownloads.map((download) => (
                          <a key={download.src} href={download.src} className="glass-card beam-hover flex items-center justify-between gap-4 p-4">
                            <span className="flex min-w-0 items-center gap-3">
                              <Download className="h-4 w-4 shrink-0 text-gold" />
                              <span className="text-[14px] leading-5 text-vellum break-words">{download.label}</span>
                            </span>
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-gold" />
                          </a>
                        ))}
                      </div>
                    )}

                    {legacySupportImages.length > 0 && (
                      <div>
                        <div className="mb-3 flex items-center justify-between gap-4 border-t border-rule pt-4">
                          <span className="section-index section-index--plain">Trust assets</span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-smoke">
                            Certifications · clients · references
                          </span>
                        </div>
                        <div className="grid gap-3 grid-cols-2 md:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-6">
                          {legacySupportImages.map((image, idx) => (
                            <ScrollMotionFrame key={`${image.src}-${idx}`} distance={8} rotate={0.15}>
                              <figure className="glass-card flex h-full min-h-[116px] flex-col items-center justify-center p-4">
                                <img src={image.src} alt={image.alt || legacy.h1 || rich.label} loading="lazy" className="max-h-16 w-full object-contain opacity-90" />
                                {(image.alt || image.title) && (
                                  <figcaption className="mt-3 text-center text-[11px] font-medium uppercase tracking-[0.08em] text-smoke">
                                    {image.alt || image.title}
                                  </figcaption>
                                )}
                              </figure>
                            </ScrollMotionFrame>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            )}

            {/* YOUTUBE EMBED — catalog videos plus any matching video URLs from httpdocs.zip */}
            {(rich.youtube || mediaVideos.length > 0 || mediaEmbeds.length > 0) && (
              <Reveal delay={0.1}>
                <div className="mt-8">
                  <span className="section-index section-index--plain">See it in action</span>
                  <h3 className="display mt-5 text-balance text-[clamp(1.4rem,2.4vw,2rem)]">
                    {mediaEmbeds.length > 0 && !mediaVideos.length && !rich.youtube ? "Location" : "Watch a"} <em>{mediaEmbeds.length > 0 && !mediaVideos.length && !rich.youtube ? "embed" : "walk-through"}</em>
                  </h3>
                  <div className="mt-5 grid gap-4 lg:grid-cols-12 lg:gap-5">
                    <div className="lg:col-span-8">
                      <div className="grid gap-5">
                        {rich.youtube && (
                          <VideoEmbed
                            src={`https://www.youtube.com/embed/${rich.youtube}`}
                            title={`${rich.label} — Efforts Solutions IT`}
                            testId={`rich-youtube-${rich.slug.split("/").pop()}`}
                          />
                        )}
                        {mediaVideos.map((video, idx) => (
                          <LegacyVideo
                            key={video.src}
                            video={video}
                            title={video.title || `${rich.label} video`}
                            testId={`rich-legacy-video-${idx}`}
                          />
                        ))}
                        {mediaEmbeds.map((embed, idx) => (
                          <LegacyEmbed
                            key={embed.src}
                            embed={embed}
                            title={embed.title || `${rich.label} embed`}
                            testId={`rich-legacy-embed-${idx}`}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="lg:col-span-4">
                      <div className="glass-card p-6">
                        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                          <Film className="h-3.5 w-3.5" />
                          Media
                        </span>
                        <h4 className="mt-3 font-display text-[1.2rem] font-medium tracking-tighter text-vellum">
                          {rich.label}
                        </h4>
                        <div className="mt-4 space-y-3">
                          {[...(mediaVideos ?? []), ...(mediaEmbeds ?? [])].slice(0, 5).map((item, idx) => (
                            <div key={`${item.src}-${idx}`} className="flex items-start gap-3 border-t border-rule pt-3 first:border-t-0 first:pt-0">
                              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                              <p className="text-[14px] leading-6 text-smoke">{item.title || item.label || rich.label}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* LEGACY SECTION — content parsed directly from httpdocs.zip/live parity manifest */}
      {!rich && legacy && (
        <section className="relative overflow-hidden bg-void text-vellum">
          <div className="premium-container py-7 md:py-9">
            <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
              <Reveal className="min-w-0 lg:col-span-7">
                <span className="section-index section-index--plain">{pageKind}</span>
                <article className="mt-5">
                  <div className="glass-card content-copy-card p-5 md:p-6">
                    <div className="space-y-4 text-[18px] leading-[1.65] text-vellum md:text-[19px]">
                    {legacyLeadParagraphs.map((p, idx) => (
                      <p key={`${safeRouteToken}-lead-${idx}`}>{p}</p>
                    ))}
                    </div>
                  </div>

                  {legacyBodyParagraphs.length > 0 && (
                    <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                      {legacyBodyParagraphs.slice(0, 12).map((p, idx) => (
                        <ScrollMotionFrame key={`${safeRouteToken}-paragraph-${idx}`} distance={14} rotate={0.45}>
                          <div className="content-copy-card h-full border-l border-rule-strong bg-surface/30 px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
                            <p className="text-[16px] leading-[1.75] text-smoke">{p}</p>
                          </div>
                        </ScrollMotionFrame>
                      ))}
                    </div>
                  )}

                  {legacyBodyParagraphs.length > 12 && (
                    <div className="mt-4 grid gap-3 text-[16px] leading-[1.7] text-smoke md:grid-cols-2">
                      {legacyBodyParagraphs.slice(12).map((p, idx) => (
                        <p key={`${safeRouteToken}-paragraph-extra-${idx}`}>{p}</p>
                      ))}
                    </div>
                  )}
                </article>
              </Reveal>

              <Reveal delay={0.1} className="lg:col-span-5">
                <aside className="space-y-4 lg:sticky lg:top-28">
                  {legacyImages[0] && (
                    <ScrollMotionFrame distance={26} rotate={0.8}>
                      <Tilt3D max={4} glare>
                        <div className="cine-frame media-showcase-card relative aspect-[16/9] overflow-hidden">
                          <Pointer3DLayer shift={10} className="absolute inset-0">
                            <img
                              src={legacyImages[0].src}
                              alt={legacyImages[0].alt || legacy.h1}
                              className="legacy-media-image h-full w-full object-contain object-center p-1 md:p-2"
                            />
                          </Pointer3DLayer>
                          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/75 via-transparent to-transparent" />
                        </div>
                      </Tilt3D>
                    </ScrollMotionFrame>
                  )}

                  <div className="glass-card p-5">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                      <Layers3 className="h-3.5 w-3.5" />
                      Page content
                    </span>
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      <MiniMetric icon={FileText} value={legacyParagraphs.length} label="Topics" />
                      <MiniMetric icon={ImageIcon} value={legacyImages.length + legacySupportImages.length} label="Visuals" />
                      <MiniMetric icon={Film} value={legacyVideos.length + legacyEmbeds.length + legacyDownloads.length} label="Media" />
                    </div>
                  </div>

                  {legacyKeyHeadings.length > 0 && (
                    <div className="glass-card p-5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">Key sections</span>
                      <div className="mt-4 space-y-3">
                        {legacyKeyHeadings.map((heading, idx) => (
                          <div key={`${safeRouteToken}-heading-${idx}`} className="flex items-start gap-3">
                            <span className="num-badge num-badge--gold mt-0.5 shrink-0">
                              <Layers3 className="h-4 w-4" />
                            </span>
                            <p className="text-[15.5px] font-medium leading-6 text-vellum">{heading}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </aside>
              </Reveal>
            </div>

            {legacyImages.length > 1 && (
              <Reveal delay={0.1}>
                <div className="mt-8">
                  <span className="section-index section-index--plain">Photos</span>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                    {legacyImages.slice(1).map((image, idx) => (
                      <ScrollMotionFrame key={image.src} distance={idx === 0 ? 14 : 10} rotate={idx === 0 ? 0.3 : 0.2} className={idx === 0 ? "sm:col-span-2" : ""}>
                        <figure>
                          <div className={`cine-frame media-showcase-card overflow-hidden ${idx === 0 ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
                            <img src={image.src} alt={image.alt || legacy.h1} loading="lazy" className="legacy-media-image h-full w-full object-contain object-center p-1" />
                          </div>
                          <figcaption className="media-caption">
                            {image.alt || legacy.h1}
                          </figcaption>
                        </figure>
                      </ScrollMotionFrame>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {legacySupportImages.length > 0 && (
              <Reveal delay={0.1}>
                <div className="mt-8">
                  <span className="section-index section-index--plain">Trust assets</span>
                  <div className="mt-4 grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 2xl:grid-cols-6">
                    {legacySupportImages.map((image, idx) => (
                      <ScrollMotionFrame key={`${image.src}-${idx}`} distance={10} rotate={0.15}>
                        <figure className="glass-card flex h-full min-h-[116px] flex-col items-center justify-center p-4">
                          <img src={image.src} alt={image.alt || legacy.h1} loading="lazy" className="max-h-16 w-full object-contain opacity-90" />
                          {(image.alt || image.title) && (
                            <figcaption className="mt-3 text-center text-[11px] font-medium uppercase tracking-[0.08em] text-smoke">
                              {image.alt || image.title}
                            </figcaption>
                          )}
                        </figure>
                      </ScrollMotionFrame>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {legacyVideos.length > 0 && (
              <Reveal delay={0.1}>
                <div className="mt-8">
                  <span className="section-index section-index--plain">Video</span>
                  <div className="mt-4 grid gap-4 lg:grid-cols-2">
                    {legacyVideos.map((video, idx) => (
                      <LegacyVideo
                        key={video.src}
                        video={video}
                        title={video.title || `${legacy.h1} video`}
                        testId={`legacy-video-${safeRouteToken}-${idx}`}
                      />
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {legacyEmbeds.length > 0 && (
              <Reveal delay={0.1}>
                <div className="mt-8">
                  <span className="section-index section-index--plain">Embed</span>
                  <div className="mt-4 grid gap-4 lg:grid-cols-2">
                    {legacyEmbeds.map((embed, idx) => (
                      <LegacyEmbed
                        key={embed.src}
                        embed={embed}
                        title={embed.title || `${legacy.h1} embed`}
                        testId={`legacy-embed-${safeRouteToken}-${idx}`}
                      />
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {legacyDownloads.length > 0 && (
              <Reveal delay={0.1}>
                <div className="mt-8">
                  <span className="section-index section-index--plain">Downloads</span>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {legacyDownloads.map((download, idx) => (
                      <a key={download.src} href={download.src} className="glass-card beam-hover flex items-center justify-between gap-4 p-5">
                        <span className="flex items-center gap-4">
                          <span className="num-badge num-badge--gold">
                            <Download className="h-4 w-4" />
                          </span>
                          <span className="min-w-0 break-words text-[15px] leading-6 text-vellum">{download.label}</span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-gold" />
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* RELATED capabilities — for both rich + shell paths */}
      <section className="relative overflow-hidden bg-obsidian text-vellum">
        <div className="premium-container py-8 md:py-10">
          <Reveal>
            <span className="section-index section-index--plain">Related capabilities</span>
            <h2 className="display mt-5 text-balance text-[clamp(1.8rem,3.4vw,2.6rem)]">
              Adjacent <em>capabilities</em>
            </h2>
          </Reveal>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {related.map((r, idx) => (
              <Reveal key={r.slug} y={16} delay={idx * 0.05}>
                <Tilt3D max={3} className="h-full">
                  <Link
                    to={r.slug}
                    className="glass-card beam-hover group flex h-full items-center justify-between gap-4 p-5"
                  >
                    <span className="flex min-w-0 items-center gap-4">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-cobalt-soft" aria-hidden="true" />
                      <span className="min-w-0">
                        <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-gold">{r.eyebrow}</span>
                        <span className="mt-0.5 block text-[15.5px] font-semibold leading-6 text-vellum break-words">
                          <span className="link-underline">{r.label}</span>
                        </span>
                      </span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-mute group-hover:text-cobalt-soft transition" />
                  </Link>
                </Tilt3D>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15} className="mt-8">
            <div className="flex flex-wrap gap-2">
              {marqueeItems.slice(0, 8).map((m) => (
                <span key={m} className="chip chip--gold">{m}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function uniqueParagraphs(items = []) {
  const seen = new Set();
  return items.filter((item) => {
    if (!item) return false;
    const key = normalizeText(item);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function humanise(path) {
  if (!path) return "Page";
  const last = path.split("/").filter(Boolean).pop() ?? "page";
  return last
    .replace(/-/g, " ")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function getPageKind(pathname, parent) {
  if (pathname?.startsWith("/service/")) return "Service";
  if (parent === "Our Solutions" || pathname?.includes("solution") || pathname === "/enterprise-resource-planning") return "Solution";
  if (pathname?.includes("technology") || parent === "Technology Updates") return "Technology update";
  return parent || "Page";
}

function inferParent(pathname, rich, legacy) {
  if (rich?.slug?.startsWith("/service/") || pathname?.startsWith("/service/")) return "Our Services";
  if (rich) return "Our Solutions";
  if (legacy?.route === "/our-solutions") return "Our Solutions";
  if (legacy?.route === "/our-services") return "Our Services";
  return "Technology Updates";
}

function routeToken(path = "") {
  return (path || "page").replace(/[^a-z0-9]/gi, "-").replace(/^-+|-+$/g, "") || "page";
}

function MiniMetric({ icon: Icon, value, label }) {
  return (
    <div className="rounded-md border border-rule bg-obsidian/45 p-3">
      <Icon className="h-3.5 w-3.5 text-gold" />
      <p className="mt-2 font-mono text-[15px] text-vellum">{value}</p>
      <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-smoke">{label}</p>
    </div>
  );
}

function isYouTube(src = "") {
  return /youtube\.com|youtu\.be/i.test(src);
}

function isPlayableVideo(video) {
  const src = video?.src || "";
  if (!src) return false;
  if (isYouTube(src)) return true;
  return playableLegacyVideos.has(src);
}

function normalizeYouTubeSrc(src = "") {
  const embedMatch = src.match(/youtube\.com\/embed\/([^?&/]+)/i);
  const watchMatch = src.match(/[?&]v=([^?&/]+)/i);
  const shortMatch = src.match(/youtu\.be\/([^?&/]+)/i);
  const id = embedMatch?.[1] || watchMatch?.[1] || shortMatch?.[1];
  return id ? `https://www.youtube.com/embed/${id}` : src;
}

function LegacyVideo({ video, title, testId }) {
  if (isYouTube(video.src)) {
    return (
      <ScrollMotionFrame distance={20} rotate={0.6}>
        <VideoEmbed src={normalizeYouTubeSrc(video.src)} title={title} testId={testId} />
      </ScrollMotionFrame>
    );
  }

  return (
    <ScrollMotionFrame distance={20} rotate={0.6}>
      <div className="cine-frame media-showcase-card aspect-video overflow-hidden" data-testid={testId}>
        <video
          src={video.src}
          poster={video.poster || legacyVideoPosters[video.src]}
          title={title}
          controls
          preload="metadata"
          playsInline
          className="h-full w-full object-contain"
        />
      </div>
    </ScrollMotionFrame>
  );
}

function LegacyEmbed({ embed, title, testId }) {
  return (
    <ScrollMotionFrame distance={20} rotate={0.6}>
      <div className="cine-frame media-showcase-card aspect-video overflow-hidden" data-testid={testId}>
        <iframe
          src={embed.src}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-full w-full border-0"
        />
      </div>
    </ScrollMotionFrame>
  );
}
