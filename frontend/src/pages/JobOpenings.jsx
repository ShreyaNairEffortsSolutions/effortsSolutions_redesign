import React from "react";
import { ArrowUpRight, Briefcase, CheckCircle2, Mail, MapPin } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import Magnetic from "../components/Magnetic";
import ButtonLink from "../components/ButtonLink";
import Tilt3D from "../components/Tilt3D";
import { jobOpenings, contact } from "../data/content";

export default function JobOpenings() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Company", href: "/about-us" }, { label: "Job Openings" }]}
        eyebrow="10 · Careers"
        title="Job Openings"
        italicWord="Openings"
        subtitle="We, at Efforts Solution IT, are hiring IT professionals, digital marketing executives and sales associates for our offices in the UAE and India."
      />

      <section className="relative overflow-hidden bg-void text-vellum">
        <div className="premium-container py-8 md:py-10">
          <Reveal>
            <span className="section-index section-index--plain">Current openings</span>
            <h2 className="display mt-5 max-w-3xl text-balance text-[clamp(1.82rem,3.75vw,3rem)]">
              Open <em>roles</em>
            </h2>
            <p className="mt-4 max-w-3xl text-[17px] leading-8 text-smoke">
              {jobOpenings.length} current role profiles from Efforts Solutions IT. Email resume and cover letter to hr@effortz.com.
            </p>
          </Reveal>

          <ul className="mt-7 grid gap-4">
            {jobOpenings.map((job, idx) => (
              <Reveal key={job.title} y={14} delay={idx * 0.04}>
                <Tilt3D max={2.5} glare>
                  <article
                    className="glass-card beam-hover group overflow-hidden p-5"
                    data-testid={`job-row-${idx}`}
                  >
                    <div className="grid gap-5 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-start">
                      <div className="min-w-0">
                        <div className="flex min-w-0 items-start gap-4">
                          <span className="num-badge num-badge--gold shrink-0">
                            <Briefcase className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <h3 className="break-words font-display text-[clamp(1.25rem,1.9vw,1.65rem)] font-semibold leading-tight text-vellum">
                              {job.title}
                            </h3>
                            <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] font-medium leading-6 text-smoke">
                              <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {job.location}</span>
                              <span className="text-mute">·</span>
                              <span>{job.type}</span>
                            </p>
                          </div>
                        </div>
                        <p className="mt-4 text-[16px] leading-7 text-smoke">{job.intro}</p>
                        <p className="mt-3 text-[16px] font-semibold leading-7 text-vellum">{job.summary}</p>
                        <a
                          href={contact.careersEmailHref}
                          className="mt-6 inline-flex items-center gap-2 rounded-full border border-cobalt-soft/50 bg-cobalt/20 px-5 py-3 text-[14px] font-semibold text-vellum transition hover:border-cobalt-soft hover:bg-cobalt/30"
                        >
                          <Mail className="h-4 w-4" />
                          Apply at {job.email}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>

                      <div className="min-w-0 rounded-2xl border border-rule bg-obsidian/35 p-4 md:p-5">
                        <h4 className="flex items-center justify-between gap-3 font-mono text-[12px] font-semibold tracking-[0.12em] text-gold">
                          <span>Responsibilities:</span>
                          <span className="text-[11px] text-smoke">{job.responsibilities.length} points</span>
                        </h4>
                        <ul className="mt-4 grid gap-2 md:grid-cols-2">
                          {job.responsibilities.map((item) => (
                            <li key={item} className="flex min-w-0 items-start gap-2.5 text-[15px] leading-7 text-vellum">
                              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-gold" />
                              <span className="min-w-0 break-words">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </Tilt3D>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.15}>
            <div className="mt-7 glass-card p-5 md:p-6">
              <h3 className="display text-[clamp(1.45rem,2.25vw,2.1rem)]">
                Don't see a role? <em>Send us your CV.</em>
              </h3>
              <p className="mt-4 max-w-2xl text-[16.5px] leading-7 text-smoke">
                Email resume and cover letter to hr@effortz.com.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Magnetic><ButtonLink href={contact.careersEmailHref} variant="primary">Email hr@effortz.com</ButtonLink></Magnetic>
                <Magnetic><ButtonLink href={contact.whatsappHref} variant="secondary" external>WhatsApp</ButtonLink></Magnetic>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
