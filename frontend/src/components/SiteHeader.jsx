import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navigation, contact } from "../data/content";
import Magnetic from "./Magnetic";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(null);
  const location = useLocation();

  useEffect(() => {
    function onScroll() { setScrolled(window.scrollY > 24); }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMegaOpen(null);
  }, [location.pathname]);

  return (
    <header
      data-testid="site-header"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-rule bg-obsidian/75 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="premium-container flex h-[72px] items-center justify-between md:h-[80px]">
        <Link to="/" className="group flex items-center gap-3" data-testid="header-logo-link">
          <img
            src="/legacy/images/logo.png"
            alt="Efforts Solutions IT"
            className="h-9 w-auto md:h-10"
            loading="eager"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-2 xl:gap-3" aria-label="Main">
          {navigation.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.items && setMegaOpen(item.label)}
              onMouseLeave={() => item.items && setMegaOpen(null)}
            >
              <NavLink
                to={item.href}
                end={item.href === "/"}
                className={({ isActive }) =>
                  `relative flex items-center gap-1.5 rounded-full px-4 py-2 text-[14.5px] font-semibold transition-colors ${
                    isActive ? "text-vellum" : "text-smoke hover:text-vellum"
                  }`
                }
                data-testid={`nav-${item.label.replace(/\s+/g, "-").toLowerCase()}`}
              >
                {item.label}
                {item.items && <ChevronDown className="h-3.5 w-3.5 opacity-70" />}
              </NavLink>
              <AnimatePresence>
                {item.items && megaOpen === item.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className={`absolute left-1/2 top-full z-50 mt-2 max-w-[calc(100vw-2rem)] ${megaPanelClass(item.label)}`}
                    style={{ x: "-50%" }}
                  >
                    <div className="glass-card p-2.5">
                      <div className={`grid gap-1 ${megaGridClass(item.label)}`}>
                        {item.items.map((sub) => (
                          <Link
                            key={sub.label}
                            to={sub.href}
                            className="group flex min-w-0 items-start gap-2 rounded-lg px-3 py-2 transition-colors hover:bg-white/[0.04]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold/70" aria-hidden="true" />
                            <span className="min-w-0 break-words text-[14.5px] leading-5 text-vellum transition-colors group-hover:text-cobalt-soft">
                              <span className="link-underline">{sub.label}</span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={contact.phoneHref}
            className="hidden md:inline-flex items-center gap-2 rounded-full border border-rule-strong px-3 py-1.5 text-[12px] font-mono text-vellum hover:border-gold/40 hover:text-gold transition"
            data-testid="header-phone"
          >
            <Phone className="h-3 w-3" />
            {contact.phoneLabel}
          </a>
          <Magnetic strength={0.18} className="header-contact-cta-wrap">
            <Link
              to="/contact-us"
              className="btn-primary !py-2.5 !px-5 text-[13px]"
              data-testid="header-contact-cta"
            >
              Contact Us
            </Link>
          </Magnetic>
          <button
            type="button"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-rule-strong text-vellum"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            data-testid="mobile-menu-toggle"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[72px] max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain border-t border-rule bg-obsidian/98 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
            style={{ WebkitOverflowScrolling: "touch" }}
            data-testid="mobile-nav"
          >
            <nav className="premium-container flex flex-col gap-1 py-5">
              {navigation.map((item) => (
                <div key={item.label} className="border-b border-rule/80 last:border-none py-2">
                  <Link
                    to={item.href}
                    className="flex items-center justify-between py-2 text-[15px] text-vellum"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.items && (
                    <div className="grid grid-cols-1 gap-1 pl-3 pb-2">
                      {item.items.map((s) => (
                        <Link
                          key={s.label}
                          to={s.href}
                          className="py-1 text-[14px] leading-6 text-smoke hover:text-vellum"
                          onClick={() => setOpen(false)}
                        >
                          · {s.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link to="/contact-us" className="btn-primary mt-4 w-fit" onClick={() => setOpen(false)}>
                Contact Us
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function megaPanelClass(label) {
  if (label === "Our Services") return "w-[760px] xl:w-[860px]";
  if (label === "Our Solutions") return "w-[680px] xl:w-[760px]";
  return "w-[360px]";
}

function megaGridClass(label) {
  if (label === "Our Services") return "grid-cols-3";
  if (label === "Our Solutions") return "grid-cols-2 xl:grid-cols-3";
  return "grid-cols-1";
}
