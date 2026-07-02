import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal";
import AuroraBackground from "./AuroraBackground";

const EASE = [0.22, 1, 0.36, 1];

// PageHero — reusable, slim, dramatic header used by inner pages.
// Renders a single <h1> with kinetic word reveal. If italicWord is supplied,
// that word is rendered with the editorial italic style inside the same h1.
export default function PageHero({
  eyebrow,
  title,
  italicWord,
  subtitle,
  breadcrumbs = [],
  density = "default"
}) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 8]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.97]);
  // Build the word list, marking the italic word(s) so we can style them.
  const words = title.split(" ");
  const italicWords = italicWord ? italicWord.split(" ") : [];

  return (
    <section
      ref={heroRef}
      className="aurora-stage relative isolate overflow-hidden bg-obsidian pt-20 md:pt-28"
      data-testid="page-hero"
    >
      <AuroraBackground density={density} />
      <div className="absolute inset-0 precision-grid opacity-40" aria-hidden="true" />

      <motion.div className="premium-container relative pb-6 md:pb-9" style={{ y: heroY, opacity: heroOpacity }}>
        {breadcrumbs.length > 0 && (
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-smoke">
              {breadcrumbs.map((b, i) => (
                <React.Fragment key={i}>
                  {b.href ? (
                    <Link to={b.href} className="text-smoke hover:text-vellum">
                      {b.label}
                    </Link>
                  ) : (
                    <span className="text-vellum">{b.label}</span>
                  )}
                  {i < breadcrumbs.length - 1 && <ChevronRight className="h-3 w-3 text-mute" />}
                </React.Fragment>
              ))}
            </nav>
          </Reveal>
        )}

        {eyebrow && (
          <Reveal delay={0.05}>
            <span className="section-index mt-4 inline-flex md:mt-5">{eyebrow}</span>
          </Reveal>
        )}

        <motion.h1
          className="display mt-4 flex max-w-full flex-wrap items-baseline gap-x-[0.22em] gap-y-1 text-[clamp(1.5rem,3.45vw,3.05rem)] md:mt-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.045 } }
          }}
        >
          {words.map((w, i) => {
            const isItalic = italicWords.includes(w);
            return (
              <span key={i} className="inline-block max-w-full min-w-0 overflow-hidden break-words align-baseline pb-[0.18em]">
                <motion.span
                  className={`inline-block ${isItalic ? "font-serif italic gold-accent" : ""}`}
                  style={isItalic ? {
                    background: "linear-gradient(120deg, #e0b97a, #c8954b, #e0b97a)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent"
                  } : undefined}
                  variants={{
                    hidden: { y: "110%", opacity: 0 },
                    visible: { y: 0, opacity: 1, transition: { duration: 0.85, ease: EASE } }
                  }}
                >
                  {w}
                </motion.span>
              </span>
            );
          })}
        </motion.h1>

        {subtitle && (
          <Reveal delay={0.22}>
            <p className="mt-3 max-w-[360px] text-[17px] leading-[1.68] text-smoke sm:max-w-3xl md:mt-4 md:text-[18px]" data-testid="page-hero-subtitle">
              {subtitle}
            </p>
          </Reveal>
        )}
      </motion.div>
    </section>
  );
}
