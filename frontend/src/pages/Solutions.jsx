import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import Tilt3D, { Pointer3DLayer } from "../components/Tilt3D";
import ScrollMotionFrame from "../components/ScrollMotionFrame";
import Magnetic from "../components/Magnetic";
import ButtonLink from "../components/ButtonLink";
import { solutionsCatalog } from "../data/catalog";

const PAGE_SIZE = 16;

export default function SolutionsPage() {
  const [page, setPage] = useState(1);
  const pageCount = Math.max(1, Math.ceil(solutionsCatalog.length / PAGE_SIZE));
  const pageCards = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return solutionsCatalog.slice(start, start + PAGE_SIZE);
  }, [page]);
  const categories = useMemo(() => buildCategorySummary(solutionsCatalog), []);

  useEffect(() => {
    if (page > pageCount) setPage(pageCount);
  }, [page, pageCount]);

  function goToPage(nextPage) {
    const bounded = Math.min(pageCount, Math.max(1, nextPage));
    setPage(bounded);
    window.requestAnimationFrame(() => {
      document.getElementById("solutions-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Solutions" }]}
        eyebrow="02 · Platforms & products"
        title="Our Solutions"
        italicWord="Solutions"
        subtitle="Top-tier IT solutions in Abu Dhabi and across the UAE. ERP, HR (Wallet HR), AI Agent Recruiter, AI SafeEye, mobile, hybrid, SharePoint, ECM/DMS Doxis, asset management, employee monitoring and KOFAX intelligent automation — proven solutions, delivered."
      />

      {/* Solutions grid */}
      <section className="relative overflow-hidden bg-void text-vellum">
        <div className="premium-container py-8 md:py-10">
          <Reveal>
            <div className="mb-5 grid gap-4 border-b border-rule pb-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div>
                <span className="section-index section-index--plain">Solutions directory</span>
                <p className="mt-2 max-w-3xl text-[16px] leading-7 text-smoke">
                  Showing {pageCards.length} of {solutionsCatalog.length} solution pages.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {categories.slice(0, 8).map((category) => (
                    <span key={category.label} className="chip chip--gold !normal-case !tracking-normal">
                      {category.label} · {category.count}
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:w-[420px]">
                <DirectoryMetric label="Solutions" value={solutionsCatalog.length} />
                <DirectoryMetric label="Shown" value={pageCards.length} />
                <DirectoryMetric label="Groups" value={categories.length} />
                <DirectoryMetric label="Page" value={`${page}/${pageCount}`} />
              </div>
            </div>
          </Reveal>

          <div id="solutions-grid" className="grid auto-rows-fr gap-3 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {pageCards.map((s, idx) => (
              <Reveal key={s.slug} y={20} delay={idx * 0.04}>
                <ScrollMotionFrame distance={18} rotate={0.35} className="h-full">
                  <Tilt3D max={3} className="h-full">
                    <Link
                      to={s.slug}
                      className="glass-card beam-hover group relative flex h-full flex-col overflow-hidden"
                      data-testid={`solution-card-${(page - 1) * PAGE_SIZE + idx}`}
                    >
                      <div className="cine-frame media-showcase-card relative aspect-[16/9] overflow-hidden rounded-none bg-obsidian">
                        <Pointer3DLayer shift={8} className="absolute inset-0">
                          <img
                            src={s.image}
                            alt={s.imageAlt || s.label}
                            loading="lazy"
                            className="legacy-media-image h-full w-full object-contain object-center p-1"
                          />
                        </Pointer3DLayer>
                        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
                      </div>
                      <div className="flex flex-1 flex-col p-4 md:p-5">
                        <span className="mb-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-gold">{s.eyebrow}</span>
                        <h3 className="font-display text-[clamp(1.28rem,1.85vw,1.6rem)] font-semibold leading-snug tracking-tighter text-vellum break-words">
                          <span className="link-underline">{s.label}</span>
                        </h3>
                        <p className="mt-2 text-[16px] leading-7 text-smoke break-words">
                          {s.summary}
                        </p>
                        <span className="mt-auto pt-4 inline-flex items-center gap-2 text-[12.5px] font-semibold text-vellum">
                          Explore solution
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  </Tilt3D>
                </ScrollMotionFrame>
              </Reveal>
            ))}
          </div>

          {pageCount > 1 && (
            <Reveal delay={0.1}>
              <nav className="mt-7 flex flex-col gap-3 border-t border-rule pt-5 sm:flex-row sm:items-center sm:justify-between" aria-label="Solutions pagination">
                <button
                  type="button"
                  className="btn-secondary w-full justify-center !px-4 !py-2.5 sm:w-auto"
                  onClick={() => goToPage(page - 1)}
                  disabled={page === 1}
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Previous
                </button>
                <div className="flex flex-wrap justify-center gap-2">
                  {Array.from({ length: pageCount }, (_, idx) => idx + 1).map((pageNumber) => (
                    <button
                      key={pageNumber}
                      type="button"
                      className={`inline-flex h-10 min-w-10 items-center justify-center rounded-full border px-3 text-[13px] font-semibold transition ${
                        pageNumber === page
                          ? "border-cobalt bg-cobalt text-vellum"
                          : "border-rule-strong text-smoke hover:border-gold/50 hover:text-vellum"
                      }`}
                      onClick={() => goToPage(pageNumber)}
                      aria-current={pageNumber === page ? "page" : undefined}
                    >
                      {pageNumber}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="btn-primary w-full justify-center !px-4 !py-2.5 sm:w-auto"
                  onClick={() => goToPage(page + 1)}
                  disabled={page === pageCount}
                >
                  Next
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </nav>
            </Reveal>
          )}

          {/* Cross-sell + CTAs */}
          <Reveal delay={0.1}>
            <div className="mt-7 flex flex-wrap gap-3">
              <Magnetic>
                <ButtonLink href="/contact-us" variant="primary">Book a demo</ButtonLink>
              </Magnetic>
              <Magnetic>
                <ButtonLink href="https://safeye.ai/" variant="secondary" external>SafeEye AI</ButtonLink>
              </Magnetic>
              <Magnetic>
                <ButtonLink href="/our-services" variant="secondary">Our Services</ButtonLink>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>

    </>
  );
}

function buildCategorySummary(items) {
  const counts = new Map();
  items.forEach((item) => {
    const label = item.eyebrow || "Solution";
    counts.set(label, (counts.get(label) || 0) + 1);
  });
  return Array.from(counts, ([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

function DirectoryMetric({ label, value }) {
  return (
    <div className="rounded-md border border-rule bg-surface/35 px-3 py-2.5">
      <p className="font-mono text-[15px] font-semibold text-vellum">{value}</p>
      <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-smoke">{label}</p>
    </div>
  );
}
