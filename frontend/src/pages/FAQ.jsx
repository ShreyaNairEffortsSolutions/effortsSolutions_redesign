import React, { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import Magnetic from "../components/Magnetic";
import ButtonLink from "../components/ButtonLink";
import { faqList } from "../data/content";

export default function FAQ() {
  const [open, setOpen] = useState(0);
  const grouped = faqList.reduce((acc, item) => {
    acc[item.category] = acc[item.category] || [];
    acc[item.category].push(item);
    return acc;
  }, {});
  const categories = Object.keys(grouped);

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
        eyebrow="09 · Frequently asked"
        title="Clarify your doubts from our FAQ section"
        italicWord="FAQ"
        subtitle="Frequently asked questions about Efforts Solutions IT, our services, approvals, support and delivery."
      />

      <section className="relative overflow-hidden bg-void text-vellum">
        <div className="premium-container py-8 md:py-10">
          <div className="grid gap-7 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
              <p className="font-serif text-[clamp(1.25rem,1.95vw,1.65rem)] italic leading-snug text-vellum">
                Frequently Asked Questions from teams evaluating IT partners in the UAE.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {categories.map((category) => (
                  <span key={category} className="chip chip--gold !normal-case !tracking-normal">
                    {category}
                  </span>
                ))}
              </div>
              <div className="mt-7">
                <Magnetic>
                  <ButtonLink href="/contact-us" variant="primary">Ask another question</ButtonLink>
                </Magnetic>
              </div>
              </div>
            </Reveal>

            <div className="lg:col-span-8">
              <div className="grid gap-6">
                {categories.map((category) => (
                  <section key={category} className="min-w-0">
                    <span className="section-index section-index--plain">{category}</span>
                    <ul className="mt-4 grid gap-3.5">
                      {grouped[category].map((f) => {
                        const idx = faqList.indexOf(f);
                        const isOpen = open === idx;
                        return (
                          <li key={f.q} className="glass-card beam-hover overflow-hidden">
                            <button
                              type="button"
                              onClick={() => setOpen(isOpen ? -1 : idx)}
                              className="group flex w-full items-start justify-between gap-4 px-5 py-4 text-left md:px-6 md:py-4"
                              aria-expanded={isOpen}
                              aria-controls={`faq-panel-${idx}`}
                              data-testid={`faq-toggle-${idx}`}
                            >
                              <span className="flex min-w-0 items-start gap-4">
                                <span className="num-badge num-badge--gold mt-0.5 shrink-0">
                                  <HelpCircle className="h-4 w-4" />
                                </span>
                                <span className="min-w-0">
                                  <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-gold">{f.category}</span>
                                  <span className="mt-1 block min-w-0 break-words font-display text-[clamp(1.12rem,1.55vw,1.35rem)] font-semibold leading-snug text-vellum">
                                    {f.q}
                                  </span>
                                </span>
                              </span>
                              <span className="shrink-0 num-badge num-badge--gold transition-colors group-hover:bg-gold/20">
                                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                              </span>
                            </button>
                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.div
                                  key="content"
                                  id={`faq-panel-${idx}`}
                                  role="region"
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                                  className="overflow-hidden"
                                >
                                  <div className="px-5 pb-6 pt-0 md:px-14 md:pb-6">
                                    <div className="max-w-3xl space-y-4 text-[16.5px] leading-8 text-smoke md:text-[17px]">
                                      {formatFaqAnswer(f.a).map((part, answerIdx) => (
                                        <p key={`${f.q}-${answerIdx}`} className="break-words">
                                          {part}
                                        </p>
                                      ))}
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function formatFaqAnswer(answer = "") {
  const cleaned = answer.replace(/\s+/g, " ").trim();
  if (!cleaned) return [];

  const stepSplit = cleaned
    .replace(/\s+(Step\s+\d+[:.]?)/gi, "\n$1")
    .replace(/\s+(step:\s*\d+)/gi, "\n$1")
    .replace(/\s+(\*\s+)/g, "\n$1")
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  if (stepSplit.length > 1) return stepSplit;

  const sentences = cleaned.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [cleaned];
  const chunks = [];
  for (let i = 0; i < sentences.length; i += 3) {
    chunks.push(sentences.slice(i, i + 3).join(" ").trim());
  }
  return chunks;
}
