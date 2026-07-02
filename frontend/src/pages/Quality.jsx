import React from "react";
import { CheckCircle2, ClipboardCheck, ShieldCheck, TrendingUp } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import Tilt3D from "../components/Tilt3D";
import { certifications } from "../data/content";

const principles = [
  "Efforts Solutions is committed to maintain the highest quality standards - of people, of processes, of infrastructure.",
  "The quality management system of Effortz conforms to existing quality standards and is flexible enough to incorporate new standards that meet client requirements.",
  "EQMS addresses customer focus, leadership, involvement of people, process approach, system approach to management and continual improvement.",
  "The quality control and quality assurance practices and procedures are implemented throughout project life cycle phases.",
  "The processes defined at Effortz ensure that every delivery to the clients passes through stringent quality measures.",
  "Every day at Effortz, we are committed to continuously exceeding expectations of the client by delighting with the quality of service."
];

const qualityBlocks = [
  {
    icon: ClipboardCheck,
    title: "Customer focus and process approach",
    body: "EQMS addresses customer focus, leadership, involvement of people, process approach, system approach to management and continual improvement."
  },
  {
    icon: ShieldCheck,
    title: "Quality control and assurance",
    body: "The quality control and quality assurance practices and procedures are implemented throughout project life cycle phases."
  },
  {
    icon: TrendingUp,
    title: "Continual improvement",
    body: "Every day at Effortz, we are committed to continuously exceeding expectations of the client by delighting with the quality of service."
  }
];

export default function Quality() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Company", href: "/about-us" }, { label: "Quality Policy" }]}
        eyebrow="12 · Quality policy"
        title="Quality Policy Statement"
        italicWord="Statement"
        subtitle="When it comes to people, processes, and infrastructure, Efforts Solutions IT is committed to the highest quality."
      />

      <section className="relative overflow-hidden bg-void text-vellum">
        <div className="premium-container py-8 md:py-10">
          <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
            <Reveal className="lg:col-span-5">
              <span className="section-index section-index--plain">Principles</span>
              <h2 className="display mt-4 text-balance text-[clamp(1.72rem,2.95vw,2.28rem)]">
                The QMS at <em>Effortz</em> ensures
              </h2>
              <p className="mt-4 text-[17px] leading-7 text-smoke">
                The Objective of EQMS is to ensure customer centricity, quality assurance and continual improvement in every client engagement.
              </p>
              <div className="mt-5 grid grid-cols-3 gap-2">
                {certifications.map((c) => (
                  <div key={c.code} className="rounded-md border border-rule bg-surface/35 p-3">
                    <p className="font-mono text-[12px] font-semibold text-vellum">{c.code}</p>
                    <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-smoke">{c.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <ul className="grid gap-3 lg:col-span-7">
              {principles.map((p, idx) => (
                <Reveal key={p} y={14} delay={idx * 0.04}>
                  <li className="glass-card beam-hover flex items-start gap-4 p-4">
                    <span className="num-badge num-badge--gold shrink-0">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <p className="min-w-0 break-words text-[16.5px] leading-7 text-smoke">{p}</p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={0.12}>
            <div className="mt-7 grid gap-3 md:grid-cols-3">
              {qualityBlocks.map((block, idx) => {
                const Icon = block.icon;
                return (
                  <Tilt3D key={block.title} max={1.8} className="h-full">
                    <div className="glass-card beam-hover flex h-full flex-col p-4 md:p-5">
                      <div className="flex items-center justify-between gap-4">
                        <span className="num-badge num-badge--gold">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-smoke">QMS 0{idx + 1}</span>
                      </div>
                      <h3 className="mt-4 break-words font-display text-[clamp(1.14rem,1.55vw,1.34rem)] font-semibold leading-tight text-vellum">
                        {block.title}
                      </h3>
                      <p className="mt-3 text-[16px] leading-[1.68] text-smoke">{block.body}</p>
                    </div>
                  </Tilt3D>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
