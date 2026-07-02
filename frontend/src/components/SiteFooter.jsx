import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone, Twitter, Youtube } from "lucide-react";
import { footerLinks, socialLinks, contact, certifications } from "../data/content";

const socialIcons = {
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
  X: Twitter,
  YouTube: Youtube
};

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-rule bg-obsidian text-vellum" data-testid="site-footer">
      <div className="absolute inset-0 precision-grid opacity-30" aria-hidden="true" />
      <div className="absolute -top-32 left-1/2 h-64 w-[80vw] -translate-x-1/2 rounded-full bg-cobalt/15 blur-3xl" aria-hidden="true" />

      <div className="premium-container relative pt-10 pb-7 md:pt-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/legacy/images/logo.png"
                alt="Efforts Solutions IT"
                className="h-10 w-auto"
                loading="lazy"
              />
            </Link>
            <p className="mt-4 max-w-md text-[16px] leading-7 text-smoke">
              MCC approved IT, AI &amp; creative solutions partner — operating across UAE, US, UK and India.
              80% of our clients stay with us for more than 10 years and still continue.
            </p>

            <ul className="mt-5 grid gap-2.5">
              <li className="flex items-start gap-3 text-[15px] leading-7 text-vellum">
                <MapPin className="mt-0.5 h-4 w-4 text-gold shrink-0" />
                <span><span className="font-semibold text-gold">UAE office:</span> {contact.offices.uae}</span>
              </li>
              <li className="flex items-center gap-3 text-[14px] leading-6">
                <Phone className="h-4 w-4 text-gold shrink-0" />
                <a href={contact.phoneHref} className="link-underline">{contact.phoneLabel}</a>
                <span className="text-mute">·</span>
                <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1">
                  <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-3 text-[14px] leading-6">
                <Mail className="h-4 w-4 text-gold shrink-0" />
                <a href={contact.emailHref} className="link-underline">{contact.email}</a>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {certifications.map((c) => (
                <span key={c.code} className="chip chip--gold !text-[10.5px]">
                  {c.standard} {c.code}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid gap-6 sm:grid-cols-3">
            <FooterCol title="Company" links={footerLinks.quickLinks} />
            <FooterCol title="Services" links={footerLinks.services} />
            <FooterCol title="Solutions" links={footerLinks.solutions} />
          </div>
        </div>

        <div className="mt-8 h-px bg-gradient-to-r from-transparent via-rule-strong to-transparent" />

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-vellum/78">
            © {new Date().getFullYear()} Efforts Solutions IT · All rights reserved
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {socialLinks.map((s) => (
              <SocialIconLink key={s.label} item={s} />
            ))}
          </div>
        </div>

        <p className="mt-5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-smoke">
          UAE · US · UK · INDIA — Operating from Abu Dhabi
        </p>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div className="min-w-0">
      <h4 className="eyebrow text-gold">{title}</h4>
      <ul className={`mt-4 grid gap-2 ${links.length > 12 ? "xl:grid-cols-2 xl:gap-x-4" : ""}`}>
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.href} className="block min-w-0 break-words text-[14.5px] font-semibold leading-6 text-vellum/86 hover:text-vellum link-underline">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialIconLink({ item }) {
  const Icon = socialIcons[item.label] || MessageCircle;

  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={item.label}
      title={item.label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rule-strong text-smoke transition hover:border-gold/45 hover:bg-gold/10 hover:text-vellum"
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}
