import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Layers,
  Cpu,
  Network,
  Workflow,
  Boxes,
  Zap,
  Sparkles,
  CheckCircle2
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

import Reveal from "../components/Reveal";
import CharReveal from "../components/CharReveal";
import Counter from "../components/Counter";
import Magnetic from "../components/Magnetic";
import ButtonLink from "../components/ButtonLink";
import LiveClock from "../components/LiveClock";
import Marquee from "../components/Marquee";
import Tilt3D, { Pointer3DLayer } from "../components/Tilt3D";
import AuroraBackground from "../components/AuroraBackground";
import NeuralGrid from "../components/NeuralGrid";
import LeadTicker from "../components/LeadTicker";

import {
  hero,
  certifications,
  clientLogos,
  marqueeItems,
  capabilities,
  heroStack,
  consolePillars,
  contact,
  heroIllustration
} from "../data/content";
import { servicesCatalog, solutionsCatalog } from "../data/catalog";

const serviceIcons = [Layers, Boxes, Workflow, Network, ShieldCheck, Cpu];

const legacyHeroParagraphs = [
  "Improve business-critical operations through data-intensive workflow automation and actionable insights with the leading ECM/DMS Intelligent Automation Platform.",
  "As one of the leading IT software solution companies in Abu Dhabi, UAE, we offer AI services and solutions that will help you achieve your business objectives faster while setting you up for sustainable growth. Our AI solutions are end-to-end systems that are real-time, responsible and rapidly scalable, leveraging deep experience in AI, ERP and Enterprise Workflow Intelligent Automation."
];

const legacyHomeServices = [
  {
    title: "ERP Software",
    description: "Investing in reliable Accu360 ERP Solutions - Simplify, Automate & Success ...",
    href: "/enterprise-resource-planning",
    category: "Enterprise Resource Planning",
    image: "/legacy/Accu360_ERP.jpg"
  },
  {
    title: "Mobile Applications Development",
    description: "Mobile Apps changed the definition of every day activity in human life ...",
    href: "/service/mobile-applications-development",
    category: "Digital Solutions"
  },
  {
    title: "ECM/DMS Automation",
    description: "ECM - Workflow - Compliance - AI on a single, platform ...",
    href: "/service/intelligent-content-automation",
    category: "Workflow Automation"
  },
  {
    title: "Sharepoint Solutions",
    description: "Our Certified SharePoint Consultants can help you boost...",
    href: "/service/SharePoint-Solutions-Partner",
    category: "Collaboration"
  },
  {
    title: "IT Networking & Security",
    description: "MCC approved IT networking and system integrators ...",
    href: "/service/network-security",
    category: "Network Security"
  },
  {
    title: "IT Outsourcing",
    description: "Your Reliable IT Resource Partner for Onsite / Offshore ...",
    href: "/service/it-outsourcing",
    category: "Managed IT Support"
  }
];

const legacyProofPoints = [
  "80% of our clients stay with us for more than 10 years and still continue",
  "Delivering ANYTHING ON IT | CREATIVE | NETWORKING | SECURITY | WEB | MOBILE development solutions",
  "We brings a unique combination of e-business experience, solid technical proficiency and business consulting expertise",
  "We provide effective IT Solutions to solve problems on any industries in UAE",
  "Hassle free IT networking and security solutions & maintenance provider in Abu Dhabi",
  "Developed diversified custom web and mobile solutions of any complexity to clients",
  "We offer IT solutions to enrich employee performance",
  "Providing best annual maintenance support in Abu Dhabi",
  "Creative Solutions in UAE to help our venerated clients"
];

const legacyCapabilityLine =
  "Enterprise Solutions | IT Outsourcing | Digital Solutions | ICT/ELV Managed Services | AI/ML/IOT/ERP/ECM/BPM/OCR/RPA | eCommerce | Mobile Applications | Digital Marketing | Hosting";

const legacyDeliveryGroups = [
  "Enterprise Solutions | IT Outsourcing | Digital Solutions",
  "ICT/ELV Managed Services | AI/ML/IOT/ERP/ECM/BPM/OCR/RPA",
  "eCommerce | Mobile Applications | Digital Marketing | Hosting"
];

const legacyHomeServiceMap = [
  ["RPA - ROBOTS", "/service/robotic-process-automation-rpa"],
  ["IT Outsourcing", "/service/it-outsourcing"],
  ["ICT & ELV Managed Services", "/service/CCTV-security-solutions-abudhabi-uae"],
  ["Legacy to Latest Application Migration", "/service/legacy-to-latest-migration"],
  ["Salesforce Services", "/service/salesforce-services"],
  ["ERP Solutions", "/enterprise-resource-planning"],
  ["AI SafeEye Solutions", "/service/AI_SafeEye_Solutions"],
  ["Mobile Applications Development", "/service/mobile-applications-development"],
  ["SharePoint Development", "/service/SharePoint-Solutions-Partner"],
  ["ECM/DMS Doxis Automation", "/service/intelligent-content-automation"]
];

const legacyProfessionalServices =
  "Website Design | Web Development | Mobile Development | Hosting Solutions | Online Marketing | SEO Specialist | Social Media Marketing";

const legacyFooterStatement =
  "Anything on WEB or MOBILE application development and solutions of any complexity to clients worldwide.";

const legacyMccOverview = {
  heading: "MCC Approved IT Solutions Company in the UAE",
  subheading: "Stand Alone in Tough Competition - Specializing in Creative IT Solutions in the UAE",
  kicker: "Best IT Solutions Company in the UAE",
  paragraphs: [
    "We are one of the best MCC-approved IT software companies in Abu Dhabi, UAE, providing CCTV Installation and Maintenance Services, IT Networking Security Solutions & Services. As of now, our company is offering a Flat Discount Offer Price for (AMC) Annual Maintenance Contract for your CCTV Security Systems.",
    "As experienced system integrators for CCTV and Security Solutions from Abu Dhabi, we always astonish clients with the market leading security cameras and systems and we believe that the security solution we come up with will cover all of the features of a top end surveillance system. We manage to provide cost effective CCTV Installation, Solutions and Maintenance Services in Abu Dhabi, Kizad, Masdar, Al Reem, Rabdan Area, Al Reef, Al Ain and other regions of UAE.",
    "Our expertise covers security planning, CCTV Camera supply, CCTV Installations and maintenance in Abu Dhabi. We help in formulating the right solution for an effective surveillance that helps to accomplish your desired goals. Picking the right IT Solutions company in the UAE is a big decision for your business. It should be the one that delivers the best. The security products we deal with include IP cameras, Analog Cameras, HDCVI cameras, Network Video recorders and Digital Video recorders of well-known brands."
  ]
};

