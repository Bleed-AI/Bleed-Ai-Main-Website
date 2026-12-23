"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { OUTCOMES, TRIAL } from "@/lib/slots";

// Nav (2026-10-30): packages menu, pricing, results, free first build CTA. The ROI calculator lives on /outbound only (Taha).
// The Sprint link is retired; its successor (Outbound Specialist) lives on /outbound.

function trialHrefFor(pathname: string | null): string {
  // Carry the outcome page the visitor came from so /trial can preselect it.
  const hit = OUTCOMES.find((o) => pathname?.startsWith(o.href.replace(/\/$/, "")));
  return hit ? `${TRIAL.href}?outcome=${hit.id}` : TRIAL.href;
}

// paper-allow: the OLD dark site variants (non-light Navigation). Only the paper (light) path is themed.
const OLD_NAV = [
  "bg-[#07070d]/90", // paper-allow: old dark site
  "rounded-2xl border border-[#2a2a3e] bg-[#0d0d16]/95 backdrop-blur-xl p-2 shadow-[0_24px_60px_rgba(0,0,0,0.55)]", // paper-allow: old dark site
  "hover:bg-white/[0.04]", // paper-allow: old dark site
  "text-white", // paper-allow: old dark site
  "text-[#9099b8]", // paper-allow: old dark site
  "border-white/5 hover:bg-white/[0.04]", // paper-allow: old dark site
  "text-[#ff6b67]", // paper-allow: old dark site
  "bg-[#B1130F] btn-glow", // paper-allow: old dark site
  "bg-black/70", // paper-allow: old dark site
  "bg-[#0d0d16]", // paper-allow: old dark site
  "hover:text-white", // paper-allow: old dark site
  "bg-white/5", // paper-allow: old dark site
  "text-white hover:text-[#ff6b67]", // paper-allow: old dark site
];

// Paper theme switch (2026-12-24): sun/moon button, 44px target. The attribute on <html> is the one source of truth;
// the no-flash script in layout.tsx sets it before paint from localStorage "bleedai-paper-theme". Default = light.
function PaperThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    // two instances exist (desktop and phone): both re-read the attribute when either flips
    const read = () => setDark(document.documentElement.getAttribute("data-paper-theme") === "dark");
    read();
    window.addEventListener("paper-theme", read);
    return () => window.removeEventListener("paper-theme", read);
  }, []);
  const flip = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.setAttribute("data-paper-theme", next);
    window.dispatchEvent(new Event("paper-theme"));
    try {
      localStorage.setItem("bleedai-paper-theme", next);
    } catch {
      /* private mode: the choice just is not remembered */
    }
  };
  return (
    <button
      type="button"
      onClick={flip}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={dark}
      data-paper-toggle=""
      className="pt-btn inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[color:var(--p-ink)] transition-colors duration-200 hover:bg-[var(--p-wash)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--p-red-text)]"
    >
      <svg className="pt-moon h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />
      </svg>
      <svg className="pt-sun h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
      </svg>
    </button>
  );
}

