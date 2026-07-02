import React, { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle2, AlertCircle } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import Magnetic from "../components/Magnetic";
import ButtonLink from "../components/ButtonLink";
import { contact, socialLinks } from "../data/content";
import { findLegacyPage } from "../data/legacyContent";

const API_BASE = process.env.REACT_APP_BACKEND_URL || "";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", msg: "" });
  const mapEmbed = findLegacyPage("/contact-us")?.embeds?.[0];

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ state: "sending", msg: "" });
    try {
      const res = await fetch(`${API_BASE}/api/lead`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source: "contact-page" })
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.detail || `HTTP ${res.status}`);
      }
      const data = await res.json();
      setStatus({ state: "success", msg: `Enquiry received · ref ${data.id?.slice(-6)}` });
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      setStatus({ state: "error", msg: err.message || "Could not send. Try email or WhatsApp." });
    }
  }

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        eyebrow="08 · Contact us"
        title="Contact Us"
        italicWord="Us"
        subtitle="Get in touch with Efforts Solutions IT, a trusted IT support company in Abu Dhabi. Contact us today for reliable tech solutions."
        density="rich"
      />

      <section className="relative overflow-hidden bg-void text-vellum">
        <div className="premium-container py-8 md:py-10">
          <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] xl:gap-6">
            <Reveal className="min-w-0 max-w-full">
              <span className="section-index section-index--plain">Reach us</span>
              <h2 className="display mt-4 text-balance text-[clamp(1.75rem,3vw,2.35rem)]">
                Our <em>Office Locations</em>
              </h2>
              <p className="mt-4 text-[17px] leading-7 text-smoke">
                Contact us at the Consulting Effortz office nearest to you or submit a business inquiry online.
              </p>

              <ul className="mt-6 grid gap-2.5">
                <ContactCard icon={<MapPin className="h-4 w-4" />} label="UAE office" value={contact.offices.uae} />
                <ContactCard icon={<MapPin className="h-4 w-4" />} label="US office" value={contact.offices.us} />
                <ContactCard icon={<MapPin className="h-4 w-4" />} label="UK office" value={contact.offices.uk} />
                <ContactCard icon={<MapPin className="h-4 w-4" />} label="India office" value={contact.offices.india} />
                <ContactCard icon={<Phone className="h-4 w-4" />} label="Call us" value={contact.phoneLabel} href={contact.phoneHref} />
                <ContactCard icon={<MessageCircle className="h-4 w-4" />} label="WhatsApp" value="Chat with us" href={contact.whatsappHref} external />
                <ContactCard icon={<Mail className="h-4 w-4" />} label="Email" value={contact.email} href={contact.emailHref} />
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <Magnetic><ButtonLink href={contact.whatsappHref} external variant="primary">WhatsApp now</ButtonLink></Magnetic>
                <Magnetic><ButtonLink href={contact.phoneHref} variant="secondary">Call</ButtonLink></Magnetic>
              </div>

              <div className="mt-7 divider-glow" />
              {mapEmbed && (
                <div className="mt-5 cine-frame aspect-[16/10] overflow-hidden" data-testid="contact-map-embed">
                  <iframe
                    src={mapEmbed.src}
                    title={mapEmbed.title || "Efforts Solutions IT map"}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
              )}
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.22em] text-smoke">
                {contact.regions}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {socialLinks.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="font-mono text-[11px] uppercase tracking-[0.18em] text-smoke hover:text-vellum">
                    {s.label} ↗
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="min-w-0 max-w-full">
              <form
                onSubmit={handleSubmit}
                className="glass-card relative p-5 md:p-7"
                data-testid="contact-form"
                noValidate
              >
                <span className="tape-label">Enquiry form</span>
                <h3 className="display mt-5 text-[clamp(1.4rem,2.4vw,2rem)]">
                  Contact <em>us</em>
                </h3>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <Field label="Your name" name="name" value={form.name} onChange={handleChange} required />
                  <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
                  <Field label="Phone" name="phone" value={form.phone} onChange={handleChange} className="sm:col-span-2" />
                  <Field label="How can we help?" name="message" textarea value={form.message} onChange={handleChange} required className="sm:col-span-2" />
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={status.state === "sending"}
                    data-testid="contact-submit"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {status.state === "sending" ? "Sending…" : "Send enquiry"}
                  </button>

                  {status.state === "success" && (
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-mint" data-testid="contact-status-success">
                      <CheckCircle2 className="h-4 w-4" />
                      {status.msg}
                    </span>
                  )}
                  {status.state === "error" && (
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-clay" style={{ color: "#f59e0b" }} data-testid="contact-status-error">
                      <AlertCircle className="h-4 w-4" />
                      {status.msg}
                    </span>
                  )}
                </div>

                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
                  We respond within 1 business day · 24/7 support available
                </p>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactCard({ icon, label, value, href, external }) {
  const body = (
    <>
      <span className="num-badge num-badge--gold shrink-0">{icon}</span>
      <div className="min-w-0">
        <p className="eyebrow text-gold">{label}</p>
        <p className="mt-1 break-words text-[15.5px] leading-6 text-vellum [overflow-wrap:anywhere]">{value}</p>
      </div>
    </>
  );
  const cls = "glass-card beam-hover flex min-w-0 items-start gap-4 overflow-hidden p-4";
  if (href) {
    if (external) {
      return (
        <li>
          <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{body}</a>
        </li>
      );
    }
    return (
      <li>
        <a href={href} className={cls}>{body}</a>
      </li>
    );
  }
  return <li className={cls}>{body}</li>;
}

function Field({ label, name, value, onChange, type = "text", textarea, required, className = "" }) {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-smoke">{label}{required && <span className="text-gold"> *</span>}</span>
      {textarea ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          rows={5}
          className="rounded-xl border border-rule-strong bg-surface/50 backdrop-blur px-4 py-3 text-[15.5px] text-vellum placeholder:text-mute outline-none transition focus:border-cobalt-soft focus:bg-surface/80"
          data-testid={`contact-field-${name}`}
        />
      ) : (
        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          className="rounded-xl border border-rule-strong bg-surface/50 backdrop-blur px-4 py-3 text-[15.5px] text-vellum placeholder:text-mute outline-none transition focus:border-cobalt-soft focus:bg-surface/80"
          data-testid={`contact-field-${name}`}
        />
      )}
    </label>
  );
}
