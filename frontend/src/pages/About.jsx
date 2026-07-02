import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Sparkles,
  Globe2,
  Users,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Target,
  BarChart3
} from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import Magnetic from "../components/Magnetic";
import ButtonLink from "../components/ButtonLink";
import Tilt3D from "../components/Tilt3D";
import Counter from "../components/Counter";
import { aboutContent, certifications, contact } from "../data/content";

const valueIcons = [Users, Sparkles, ShieldCheck, Globe2];
const transformationCards = [
  {
    icon: TrendingUp,
    title: "Business growth",
    body: "If you want to find out the best ways of driving and sustaining business growth for your business, come to us. We'll look to your company's progress, growth ratio and potentials before giving a solution."
  },
  {
    icon: BarChart3,
    title: "Customer transformation",
    body: "Our customer transformation specialists offer a range of services that can help you target new markets and improve the customer experience. We offer advanced analytics to help you manage more effectively."
  },
  {
    icon: Target,
    title: "Our Mission",
    body: "As a value-driven organization, our mission is to figure out the best solutions for exploiting businesses' potentials and resources."
  }
];
const aboutFeatureImage = "/legacy/images/resource/itsolnanddevelop_uae.png";
const aboutSectionBackground = "/legacy/images/background/video-bg.jpg";

export default function About() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Company" }]}
        eyebrow={aboutContent.eyebrow}
        title={aboutContent.heading}
        italicWord="UAE"
        subtitle={aboutContent.intro}
      />

      {/* Long intro + stats */}
      <section className="relative overflow-hidden bg-void text-vellum">
        <div className="premium-container py-8 md:py-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="section-index">01 · Our story</span>
              <p className="font-serif mt-4 text-[clamp(1.35rem,2.15vw,1.85rem)] italic leading-snug text-vellum">
                  {aboutContent.long}
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <div className="grid grid-cols-2 gap-3">
                  <StatCard value={<><Counter to={80} />%</>} label="Client retention > 10 years" />
                  <StatCard value="24/7" label="UAE support, onsite & remote" />
                  <StatCard value="4" label="Regions: UAE · US · UK · India" />
                  <StatCard value="MCC" label="Approved + 3× ISO certified" />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="aurora-stage relative overflow-hidden bg-obsidian text-vellum">
        <div className="premium-container py-8 md:py-10">
          <Reveal>
            <span className="section-index">02 · How we work</span>
              <h2 className="display mt-4 max-w-4xl text-balance text-[clamp(1.78rem,3.25vw,2.7rem)]">
              Expert <em>Web Development</em> & IT Solutions in Abu Dhabi
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {aboutContent.values.map((v, idx) => {
              const Icon = valueIcons[idx % valueIcons.length];
              return (
                <Reveal key={v.title} y={20} delay={idx * 0.07}>
                  <Tilt3D max={2} className="h-full">
                    <div className="glass-card beam-hover relative flex h-full flex-col p-4 md:p-5">
                      <span className="num-badge num-badge--gold">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="mt-4 break-words font-display text-[clamp(1.15rem,1.6vw,1.38rem)] font-medium leading-tight tracking-tighter text-vellum">
                        {v.title}
                      </h3>
                      <p className="mt-3 text-[16px] leading-[1.65] text-smoke">{v.body}</p>
                    </div>
                  </Tilt3D>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="relative overflow-hidden bg-void text-vellum">
        <div className="premium-container py-8 md:py-10">
          <Reveal>
            <span className="section-index">03 · Certifications</span>
            <h2 className="display mt-4 max-w-3xl text-balance text-[clamp(1.78rem,3.25vw,2.7rem)]">
              ISO certified, <em>MCC approved</em>
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {certifications.map((c, idx) => (
              <Reveal key={c.code} y={18} delay={idx * 0.08}>
                <div className="glass-card beam-hover flex items-center gap-4 p-4 md:p-5">
                  <span className="num-badge num-badge--gold">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="eyebrow text-gold">{c.standard}</p>
                    <p className="display mt-1 text-[clamp(1.15rem,1.55vw,1.38rem)]">{c.code}</p>
                    <p className="mt-1 text-[14px] leading-6 text-smoke">{c.label}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.22}>
                <ButtonLink href="/contact-us" variant="primary">Talk to our team</ButtonLink>
              </Magnetic>
              <Magnetic strength={0.22}>
                <ButtonLink href={contact.whatsappHref} variant="secondary" external>WhatsApp</ButtonLink>
              </Magnetic>
              <Link to="/clients" className="btn-ghost ml-2 group">
                Our Clients <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Customer transformation */}
      <section className="relative overflow-hidden bg-obsidian text-vellum">
        <div
          className="absolute inset-y-0 left-0 hidden w-[42%] bg-cover bg-center opacity-20 lg:block"
          style={{ backgroundImage: `url(${aboutSectionBackground})` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 precision-grid opacity-30" aria-hidden="true" />
        <div className="premium-container py-8 md:py-10">
          <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
            <Reveal className="lg:col-span-5">
              <span className="section-index">04 · Customer transformation</span>
              <h2 className="display mt-4 text-balance text-[clamp(1.78rem,3vw,2.35rem)]">
                Explore our <em>customer transformation.</em>
              </h2>
              <p className="mt-4 text-[17px] leading-7 text-smoke">
                Additionally, we provide thorough our technology consultation services and strategies that can help you improve lead generation as well as initiate, grow and sustain profitable customer relationships.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Magnetic>
                  <ButtonLink href="/contact-us" variant="primary">Talk to our team</ButtonLink>
                </Magnetic>
                <Magnetic>
                  <ButtonLink href="/clients" variant="secondary">Read client stories</ButtonLink>
                </Magnetic>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="grid gap-3 lg:grid-cols-12">
                <Tilt3D max={3} className="lg:col-span-5">
                  <figure className="cine-frame media-showcase-card aspect-[4/3] overflow-hidden">
                    <img
                      src={aboutFeatureImage}
                      alt="it-solutions-company-in-uae"
                      loading="lazy"
                      className="legacy-media-image h-full w-full object-contain object-center p-2"
                    />
                  </figure>
                </Tilt3D>
                <div className="grid gap-3 lg:col-span-7">
                  {transformationCards.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Tilt3D key={item.title} max={2}>
                        <div className="glass-card beam-hover flex h-full gap-4 p-4 md:p-5">
                          <span className="num-badge num-badge--gold mt-1 shrink-0">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <h3 className="font-display text-[clamp(1.12rem,1.45vw,1.32rem)] font-semibold leading-tight text-vellum">
                              {item.title}
                            </h3>
                            <p className="mt-2 text-[16px] leading-[1.68] text-smoke">{item.body}</p>
                          </div>
                        </div>
                      </Tilt3D>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function StatCard({ value, label }) {
  return (
    <div className="glass-card flex h-full flex-col p-4 md:p-5">
      <p className="display text-[clamp(2rem,3.4vw,2.8rem)] leading-tight">
        <span className="bg-gradient-to-r from-cobalt-soft to-vellum bg-clip-text text-transparent">{value}</span>
      </p>
      <p className="mt-2 text-[13px] text-smoke">{label}</p>
    </div>
  );
}
