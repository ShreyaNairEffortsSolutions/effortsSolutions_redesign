import React from "react";
import { ArrowRight, CheckCircle2, Handshake, Globe2, Building2, Mail, MessageCircle } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import Magnetic from "../components/Magnetic";
import ButtonLink from "../components/ButtonLink";
import Tilt3D, { Pointer3DLayer } from "../components/Tilt3D";
import { contact } from "../data/content";

const benefits = [
  { icon: Handshake, title: "Generate Business with Trusted Partner", body: "Our partner program provides everything you need to grow your business with Efforts Solutions and enhance your customers business with technology." },
  { icon: Globe2, title: "Build a better world to work", body: "Partner with Efforts Solutions if you are passionate about helping your customers learn how to build a better world to work." },
  { icon: Building2, title: "Achieve the mission", body: "If you are interested in partnering with Efforts Solutions to help achieve this mission, our partnerships team will be in touch." },
  { icon: CheckCircle2, title: "Partner enquiry", body: "Provide information about yourself and your company so the partnerships team can review the opportunity." }
];

export default function Partner() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Company", href: "/about-us" }, { label: "Become a Partner" }]}
        eyebrow="11 · Partnership program"
        title="Generate Business with Trusted Partner"
        italicWord="Partner"
        subtitle="Our partner program provides everything you need to grow your business with Efforts Solution IT and improve your customers."
      />

      <section className="relative overflow-hidden bg-void text-vellum">
        <div className="premium-container py-8 md:py-10">
          <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
            <Reveal className="lg:col-span-4">
              <span className="section-index section-index--plain">Partner path</span>
              <h2 className="display mt-4 text-balance text-[clamp(1.72rem,3.15vw,2.45rem)]">
                Partnership <em>workflow</em>
              </h2>
              <p className="mt-4 text-[17px] leading-8 text-smoke">
                The partner program provides everything needed to grow business with Efforts Solutions and enhance customers' businesses with technology.
              </p>
              <div className="mt-5 grid gap-2">
                <a href={contact.emailHref} className="glass-card beam-hover flex items-center gap-3 p-3 text-[15px] font-semibold text-vellum">
                  <Mail className="h-4 w-4 text-gold" />
                  {contact.email}
                </a>
                <a href={contact.whatsappHref} className="glass-card beam-hover flex items-center gap-3 p-3 text-[15px] font-semibold text-vellum" target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4 text-gold" />
                  WhatsApp {contact.phoneLabel}
                </a>
              </div>
            </Reveal>

            <div className="grid gap-3 md:grid-cols-2 lg:col-span-8">
              {benefits.map((b, i) => (
                <Reveal key={b.title} y={14} delay={i * 0.05}>
                  <Tilt3D max={1.5} className="h-full">
                    <div className="glass-card beam-hover flex h-full flex-col p-4 md:p-5">
                      <div className="flex items-center justify-between gap-4">
                        <Pointer3DLayer shift={5}>
                          <span className="num-badge num-badge--gold"><b.icon className="h-4 w-4" /></span>
                        </Pointer3DLayer>
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-smoke">0{i + 1}</span>
                      </div>
                      <h3 className="mt-4 break-words font-display text-[clamp(1.16rem,1.6vw,1.38rem)] font-semibold leading-tight tracking-tighter">{b.title}</h3>
                      <p className="mt-3 text-[16.5px] leading-[1.68] text-smoke">{b.body}</p>
                    </div>
                  </Tilt3D>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-7 glass-card beam-hover overflow-hidden">
              <div className="grid gap-0 lg:grid-cols-12">
                <div className="border-b border-rule p-5 md:p-6 lg:col-span-7 lg:border-b-0 lg:border-r">
                  <span className="eyebrow text-gold">Partner enquiry</span>
                  <h3 className="display mt-3 text-[clamp(1.45rem,2.35vw,2rem)]">
                    Provide information about yourself and your company.
                  </h3>
                  <p className="mt-4 text-[16.5px] leading-8 text-smoke">
                    If you are interested in partnering with Efforts Solutions to help achieve this mission, the partnerships team will be in touch.
                  </p>
                </div>
                <div className="grid content-center gap-3 p-5 md:p-6 lg:col-span-5">
                  <Magnetic><ButtonLink href={contact.emailHref} variant="primary">Apply to partner</ButtonLink></Magnetic>
                  <Magnetic><ButtonLink href="/contact-us" variant="secondary">Talk to our team</ButtonLink></Magnetic>
                  <a href={contact.whatsappHref} className="btn-ghost group" target="_blank" rel="noreferrer">
                    WhatsApp
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