// light: the 2026-12-22 white homepage preview passes it; every other page keeps the dark nav.
export default function Navigation({ light = false }: { light?: boolean } = {}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const trialHref = trialHrefFor(pathname);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const openServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const closeServicesSoon = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 160);
  };

  const linkCls =
    "text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300";

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 transition-all duration-500 ${mobileMenuOpen ? "z-[9990]" : "z-50"}`}>
        <div className={`border-b border-[var(--border-color)] backdrop-blur-xl ${light ? "bg-[var(--p-nav)]" : OLD_NAV[0]}`}>
          <div className={light ? "max-w-6xl mx-auto px-5 sm:px-8" : "max-w-7xl mx-auto px-6 lg:px-8"}>
            <div className="h-14 sm:h-[58px] flex justify-between items-center">
              <a href="/" className="relative group">
                <Image
                  src={light ? "/images/bleed-ai-logo-ink.svg" : "/images/bleed-ai-logo.svg"}
                  alt="BleedAI"
                  width={160}
                  height={48}
                  className={`h-8 sm:h-9 lg:h-11 w-auto transition-transform duration-300 group-hover:scale-105 ${light ? "p-logo-light" : ""}`}
                />
                {light && (
                  <Image
                    src="/images/bleed-ai-logo.svg"
                    alt=""
                    aria-hidden="true"
                    width={160}
                    height={48}
                    className="p-logo-dark h-8 sm:h-9 lg:h-11 w-auto transition-transform duration-300 group-hover:scale-105"
                  />
                )}
              </a>

              {/* Desktop */}
              <div className="hidden lg:flex items-center gap-7">
                <div className="relative" onMouseEnter={openServices} onMouseLeave={closeServicesSoon}>
                  <button
                    type="button"
                    className={`${linkCls} inline-flex items-center gap-1`}
                    aria-expanded={servicesOpen}
                    onClick={() => setServicesOpen((v) => !v)}
                  >
                    Packages
                    <svg className={`w-3.5 h-3.5 transition-transform ${servicesOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {servicesOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[440px]">
                      <div className={light ? "rounded-2xl border border-[var(--p-line)] bg-[var(--p-card)] p-2 shadow-[0_18px_40px_var(--p-pop-shadow)]" : OLD_NAV[1]}>
                        {OUTCOMES.map((o) => (
                          <a key={o.id} href={o.href} className={`flex flex-col gap-0.5 rounded-xl px-4 py-3 transition-colors ${light ? "hover:bg-[var(--p-wash)]" : OLD_NAV[2]}`}>
                            <span className={`text-[14px] font-semibold ${light ? "text-[color:var(--p-ink)]" : OLD_NAV[3]}`}>{o.title}</span>
                            <span className={`text-[12.5px] leading-snug ${light ? "text-[color:var(--p-sub)]" : OLD_NAV[4]}`}>{o.name}: {o.summary}</span>
                          </a>
                        ))}
                        <a href="/pricing/#builder" className={`mt-1 flex items-center justify-between rounded-xl px-4 py-3 border-t ${light ? "border-[var(--p-line)] hover:bg-[var(--p-wash)]" : OLD_NAV[5]}`}>
                          <span className={`text-[13px] font-semibold ${light ? "text-[color:var(--p-red-text)]" : OLD_NAV[6]}`}>Build your own from services</span>
                          <span className={light ? "text-[color:var(--p-red-text)]" : OLD_NAV[6]}>&rarr;</span>
                        </a>
                      </div>
                    </div>
                  )}
                </div>
                {light && <PaperThemeToggle />}
                <a href="/pricing/" className={linkCls}>Pricing</a>
                <a href="/#results-section" className={linkCls}>Results</a>
                <a
                  href={trialHref}
                  data-penn-cta=""
                  className={`group relative px-5 py-2.5 text-[color:var(--p-on-red)] rounded-full text-sm font-semibold overflow-hidden transition-all duration-300 ${light ? "bg-[var(--p-red)] hover:bg-[var(--p-red-hover)]" : OLD_NAV[7]}`}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <span>{TRIAL.short}</span>
                    <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </a>
              </div>

              {/* Mobile */}
              <div className="flex lg:hidden items-center gap-1 sm:gap-2">
                {light && <PaperThemeToggle />}
                <a
                  href={trialHref}
                  data-penn-cta=""
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 text-[color:var(--p-on-red)] rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap ${light ? "bg-[var(--p-red)]" : OLD_NAV[7]}`}
                >
                  {TRIAL.short}
                </a>
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="text-[var(--text-primary)] p-1.5 sm:p-2 -mr-1"
                  aria-label="Toggle menu"
                >
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    {mobileMenuOpen ? (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                    )}
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
      <div className="h-14 sm:h-[58px]" aria-hidden="true" />

      {mobileMenuOpen && (
        <>
          <div className={`fixed inset-0 backdrop-blur-sm z-[9990] lg:hidden ${light ? "bg-[var(--p-scrim)]" : OLD_NAV[8]}`} onClick={() => setMobileMenuOpen(false)} />
          <div className={`fixed top-0 right-0 bottom-0 w-full sm:w-[400px] border-l border-[var(--border-color)] z-[9991] lg:hidden overflow-y-auto shadow-2xl h-screen ${light ? "bg-[var(--p-card)]" : OLD_NAV[9]}`}>
            <div className="p-6 sm:p-8 min-h-full flex flex-col">
              <button
                onClick={() => setMobileMenuOpen(false)}
                className={`absolute top-5 right-5 text-[var(--text-secondary)] p-2 rounded-lg ${light ? "hover:text-[color:var(--p-ink)]" : OLD_NAV[10]}`}
                aria-label="Close menu"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <nav className="mt-14 flex flex-col gap-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--p-label)] mb-2">Packages</p>
                {OUTCOMES.map((o) => (
                  <a key={o.id} href={o.href} onClick={() => setMobileMenuOpen(false)} className={`rounded-xl px-3 py-3 ${light ? "hover:bg-[var(--p-wash)]" : OLD_NAV[2]}`}>
                    <span className={`block text-[16px] font-semibold ${light ? "text-[color:var(--p-ink)]" : OLD_NAV[3]}`}>{o.title}</span>
                    <span className={`block text-[13px] ${light ? "text-[color:var(--p-sub)]" : OLD_NAV[4]}`}>{o.name}</span>
                  </a>
                ))}
                <div className={`my-4 h-px ${light ? "bg-[var(--p-line)]" : OLD_NAV[11]}`} />
                {[
                  ["/pricing/", "Pricing"],
                  ["/pricing/#builder", "Build your own from services"],
                  ["/#results-section", "Results"],
                ].map(([href, label]) => (
                  <a key={href} href={href} onClick={() => setMobileMenuOpen(false)} className={`px-3 py-3 text-[16px] font-semibold ${light ? "text-[color:var(--p-ink)] hover:text-[color:var(--p-red-text)]" : OLD_NAV[12]}`}>
                    {label}
                  </a>
                ))}
                <a
                  href={trialHref}
                  data-penn-cta=""
                  onClick={() => setMobileMenuOpen(false)}
                  className={`mt-6 flex items-center justify-center gap-2 w-full px-6 py-4 text-[color:var(--p-on-red)] rounded-full font-bold text-base ${light ? "bg-[var(--p-red)]" : OLD_NAV[7]}`}
                >
                  {TRIAL.label} &rarr;
                </a>
              </nav>
            </div>
          </div>
        </>
      )}
    </>
  );
}