const legacyWorkflowLinks = [
  {
    title: "What to Consider When Moving to the Cloud",
    href: "/what-to-consider-when-moving-to-cloud",
    image: "/legacy/images/resource/Moving-to-cloud.jpg",
    alt: "What to Consider When Moving to the Cloud"
  },
  {
    title: "Strategy Trends for your Marketing Plan",
    href: "/strategy-trends-marketing-plan",
    image: "/legacy/images/resource/technology-Update_01.jpg",
    alt: "Strategy Trends for your Marketing Plan"
  },
  {
    title: "SEO Expertise Tips",
    href: "/seo-expertise-tips",
    image: "/legacy/images/resource/technology-Update_34.png",
    alt: "SEO Expertise Tips"
  }
];

const legacyNewsItems = [
  {
    title: "SharePoint Services in Texas",
    href: "/who-provides-managed-sharepoint-services-in-texas",
    image: "/legacy/images/who-provides-managed-sharepoint-services-in-texas.jpg",
    alt: "who-provides-managed-sharepoint-services-in-texas"
  },
  {
    title: "MCC approved CCTV Solution Provider",
    href: "/service/CCTV-security-solutions-abudhabi-uae",
    image: "/legacy/images/resource/cctvcameraimage.jpg",
    alt: "mcc-approved-companies-in-abudhabi"
  },
  {
    title: "Digitalize your Workflow Operations",
    href: "/intelligent-automation-workflow",
    image: "/legacy/images/resource/networksecurity.png",
    alt: "intelligent-automation-workflow-uae"
  },
  {
    title: "Mobile App to Stay Ahead in Competition",
    href: "/mobile-app-development-companies-in-uae",
    image: "/legacy/images/resource/mobile-solutions-1.jpg",
    alt: "mobile-app-development-companies-in-uae"
  }
];

const legacyFooterColumns = [
  {
    title: "Quick Links",
    links: [
      ["Our Company", "/about-us"],
      ["Our Clients", "/clients"],
      ["Job Openings", "/job-openings"],
      ["Become a Partner", "/become-a-partner"],
      ["Quality Policy", "/quality-policy"],
      ["FAQ", "/faq"]
    ]
  },
  {
    title: "Services",
    links: [
      ["RPA - ROBOTS", "/service/robotic-process-automation-rpa"],
      ["IT Outsourcing", "/service/it-outsourcing"],
      ["Cyber Security", "/service/cyber-security"],
      ["Web Hosting", "/service/UAE-web-hosting-solutions"],
      ["Digital Marketing", "/service/digital-marketing"],
      ["Network Security", "/service/network-security"]
    ]
  },
  {
    title: "Solutions",
    links: [
      ["ERP Solutions", "/enterprise-resource-planning"],
      ["AI Agent Recruiter", "/ai-agent-recruiter"],
      ["AI SafeEye Solutions", "/service/AI_SafeEye_Solutions"],
      ["Mobile Applications", "/service/mobile-applications-development"],
      ["Hybrid App Solutions", "/service/hybrid-application-development"],
      ["SharePoint Solutions", "/service/SharePoint-Solutions-Partner"]
    ]
  }
];

const homepageDirectoryColumns = [
  legacyFooterColumns[0],
  {
    title: "Services",
    links: servicesCatalog.map((item) => [item.label, item.slug])
  },
  {
    title: "Solutions",
    links: solutionsCatalog.map((item) => [item.label, item.slug])
  }
];

const erpIndustryCards = [
  {
    title: "Manufacturing",
    body: "Accu360 ERP is tailored for enterprises dealing with manufacturing units, multiple warehouses and branches."
  },
  {
    title: "Retail / Trading",
    body: "Accu360 ERP supports industry-standard procedures for trading businesses and dynamic business scenarios."
  },
  {
    title: "Construction",
    body: "ERP and document workflows support construction, engineering, contracting and real estate operations."
  },
  {
    title: "Healthcare",
    body: "Effortz service, cloud, web and automation content supports healthcare workflows where speed, security and compliance matter."
  },
  {
    title: "Service Industry",
    body: "Accu360 ERP is suitable for service businesses that need streamlined processes and real-time data accuracy."
  },
  {
    title: "Public Sector",
    body: "The ERP platform is suitable for public-sector operating models with branches, warehouses and structured approvals."
  }
];

const erpTechStack = ["Node.js", "Python", "JS", "MariaDB", "ProgressSQL", "Oracle 21", "Microsoft SQL"];

/* ════════════════════════════════════════════════════════════
   01 — HERO
   ════════════════════════════════════════════════════════════ */
