import React from "react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";

const sections = [
  {
    h: "Your Acceptance of These Terms",
    p: "By using this website, you accept this privacy statement. Efforts Solutions IT does not share any personal information about you with any third parties without your permission."
  },
  {
    h: "What information does Efforts Solutions corporation gather and track?",
    p: "Efforts Solutions may gather information submitted through website forms, enquiries and communications so our team can respond to service requests, business questions and project discussions."
  },
  {
    h: "How does Efforts Solutions use my information?",
    p: "We use submitted information to respond to enquiries, provide requested services, communicate about business requirements and support customer relationships."
  },
  {
    h: "Information sharing",
    p: "Efforts Solutions IT does not share personal information about you with third parties without your permission, except where required to deliver requested services or comply with applicable obligations."
  },
  {
    h: "Information security",
    p: "We apply practical security controls to protect information shared with Efforts Solutions IT and limit access to relevant team members."
  },
  {
    h: "Contact",
    p: "For privacy questions, contact Efforts Solutions IT through the contact details listed on this website."
  }
];

export default function Privacy() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Company", href: "/about-us" }, { label: "Privacy Policy" }]}
        eyebrow="13 · Privacy"
        title="Privacy Policy Statement"
        italicWord="Statement"
        subtitle="We, at Efforts Solution IT, do not share any personal information about you with any third parties without your permission."
      />

      <section className="relative overflow-hidden bg-void text-vellum">
        <div className="premium-container py-8 md:py-10">
          <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
            <aside className="lg:col-span-3">
              <Reveal>
                <span className="eyebrow text-gold">Contents</span>
                <nav className="mt-4 grid gap-2 lg:sticky lg:top-32">
                  {sections.map((s, i) => (
                    <a key={s.h} href={`#sec-${i}`} className="flex min-w-0 items-start gap-2 text-[14px] font-medium leading-6 text-smoke hover:text-vellum">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold/70" aria-hidden="true" />
                      <span className="min-w-0 break-words link-underline">{s.h}</span>
                    </a>
                  ))}
                </nav>
              </Reveal>
            </aside>

            <div className="lg:col-span-9 grid gap-3">
              {sections.map((s, i) => (
                <Reveal key={s.h} id={`sec-${i}`} y={16} delay={i * 0.05}>
                  <article id={`sec-${i}`} className="glass-card beam-hover p-4 md:p-5">
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="mt-2 inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-gold/80" aria-hidden="true" />
                      <div className="min-w-0">
                        <h2 className="break-words font-display text-[clamp(1.12rem,1.75vw,1.38rem)] font-semibold leading-snug tracking-tighter">{s.h}</h2>
                        <p className="mt-3 text-[16px] leading-7 text-smoke">{s.p}</p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
