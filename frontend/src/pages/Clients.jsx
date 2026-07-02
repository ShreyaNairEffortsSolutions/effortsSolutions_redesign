import React from "react";
import { ArrowRight, Building2, Globe2, ShieldCheck, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import Tilt3D from "../components/Tilt3D";
import { clientLogos, certifications, contact } from "../data/content";

const clientMetrics = [
  { icon: Building2, value: clientLogos.length, label: "Client references from Effortz.com" },
  { icon: TrendingUp, value: "80%", label: "clients stay with us for more than 10 years" },
  { icon: Globe2, value: "UAE · US · UK · India", label: "office and delivery presence" },
  { icon: ShieldCheck, value: "MCC", label: "approved IT solutions company in the UAE" }
];

export default function Clients() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Clients" }]}
        eyebrow="06 · Our clients"
        title="Our Clients"
        italicWord="Clients"
        subtitle="Efforts Solution IT provides a strong client portfolio in the UAE. We provide the best digital marketing, web designing, and IT solutions services."
      />

      <section className="relative overflow-hidden bg-void text-vellum">
        <div className="premium-container py-8 md:py-10">
          <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
            <Reveal className="lg:col-span-5">
              <span className="section-index section-index--plain">Selected clients</span>
              <h2 className="display mt-4 text-balance text-[clamp(1.72rem,3.35vw,2.7rem)]">
                Strong client <em>portfolio</em> in the UAE
              </h2>
              <p className="mt-4 text-[17px] leading-8 text-smoke">
                Efforts Solution IT provides a strong client portfolio in the UAE. We provide digital marketing, web designing, and IT solutions services for businesses that need a reliable technology partner.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {certifications.map((c) => (
                  <span key={c.code} className="chip chip--gold !normal-case !tracking-normal">
                    {c.standard} {c.code}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="grid gap-3 sm:grid-cols-2">
                {clientMetrics.map((metric, idx) => {
                  const Icon = metric.icon;
                  return (
                    <Tilt3D key={metric.label} max={2} className="h-full">
                      <div className="glass-card beam-hover flex h-full items-start gap-4 p-4 md:p-5">
                        <span className="num-badge num-badge--gold shrink-0">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="display text-[clamp(1.35rem,2.25vw,1.9rem)] leading-tight text-vellum">{metric.value}</p>
                          <p className="mt-2 text-[15.5px] leading-6 text-smoke">{metric.label}</p>
                        </div>
                      </div>
                    </Tilt3D>
                  );
                })}
              </div>
            </Reveal>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {clientLogos.map((client, idx) => (
              <Reveal key={client.src || client.name} y={14} delay={Math.min(idx * 0.015, 0.35)}>
                <div className="glass-card beam-hover flex h-28 items-center justify-center p-4 text-center md:h-32">
                  {client.src ? (
                    <img
                      src={client.src}
                      alt={client.alt || client.name}
                      loading="lazy"
                      className="max-h-20 max-w-full object-contain md:max-h-24"
                    />
                  ) : (
                    <span className="font-display text-[clamp(0.95rem,1.4vw,1.15rem)] font-semibold tracking-tight text-vellum">
                      {client.name || client}
                    </span>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-obsidian text-vellum">
        <div className="premium-container py-8 md:py-10">
          <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
            <Reveal className="lg:col-span-4">
              <span className="section-index section-index--plain">Certifications</span>
              <h2 className="display mt-4 text-balance text-[clamp(1.72rem,3.35vw,2.7rem)]">
                Standards we <em>operate to</em>
              </h2>
              <p className="mt-4 text-[17px] leading-8 text-smoke">
                Efforts Solutions IT operates with quality, information security, and occupational health and safety standards listed on the legacy website.
              </p>
            </Reveal>

            <div className="grid gap-3 sm:grid-cols-3 lg:col-span-8">
              {certifications.map((c, idx) => (
                <Reveal key={c.code} y={20} delay={idx * 0.07}>
                  <div className="glass-card beam-hover flex h-full min-h-[150px] flex-col justify-between p-4 md:p-5">
                    <div className="flex items-center justify-between">
                      <ShieldCheck className="h-4 w-4 text-gold" />
                      <span className="h-1.5 w-1.5 rounded-full bg-gold/80" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="eyebrow text-smoke">{c.standard}</p>
                      <p className="display mt-2 text-[clamp(1.15rem,1.75vw,1.48rem)]">{c.code}</p>
                      <p className="mt-2 text-[15.5px] leading-6 text-smoke">{c.label}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.12}>
            <div className="mt-7 glass-card beam-hover grid gap-4 p-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-6">
              <div className="min-w-0">
                <span className="eyebrow text-gold">Talk to Efforts Solutions IT</span>
                <p className="mt-3 text-[17px] leading-8 text-smoke">
                  Contact the Abu Dhabi office at {contact.phoneLabel} or {contact.email} for IT solutions, digital marketing, web designing, and client support enquiries.
                </p>
              </div>
              <Link to="/contact-us" className="btn-primary w-full justify-center md:w-auto">
                Contact Us
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