export function HeroSection() {
  const { scrollYProgress } = useScroll();
  const yIllustration = useTransform(scrollYProgress, [0, 0.2], [0, -60]);

  return (
    <section
      data-testid="hero-section"
      className="aurora-stage relative isolate overflow-hidden bg-obsidian pt-24 md:pt-28"
    >
      <AuroraBackground density="rich" />
      <NeuralGrid density={34} className="hidden opacity-70 md:block" />
      <div className="absolute inset-0 precision-grid opacity-20 md:opacity-30" aria-hidden="true" />

      <div className="premium-container relative pb-9 pt-2 md:pb-14">
        {/* Live OS bar */}
        <Reveal>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-smoke md:gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-rule-strong bg-surface/60 backdrop-blur px-3 py-1.5 text-vellum">
              <span className="console-dot console-dot--live" aria-hidden="true" />
              <span>System · Operational</span>
            </span>
            <span className="hidden items-center gap-2 rounded-full border border-rule bg-surface/40 backdrop-blur px-3 py-1.5 sm:inline-flex text-vellum">
              <span>Abu Dhabi</span>
              <span aria-hidden="true">·</span>
              <LiveClock timeZone="Asia/Dubai" />
              <span aria-hidden="true">GST</span>
            </span>
            <span className="hidden items-center gap-2 rounded-full border border-rule bg-surface/40 backdrop-blur px-3 py-1.5 md:inline-flex text-vellum">
              Founded · 2009
            </span>
            <span className="ml-auto hidden items-center gap-2 rounded-full border border-rule bg-surface/40 backdrop-blur px-3 py-1.5 md:inline-flex text-vellum">
              <Zap className="h-3 w-3 text-gold" aria-hidden="true" />
              <span>AI · ECM · ERP · RPA</span>
            </span>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-9 xl:gap-10">
          {/* LEFT — headline column */}
          <div className="lg:col-span-7">
            <Reveal delay={0.04}>
              <span className="eyebrow inline-flex items-center gap-2 text-gold">
                <Sparkles className="h-3 w-3" />
                {hero.eyebrow}
              </span>
            </Reveal>

            <CharReveal
              as="h1"
              text={hero.h1}
              italicMatch="Abu Dhabi"
              className="display mt-6 block text-balance text-[clamp(2.55rem,5.2vw,4.65rem)] leading-[1.02]"
              stagger={0.018}
            />

            <Reveal delay={0.18}>
              <h2
              className="mt-5 max-w-2xl font-serif italic text-balance text-[clamp(1.3rem,2.3vw,1.98rem)] leading-[1.22] tracking-tight"
                data-testid="hero-h2"
              >
                <span className="bg-gradient-to-r from-gold-soft via-gold to-gold-soft bg-clip-text text-transparent">
                  {hero.h2}
                </span>
              </h2>
              <p className="mt-6 max-w-xl text-[17px] leading-[1.75] text-smoke md:text-[18px]" data-testid="hero-body">
                {legacyHeroParagraphs[0]}
              </p>
              <Link
                to="/service/legacy-to-latest-migration"
                className="mt-5 inline-flex max-w-full items-center gap-3 rounded-2xl border border-rule-strong bg-surface/55 px-4 py-3 text-[15px] font-semibold leading-6 text-vellum transition-colors hover:border-cobalt-soft/70 hover:bg-cobalt/10"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                <span className="min-w-0 break-words">Legacy to Latest Application Migration</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-cobalt-soft" />
              </Link>
            </Reveal>

            <Reveal delay={0.26}>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {hero.ctas.map((cta, i) => (
                  <Magnetic key={cta.label} strength={0.2}>
                    <ButtonLink
                      external={cta.external}
                      href={cta.href}
                      variant={cta.variant}
                      showArrow={i === 0}
                      testId={`hero-cta-${i}`}
                    >
                      {cta.label}
                    </ButtonLink>
                  </Magnetic>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.34}>
              <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-rule bg-rule-strong sm:mt-9 sm:grid-cols-3">
                <div className="bg-surface/70 backdrop-blur p-4 sm:p-5">
                  <dt className="eyebrow text-smoke">Client retention</dt>
                  <dd className="display mt-2 text-[clamp(1.8rem,3vw,2.6rem)]">
                    <Counter to={80} duration={1.8} /><span className="text-cobalt-soft">%</span>
                  </dd>
                  <p className="mt-1 text-xs text-mute">&gt; 10 years</p>
                </div>
                <div className="bg-surface/70 backdrop-blur p-4 sm:p-5">
                  <dt className="eyebrow text-smoke">Support</dt>
                  <dd className="display mt-2 text-[clamp(1.8rem,3vw,2.6rem)]">24<span className="text-cobalt-soft">/</span>7</dd>
                  <p className="mt-1 text-xs text-mute">Onsite · Remote</p>
                </div>
                <div className="bg-surface/70 backdrop-blur p-4 sm:p-5">
                  <dt className="eyebrow text-smoke">Approved</dt>
                  <dd className="display mt-2 text-[clamp(1.8rem,3vw,2.6rem)] bg-gradient-to-r from-gold to-gold-soft bg-clip-text text-transparent">MCC</dd>
                  <p className="mt-1 text-xs text-mute">UAE Authority</p>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* RIGHT — console bento */}
          <aside className="lg:col-span-5">
            <Reveal delay={0.12}>
              <Tilt3D max={7} perspective={1600} glare className="relative">
                {/* Decorative floating chips */}
                <Pointer3DLayer shift={20} className="pointer-events-none absolute -top-4 -right-4 z-20 hidden md:block">
                  <div className="rounded-xl border border-rule-strong bg-surface/80 backdrop-blur px-3 py-2 shadow-cobalt">
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-cobalt-soft">◆ MCC</span>
                    <div className="mt-0.5 font-mono text-[12px] text-vellum">Approved IT Company</div>
                  </div>
                </Pointer3DLayer>
                <Pointer3DLayer shift={16} className="pointer-events-none absolute -bottom-3 -left-3 z-20 hidden md:block">
                  <div className="rounded-full border border-rule-strong bg-surface/80 backdrop-blur px-3 py-1.5 shadow-gold">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-gold">SLA 24/7</span>
                  </div>
                </Pointer3DLayer>
                <Pointer3DLayer shift={24} className="pointer-events-none absolute -top-5 left-10 z-20 hidden lg:block">
                  <div className="flex items-center gap-2 rounded-full border border-rule-strong bg-surface/80 backdrop-blur px-3 py-1.5">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cobalt-soft" />
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-vellum">Abu Dhabi · UAE</span>
                  </div>
                </Pointer3DLayer>

                <motion.div
                  className="console-card relative overflow-hidden"
                  animate={{ y: [0, -8, 0], rotateX: [0, 0.8, 0], rotateY: [0, -0.8, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="pointer-events-none absolute -right-20 top-10 h-44 w-44 rounded-full border border-cobalt-soft/20 bg-cobalt/10 blur-2xl" aria-hidden="true" />
                  <div className="pointer-events-none absolute -bottom-16 left-8 h-36 w-36 rounded-full border border-gold/15 bg-gold/10 blur-2xl" aria-hidden="true" />
                  <div className="console-titlebar">
                    <span className="console-dot" style={{ background: "#ff5f57" }} />
                    <span className="console-dot" style={{ background: "#febc2e" }} />
                    <span className="console-dot console-dot--live" />
                    <span className="ml-2 min-w-0 break-words">Efforts Solutions IT · Abu Dhabi</span>
                    <span className="ml-auto hidden sm:inline">
                      <LiveClock timeZone="Asia/Dubai" showSeconds />
                    </span>
                  </div>

                  <div className="p-5 md:p-6">
                    <div className="flex items-baseline justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-vellum/70">Delivery stack</span>
                      <span className="font-mono text-[11px] text-vellum/40">{heroStack.length} modules</span>
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {heroStack.map((item) => (
                        <span
                          key={item}
                          className="kbd justify-center !h-auto px-2 py-2.5 text-[12px] tracking-[0.22em]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 space-y-px border-t border-white/10 pt-4">
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-vellum/70">Pillars</span>
                      <ul className="mt-3 divide-y divide-white/5">
                        {consolePillars.map((p) => (
                          <li key={p.code} className="grid grid-cols-[auto_1fr_auto] items-center gap-3 py-2.5">
                            <span className="font-mono text-[11px] text-vellum/40">{p.code}</span>
                            <span>
                              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">{p.label}</span>
                              <span className="mt-0.5 block text-[14.5px] text-vellum">{p.value}</span>
                            </span>
                            <span className="font-mono text-[10.5px] text-vellum/45">{p.hint}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
                      <LeadTicker label="Trusted resources" fallback={9000} />
                      <svg viewBox="0 0 120 24" className="h-5 w-24 text-cobalt-soft" aria-hidden="true">
                        <polyline
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          points="0,18 10,15 20,17 30,9 40,12 50,6 60,11 70,4 80,9 90,7 100,12 110,5 120,9"
                        />
                      </svg>
                    </div>
                  </div>
                </motion.div>
              </Tilt3D>
            </Reveal>

            <Reveal delay={0.2} className="mt-4">
              <div className="glass-card p-4">
                <span className="eyebrow flex items-center justify-between">
                  <span className="text-gold">Quick access</span>
                  <Link to="/our-services" className="font-mono text-[10.5px] text-cobalt-soft hover:underline">All →</Link>
                </span>
                <ul className="mt-2 grid gap-px">
                  {legacyHomeServices.map((service, index) => (
                    <li key={service.href}>
                      <Link
                        to={service.href}
                        className="group flex items-center justify-between gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-white/[0.04]"
                      >
                        <span className="flex min-w-0 items-baseline gap-3">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold/70" aria-hidden="true" />
                          <span className="min-w-0 text-[14.5px] leading-5 text-vellum"><span className="link-underline">{service.title}</span></span>
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-mute transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cobalt-soft" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>

        {/* Body paragraph + figure */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <span className="tape-label">Fig. 01 — Operations</span>
            <p className="mt-6 text-[16px] leading-[1.85] text-smoke md:text-[17px]" data-testid="hero-body-secondary">
              {legacyHeroParagraphs[1]}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["AI", "ECM/DMS", "ERP", "RPA", "Workflow Automation"].map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <Tilt3D max={5} glare>
              <motion.figure
                style={{ y: yIllustration }}
                className="illustration-frame relative aspect-[16/10] w-full overflow-hidden"
              >
                <Pointer3DLayer shift={20} className="absolute inset-0">
                  <img
                    src={heroIllustration}
                    alt="it-software-companies-in-abudhabi"
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </Pointer3DLayer>
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent" aria-hidden="true" />
                <Pointer3DLayer shift={14} className="pointer-events-none absolute -right-3 -top-3 hidden md:block">
                  <div className="rounded-2xl border border-rule-strong bg-surface/85 backdrop-blur px-4 py-3 shadow-cobalt">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cobalt-soft">◆ IT Solutions</span>
                    <div className="mt-1 font-mono text-[13px] text-vellum">Abu Dhabi · UAE</div>
                  </div>
                </Pointer3DLayer>
                <figcaption className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-xl border border-rule-strong bg-obsidian/60 backdrop-blur px-4 py-3">
                  <span className="eyebrow text-gold">Enterprise · IT Outsourcing · Digital</span>
                  <span className="text-xs text-vellum md:text-sm">Operating from Abu Dhabi, UAE</span>
                </figcaption>
              </motion.figure>
            </Tilt3D>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   02 — TRUST STRIP
   ════════════════════════════════════════════════════════════ */
export function TrustStrip() {
  const items = [
    { number: 80, suffix: "%", label: "of clients stay with us for more than 10 years" },
    { value: "24/7", label: "support for UAE businesses across software & IT services" },
    { value: "MCC", label: "Approved IT Solutions Company in the UAE" }
  ];

  return (
    <section className="relative overflow-hidden bg-obsidian text-vellum" data-testid="trust-strip-section">
      <div className="premium-container py-8 md:py-10">
        <div className="grid gap-4 md:grid-cols-3">
          {items.map((item, idx) => (
            <Reveal key={idx} y={20} delay={idx * 0.08}>
              <div className="glass-card beam-hover relative h-full p-8" data-testid={`trust-card-${idx}`}>
                <span className="absolute right-6 top-6 h-1.5 w-1.5 rounded-full bg-gold/80" aria-hidden="true" />
                <p className="display text-[clamp(2.35rem,4.8vw,3.6rem)] mt-4">
                  {item.number !== undefined ? (
                    <>
                      <Counter to={item.number} duration={1.6} />
                      <span className="text-cobalt-soft">{item.suffix ?? ""}</span>
                    </>
                  ) : (
                    <span className={item.value === "MCC" ? "bg-gradient-to-r from-gold to-gold-soft bg-clip-text text-transparent" : ""}>
                      {item.value}
                    </span>
                  )}
                </p>
                <p className="mt-4 text-[16px] leading-7 text-smoke">{item.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <style>{`
        html,
        body {
          overflow-x: hidden;
        }
        [data-testid="trust-strip-section"] .marquee-mask {
          contain: layout paint;
          max-width: 100%;
          min-height: 68px;
          overflow: hidden;
          overflow-x: clip;
        }
        [data-testid="trust-strip-section"] .marquee-track {
          position: absolute;
          top: 50%;
          translate: 0 -50%;
        }
      `}</style>
      <div className="max-w-full overflow-hidden" style={{ contain: "layout paint" }}>
        <Marquee items={marqueeItems} duration={45} />
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   03 — SERVICES
   ════════════════════════════════════════════════════════════ */
export function ServicesSection() {
  return (
    <section id="services" className="aurora-stage relative overflow-hidden bg-obsidian text-vellum" data-testid="services-section">
      <AuroraBackground />
        <div className="premium-container relative py-8 md:py-10">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="section-index">01 · Delivery lanes</span>
              <h2 className="display mt-5 text-balance text-[clamp(1.95rem,4vw,3.35rem)]">
                Our <em>Services</em>
              </h2>
              <p className="mt-5 max-w-2xl text-[17px] leading-8 text-smoke">
                {legacyCapabilityLine}
              </p>
            </div>
            <Magnetic strength={0.2}>
              <ButtonLink href="/our-services" variant="primary" testId="services-cta-all">All services</ButtonLink>
            </Magnetic>
          </div>
        </Reveal>

        <div className="mt-7 grid auto-rows-fr grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {legacyHomeServices.map((service, index) => {
            const Icon = serviceIcons[index % serviceIcons.length];
            const isFeature = index === 0;
            return (
              <Reveal key={service.href} y={20} delay={index * 0.06} className={isFeature ? "md:col-span-2 lg:col-span-2 lg:row-span-2" : ""}>
                <Tilt3D max={isFeature ? 5 : 3} className="h-full">
                  <Link
                    to={service.href}
                    className={`glass-card beam-hover group relative flex h-full flex-col overflow-hidden p-5 md:p-6 ${isFeature ? "lg:p-8" : ""}`}
                    data-testid={`service-card-${index}`}
                  >
                    {isFeature && service.image && (
                      <div className="pointer-events-none absolute inset-0 -z-10 opacity-40">
                        <img src={service.image} alt={service.title} className="h-full w-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/85 to-obsidian/60" />
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <Pointer3DLayer shift={isFeature ? 14 : 8}>
                        <span className="num-badge">
                          <Icon className="h-4 w-4" />
                        </span>
                      </Pointer3DLayer>
                      <span className="h-1.5 w-1.5 rounded-full bg-gold/70" aria-hidden="true" />
                    </div>
                    <span className="eyebrow mt-7 text-gold">{service.category}</span>
                    <h3
                      className={`mt-2 font-display font-medium leading-[1.12] tracking-tighter text-vellum ${
                        isFeature ? "text-[clamp(1.65rem,2.9vw,2.35rem)]" : "text-[clamp(1.15rem,1.65vw,1.4rem)]"
                      }`}
                    >
                      <span className="link-underline">{service.title}</span>
                    </h3>
                    <p className={`mt-3 text-smoke ${isFeature ? "text-[17px] leading-[1.78] max-w-md" : "text-[16px] leading-[1.72]"}`}>
                      {service.description}
                    </p>
                    {isFeature && (
                      <div className="mt-6 flex flex-wrap gap-2">
                        {["AI", "Automation", "Workflow", "Insights"].map((tag) => (
                          <span key={tag} className="chip">{tag}</span>
                        ))}
                      </div>
                    )}
                    <div className="mt-auto flex items-center justify-between pt-7">
                      <span className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-vellum">
                        {isFeature ? "Explore the platform" : "Learn more"}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                      <span className="h-1 w-1 rounded-full bg-mute transition-colors group-hover:bg-cobalt-soft" />
                    </div>
                  </Link>
                </Tilt3D>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.08} className="mt-6">
          <div className="glass-card p-5 md:p-6">
            <div className="grid gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
              <div className="min-w-0">
                <h3 className="font-display text-[1.15rem] font-semibold leading-snug text-gold">Professional Services</h3>
                <p className="mt-3 text-[17px] leading-8 text-smoke">{legacyProfessionalServices}</p>
                <p className="mt-3 text-[16.5px] leading-7 text-vellum/90">{legacyFooterStatement}</p>
              </div>
              <div className="flex min-w-0 flex-wrap gap-2">
                {legacyHomeServiceMap.map(([label, href]) => (
                  <Link
                    key={label}
                    to={href}
                    className="inline-flex max-w-full items-center gap-2 rounded-full border border-rule-strong bg-surface/50 px-3.5 py-2 text-[13.5px] font-semibold leading-5 text-vellum transition-colors hover:border-cobalt-soft/70 hover:bg-cobalt/10"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold/80" aria-hidden="true" />
                    <span className="min-w-0 break-words">{label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-4">
          <div className="glass-card p-5 md:p-6">
            <div className="grid gap-5 lg:grid-cols-[minmax(0,0.5fr)_minmax(0,1.5fr)] lg:items-start">
              <div className="min-w-0">
                <span className="eyebrow text-gold">Complete service coverage</span>
                <h3 className="mt-3 font-display text-[clamp(1.28rem,2vw,1.7rem)] font-semibold leading-tight text-vellum">
                  Every official Effortz service route stays reachable from the homepage.
                </h3>
                <p className="mt-3 text-[16.5px] leading-7 text-smoke">
                  ERP, AI, SharePoint, IT outsourcing, digital marketing, hosting, mobile apps, hybrid apps, cyber security, networking, ECM, DMS, OCR, RPA, cloud, automation and managed services.
                </p>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                {servicesCatalog.map((service) => (
                  <Link
                    key={service.slug}
                    to={service.slug}
                    className="group flex min-w-0 items-center justify-between gap-3 rounded-lg border border-rule bg-surface/35 px-3 py-2.5 text-[14px] font-semibold leading-5 text-smoke transition-colors hover:border-cobalt-soft/60 hover:bg-cobalt/10 hover:text-vellum"
                  >
                    <span className="min-w-0 break-words">{service.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-mute transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   04 — COMPANY OVERVIEW
   ════════════════════════════════════════════════════════════ */
export function CompanyOverviewSection() {
  return (
    <section className="relative overflow-hidden bg-void text-vellum" data-testid="company-overview-section">
      <div className="premium-container py-8 md:py-10">
        <Reveal>
          <span className="section-index">02 · Operating model</span>
              <h2 className="display mt-5 max-w-3xl text-balance text-[clamp(1.82rem,3.75vw,3rem)]">
            Leading IT Software Companies in <em>Abu Dhabi</em>
          </h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-8 text-smoke">
            {legacyCapabilityLine}
          </p>
        </Reveal>

        <div className="mt-6 grid gap-5 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <Reveal>
              <Tilt3D max={4} glare>
                <figure className="illustration-frame relative aspect-[4/3] overflow-hidden lg:aspect-[5/6]">
                  <Pointer3DLayer shift={20} className="absolute inset-0">
                    <img
                      src="/images/resource/itsolnanddevelop_uae.png"
                      alt="It-Solution-Development"
                      className="h-full w-full object-contain p-3 md:p-5"
                    />
                  </Pointer3DLayer>
                  <Pointer3DLayer shift={10} className="pointer-events-none absolute right-4 top-4 hidden md:block">
                    <div className="rounded-xl border border-rule-strong bg-surface/85 backdrop-blur px-3 py-2">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-gold">◆ live</span>
                      <div className="mt-0.5 font-mono text-[12px] text-vellum">throughput · 1.2M req/d</div>
                    </div>
                  </Pointer3DLayer>
                  <figcaption className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between gap-3 rounded-xl border border-rule-strong bg-obsidian/60 backdrop-blur px-4 py-3">
                    <span className="eyebrow text-gold">Fig. 02</span>
                    <span className="text-xs text-vellum md:text-sm">Operating Model</span>
                  </figcaption>
                </figure>
              </Tilt3D>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <ul className="grid gap-3 sm:grid-cols-2">
                {legacyProofPoints.map((point, idx) => (
                  <li key={point} className="glass-card flex items-start gap-4 p-4 md:p-5">
                    <span className="num-badge num-badge--gold shrink-0">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <p className="min-w-0 break-words text-[16.25px] leading-7 text-vellum">{point}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Magnetic strength={0.2}>
                  <ButtonLink href="/our-services" variant="secondary">Read More</ButtonLink>
                </Magnetic>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   05 — WHY CHOOSE US
   ════════════════════════════════════════════════════════════ */
export function WhyChooseUsSection() {
  return (
    <section className="aurora-stage relative overflow-hidden bg-obsidian text-vellum" data-testid="why-choose-section">
      <AuroraBackground />
      <div className="absolute inset-0 dot-grid opacity-60" aria-hidden="true" />
      <div className="premium-container relative py-8 md:py-10">
        <Reveal>
          <span className="section-index">03 · Why choose us</span>
          <h2 className="display mt-5 max-w-3xl text-balance text-[clamp(1.82rem,3.75vw,3rem)]">
            Long-term IT, creative, networking, security, web, and <em>mobile</em> delivery
          </h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-8 text-smoke">
            {legacyCapabilityLine}
          </p>
        </Reveal>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {legacyDeliveryGroups.map((point, index) => (
            <Reveal key={point} y={20} delay={index * 0.07}>
              <article className="glass-card beam-hover relative flex h-full flex-col p-5 md:p-6">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cobalt/25 bg-cobalt/10 text-cobalt-soft">
                  <CheckCircle2 className="h-4 w-4" />
                </span>
                <span className="eyebrow mt-4 text-gold">Principle</span>
                <p className="font-serif mt-3 text-[clamp(1.12rem,1.55vw,1.35rem)] italic leading-snug text-vellum">
                  {point}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Capability cloud */}
        <Reveal delay={0.05} className="mt-6">
          <div className="glass-card p-5 md:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <span className="eyebrow text-gold">— Capabilities</span>
              <span className="font-mono text-[12px] text-smoke">24 disciplines · 1 partner</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {capabilities.map((tag) => (
                <span
                  key={tag}
                  className="group inline-flex max-w-full items-center gap-1.5 rounded-full border border-rule-strong bg-surface/55 px-3.5 py-1.5 font-mono text-[12.5px] uppercase tracking-[0.08em] text-vellum/95 transition-colors hover:border-cobalt-soft/80 hover:bg-cobalt/15 hover:text-vellum"
                >
                  <span className="h-1 w-1 rounded-full bg-mute group-hover:bg-cobalt-soft" />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   06 — MCC OVERVIEW
   ════════════════════════════════════════════════════════════ */
export function MccOverviewSection() {
  const headingWords = legacyMccOverview.heading.split(" ");
  const headTail = headingWords.slice(-3).join(" ");
  const headHead = headingWords.slice(0, -3).join(" ");

  return (
    <section className="relative overflow-hidden bg-void text-vellum" data-testid="mcc-section">
      <div className="premium-container py-8 md:py-10">
        <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <span className="section-index">04 · {legacyMccOverview.kicker}</span>
                <h2 className="display mt-5 text-balance text-[clamp(1.7rem,3vw,2.45rem)]">
                  {headHead} <em className="gold">{headTail}</em>
                </h2>
                <p className="font-serif mt-5 text-[18px] italic leading-snug text-smoke">
                  {legacyMccOverview.subheading}
                </p>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="glass-card flex h-24 items-center justify-center p-3">
                    <img src="/images/icons/ADMCC-Logo.jpg" alt="ADMCC Logo" className="max-h-full w-auto object-contain mix-blend-screen brightness-110 contrast-110" />
                  </div>
                  <div className="glass-card flex h-24 items-center justify-center p-3">
                    <img src="/images/icons/ICV-Identity-Logo.png" alt="ICV Identity Logo" className="max-h-full w-auto object-contain mix-blend-screen brightness-125" />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <article className="glass-card p-5 md:p-6">
                <p className="pull-quote font-serif text-[22px] italic leading-relaxed text-vellum md:text-2xl">
                  {legacyMccOverview.kicker}
                </p>
                <div className="mt-4 space-y-3 text-[16.5px] leading-[1.7] text-smoke">
                  {legacyMccOverview.paragraphs.map((paragraph, idx) => (
                    <p key={`mcc-overview-${idx}`}>{paragraph}</p>
                  ))}
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   07 — WORKFLOW / FIELD NOTES
   ════════════════════════════════════════════════════════════ */
export function WorkflowSection() {
  return (
    <section className="relative overflow-hidden bg-obsidian text-vellum" data-testid="workflow-section">
      <div className="premium-container py-8 md:py-10">
        <Reveal>
          <span className="section-index">05 · Field notes</span>
          <h2 className="display mt-5 max-w-3xl text-balance text-[clamp(1.75rem,3.3vw,2.7rem)]">
            Practical guidance for <em>cloud, marketing,</em> and search decisions
          </h2>
          <p className="mt-4 max-w-2xl text-[17px] leading-8 text-smoke">
            Useful reading for teams planning cloud moves, marketing strategy, and search visibility improvements.
          </p>
        </Reveal>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {legacyWorkflowLinks.map((item, index) => (
            <Reveal key={item.href} y={20} delay={index * 0.07}>
              <Tilt3D max={5} className="h-full">
                <Link
                  to={item.href}
                  className="glass-card beam-hover group relative flex h-full flex-col overflow-hidden"
                  data-testid={`workflow-card-${index}`}
                >
                  <div className="cine-frame relative aspect-[16/10] overflow-hidden rounded-none bg-obsidian">
                    <Pointer3DLayer shift={10} className="absolute inset-0">
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="legacy-media-image h-full w-full object-contain object-center p-1 transition-transform duration-700 group-hover:scale-[1.005]"
                        loading="lazy"
                      />
                    </Pointer3DLayer>
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col p-4 md:p-5">
                    <span className="eyebrow text-gold">Field note</span>
                    <h3 className="mt-3 font-display text-[clamp(1.2rem,1.8vw,1.5rem)] font-medium leading-snug tracking-tighter text-vellum">
                      <span className="link-underline">{item.title}</span>
                    </h3>
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-vellum">
                      Read More
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Tilt3D>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   08 — CLIENTS
   ════════════════════════════════════════════════════════════ */
export function ClientsSection() {
  return (
    <section className="aurora-stage relative overflow-hidden bg-obsidian text-vellum" data-testid="clients-section">
      <AuroraBackground density="rich" />
      <div className="premium-container relative py-8 md:py-10">
        <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
          <Reveal className="lg:col-span-5">
            <span className="section-index">06 · Clients</span>
            <h2 className="display mt-4 text-balance text-[clamp(1.9rem,3.7vw,3.25rem)]">
              Our <em className="gold">Clients</em>
            </h2>
            <p className="mt-4 max-w-md text-[16.5px] leading-7 text-smoke">
              80% of our clients stay with us for more than 10 years and still continue.
            </p>
            <div className="mt-6">
              <Magnetic strength={0.2}>
                <Link
                  to="/clients"
                  className="btn-secondary"
                  data-testid="clients-cta"
                >
                  Our Clients
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Magnetic>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <ul className="grid gap-3 sm:grid-cols-3">
              {certifications.map((c) => (
                <li key={c.code}>
                  <Tilt3D max={5} glare>
                    <div className="glass-card beam-hover relative flex h-full min-h-[138px] flex-col justify-between p-4 md:p-5">
                      <div className="flex items-center justify-between">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold/80" aria-hidden="true" />
                        <ShieldCheck className="h-4 w-4 text-gold" />
                      </div>
                      <div>
                        <p className="eyebrow text-smoke">{c.standard}</p>
                        <p className="display mt-3 text-[clamp(1.45rem,2.25vw,1.9rem)] leading-tight text-vellum">
                          {c.code}
                        </p>
                        <p className="mt-3 text-[16px] leading-7 text-smoke">{c.label}</p>
                      </div>
                    </div>
                  </Tilt3D>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-11">
            {clientLogos.map((client, idx) => (
              <Link
                key={client.src || client.name}
                to="/clients"
                className="glass-card beam-hover flex h-16 items-center justify-center p-2 sm:h-[4.5rem]"
                aria-label={`View client portfolio: ${client.alt || client.name}`}
              >
                <img
                  src={client.src}
                  alt={client.alt || client.name}
                  loading="eager"
                  decoding="async"
                  fetchPriority={idx < 24 ? "high" : "auto"}
                  className="max-h-11 max-w-full object-contain opacity-90 transition duration-300 hover:opacity-100"
                />
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   09 — NEWS & EVENTS
   ════════════════════════════════════════════════════════════ */
export function NewsSection() {
  return (
    <section className="relative overflow-hidden bg-void text-vellum" data-testid="news-section">
      <div className="premium-container py-8 md:py-10">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="section-index">07 · Latest updates</span>
              <h2 className="display mt-5 text-balance text-[clamp(1.82rem,3.75vw,3rem)]">
                News &amp; <em>Events</em>
              </h2>
            </div>
            <Magnetic strength={0.18}>
              <ButtonLink href="/technology-updates" variant="secondary">View all updates</ButtonLink>
            </Magnetic>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {legacyNewsItems.map((item, index) => (
            <Reveal key={item.href} y={20} delay={index * 0.06}>
              <Tilt3D max={4} className="h-full">
                <Link
                  to={item.href}
                  className="glass-card beam-hover group relative flex h-full flex-col overflow-hidden"
                  data-testid={`news-card-${index}`}
                >
                  <div className="cine-frame relative aspect-[4/3] overflow-hidden rounded-none bg-obsidian">
                    <Pointer3DLayer shift={8} className="absolute inset-0">
                      <img src={item.image} alt={item.alt} loading="lazy" className="legacy-media-image h-full w-full object-contain object-center p-1 transition-transform duration-700 group-hover:scale-[1.005]" />
                    </Pointer3DLayer>
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col p-4 md:p-5">
                    <span className="eyebrow text-gold">News</span>
                    <h3 className="mt-3 font-display text-[clamp(1.05rem,1.5vw,1.2rem)] font-medium leading-snug tracking-tighter text-vellum">
                      <span className="link-underline">{item.title}</span>
                    </h3>
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-vellum">
                      Read More
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Tilt3D>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   10 — CTA / CONTACT
   ════════════════════════════════════════════════════════════ */
export function CtaSection() {
  return (
    <section className="aurora-stage relative overflow-hidden bg-obsidian text-vellum" data-testid="cta-section">
      <AuroraBackground density="rich" />
      <div className="absolute inset-0 precision-grid opacity-60" aria-hidden="true" />

      <div className="premium-container relative py-8 md:py-10">
        <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="section-index">08 · Contact us</span>
              <h2 className="display mt-4 text-balance text-[clamp(1.95rem,3.8vw,3.2rem)]">
                Improve business-critical operations through <em>data-intensive</em> workflow automation and actionable insights.
              </h2>
              <p className="mt-4 max-w-3xl text-[17px] leading-7 text-smoke">
                Efforts Solutions IT provides dependable software and IT services in the UAE, offering 24/7 support for businesses. Reach out to us today!
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Magnetic strength={0.22}>
                  <ButtonLink href="/contact-us" variant="primary" testId="cta-contact">Contact Us</ButtonLink>
                </Magnetic>
                <Magnetic strength={0.22}>
                  <ButtonLink href={contact.whatsappHref} variant="secondary" external testId="cta-whatsapp">WhatsApp</ButtonLink>
                </Magnetic>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="lg:col-span-5">
            <ul className="grid gap-3">
              <ContactRow href="/contact-us" icon={<ArrowUpRight className="h-4 w-4" />} label="Office" value="Contact Us" />
              <ContactRow href={contact.phoneHref} icon={<Phone className="h-4 w-4" />} label="Call" value={contact.phoneLabel} />
              <ContactRow href={contact.whatsappHref} external icon={<MessageCircle className="h-4 w-4" />} label="WhatsApp" value="WhatsApp" />
              <ContactRow href={contact.emailHref} icon={<Mail className="h-4 w-4" />} label="Email" value={contact.email} />
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   11 — HOMEPAGE DIRECTORY
   ════════════════════════════════════════════════════════════ */
export function HomepageDirectorySection() {
  const contactRows = [
    ["Regions", contact.regions],
    ["Call", contact.phoneLabel],
    ["WhatsApp", contact.phoneLabel],
    ["Email", contact.email]
  ];
  const socialLinks = [
    ["Facebook", "https://www.facebook.com/effortssolutions/"],
    ["LinkedIn", "https://www.linkedin.com/company/effortz"],
    ["Instagram", "https://instagram.com/effortssolutions"],
    ["X", "https://x.com/effortz"],
    ["YouTube", "https://www.youtube.com/@effortssolutions"]
  ];

  return (
    <section className="relative overflow-hidden bg-void text-vellum" data-testid="homepage-directory-section">
      <div className="premium-container py-8 md:py-10">
        <Reveal>
          <div className="glass-card p-5 md:p-6">
            <div className="flex flex-col gap-4 border-b border-rule pb-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="section-index">09 · Homepage directory</span>
                <h2 className="display mt-4 text-balance text-[clamp(1.8rem,3.6vw,2.9rem)]">
                  Quick Links, <em>Services</em>, Solutions
                </h2>
              </div>
              <p className="max-w-2xl text-[16.5px] leading-8 text-smoke">
                {legacyCapabilityLine}
              </p>
            </div>

            <div className="mt-7 grid gap-4 lg:grid-cols-12">
              <div className="min-w-0 rounded-xl border border-rule bg-surface/35 p-4 md:p-5 lg:col-span-5">
                <span className="eyebrow text-gold">ERP · Industries · Technology</span>
                <h3 className="mt-3 font-display text-[clamp(1.35rem,2.15vw,1.85rem)] font-semibold leading-tight text-vellum">
                  Accu360 ERP Solutions for multiple industries.
                </h3>
                <p className="mt-3 text-[16.5px] leading-8 text-smoke">
                  Accu360 ERP adheres to industry-standard procedures and is tailored to meet the needs of small, medium, and large enterprises, especially those dealing with multiple warehouses, branches, or manufacturing units.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {erpTechStack.map((item) => (
                    <span key={item} className="chip !normal-case !tracking-normal">{item}</span>
                  ))}
                </div>
                <Link to="/enterprise-resource-planning" className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-vellum">
                  Explore ERP
                  <ArrowRight className="h-3.5 w-3.5 text-cobalt-soft" />
                </Link>
              </div>
              <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:col-span-7 xl:grid-cols-3">
                {erpIndustryCards.map((item, index) => (
                  <div key={item.title} className="rounded-xl border border-rule bg-surface/35 p-4">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">Industry 0{index + 1}</span>
                    <h4 className="mt-3 font-display text-[1.08rem] font-semibold leading-snug text-vellum">{item.title}</h4>
                    <p className="mt-2 text-[14.5px] leading-6 text-smoke">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 grid gap-5 lg:grid-cols-[0.9fr_1.65fr_1.25fr_0.95fr]">
              {homepageDirectoryColumns.map((column) => (
                <div key={column.title} className="min-w-0">
                  <h3 className="eyebrow text-gold">{column.title}</h3>
                  <ul className={`mt-4 grid gap-2 ${column.links.length > 12 ? "sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2" : ""}`}>
                    {column.links.map(([label, href]) => (
                      <li key={`${column.title}-${label}`}>
                        <Link
                          to={href}
                          className="group flex min-w-0 items-center justify-between gap-3 rounded-lg border border-rule bg-surface/35 px-3 py-2.5 text-[14.5px] font-medium leading-5 text-smoke transition-colors hover:border-cobalt-soft/60 hover:bg-cobalt/10 hover:text-vellum"
                        >
                          <span className="min-w-0 break-words">{label}</span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-mute transition-transform group-hover:translate-x-1" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="min-w-0">
                <h3 className="eyebrow text-gold">Contact Us</h3>
                <dl className="mt-4 grid gap-2">
                  {contactRows.map(([label, value]) => (
                    <div key={label} className="rounded-lg border border-rule bg-surface/35 px-3 py-2.5">
                      <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-mute">{label}</dt>
                      <dd className="mt-1 break-words text-[14.5px] font-medium leading-5 text-vellum">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4">
                  <h3 className="eyebrow text-gold">Follow Us:</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {socialLinks.map(([label, href]) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-rule bg-surface/35 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-smoke transition-colors hover:border-cobalt-soft/70 hover:text-vellum"
                      >
                        {label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactRow({ href, icon, label, value, external }) {
  const inner = (
    <>
      <span className="flex min-w-0 items-center gap-4">
        <span className="num-badge shrink-0">{icon}</span>
        <span className="flex min-w-0 flex-col">
          <span className="eyebrow text-gold">{label}</span>
          <span className="font-serif text-lg italic leading-snug text-vellum break-words">{value}</span>
        </span>
      </span>
      <ArrowRight className="h-4 w-4 shrink-0 text-mute transition-[color,transform] duration-300 group-hover:translate-x-1 group-hover:text-cobalt-soft" />
    </>
  );
  const cls = "glass-card beam-hover group flex items-center justify-between gap-4 p-5";

  if (external) {
    return (
      <li>
        <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{inner}</a>
      </li>
    );
  }
  return (
    <li>
      <Link to={href} className={cls}>{inner}</Link>
    </li>
  );
}
