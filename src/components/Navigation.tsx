"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { OUTCOMES, TRIAL } from "@/lib/slots";

// Nav (2026-10-30): packages menu, pricing, results, free first build CTA. The ROI calculator lives on /outbound only (Taha).
// The Sprint link is retired; its successor (Outbound Specialist) lives on /outbound.

// Packages menu (Sophiya 2026-12-25): three outcomes only (website one paused), plain titles, real brand logos after each title.
const NAV_ICONS: Record<string, { src: string; alt: string }[]> = {
  shortlisted: [
    { src: "/images/brand/chatgpt.png", alt: "ChatGPT" },
    { src: "/images/brand/claude.png", alt: "Claude" },
    { src: "/images/shortlisted/live/gemini.svg", alt: "Gemini" },
  ],
  "linkedin-authority": [{ src: "/images/brand/linkedin.png", alt: "LinkedIn" }],
  outbound: [
    { src: "/images/brand/gmail.png", alt: "Email" },
    { src: "/images/brand/linkedin.png", alt: "LinkedIn" },
  ],
};
const NAV_OUTCOMES = OUTCOMES.filter((o) => o.id !== "inbound-engine").map((o) =>
  o.id === "shortlisted"
    ? { ...o, title: "Get recommended by AI", summary: "When your buyers ask ChatGPT, Claude or Perplexity who to hire, your name comes up." }
    : o,
);
function NavIcons({ id }: { id: string }) {
  const icons = NAV_ICONS[id] || [];
  return (
    <span className="inline-flex items-center gap-1 shrink-0" aria-hidden="true">
      {icons.map((i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={i.src + i.alt} src={i.src} alt="" width={16} height={16} className="w-4 h-4 rounded-[4px] object-contain" />
      ))}
    </span>
  );
}

function trialHrefFor(pathname: string | null): string {
  // Carry the outcome page the visitor came from so /trial can preselect it.
  const hit = OUTCOMES.find((o) => pathname?.startsWith(o.href.replace(/\/$/, "")));
  return hit ? `${TRIAL.href}?outcome=${hit.id}` : TRIAL.href;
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
        <div className={`border-b border-[var(--border-color)] backdrop-blur-xl ${light ? "bg-white/90" : "bg-[#07070d]/90"}`}>
          <div className={light ? "max-w-6xl mx-auto px-5 sm:px-8" : "max-w-7xl mx-auto px-6 lg:px-8"}>
            <div className="h-14 sm:h-[58px] flex justify-between items-center">
              <a href="/" className="relative group">
                <Image
                  src={light ? "/images/bleed-ai-logo-ink.svg" : "/images/bleed-ai-logo.svg"}
                  alt="BleedAI"
                  width={160}
                  height={48}
                  className="h-8 sm:h-9 lg:h-11 w-auto transition-transform duration-300 group-hover:scale-105"
                />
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
                      <div className={light ? "rounded-2xl border border-[#ECECEF] bg-white p-2 shadow-[0_18px_40px_rgba(14,14,16,0.12)]" : "rounded-2xl border border-[#2a2a3e] bg-[#0d0d16]/95 backdrop-blur-xl p-2 shadow-[0_24px_60px_rgba(0,0,0,0.55)]"}>
                        {NAV_OUTCOMES.map((o) => (
                          <a key={o.id} href={o.href} className={`flex flex-col gap-0.5 rounded-xl px-4 py-3 transition-colors ${light ? "hover:bg-[#F6F6F8]" : "hover:bg-white/[0.04]"}`}>
                            <span className={`inline-flex items-center gap-2 text-[14px] font-semibold ${light ? "text-[#0E0E10]" : "text-white"}`}>{o.title}<NavIcons id={o.id} /></span>
                            <span className={`text-[12.5px] leading-snug ${light ? "text-[#5B5B66]" : "text-[#9099b8]"}`}>{o.summary}</span>
                          </a>
                        ))}
                        <a href="/pricing/#builder" className={`mt-1 flex items-center justify-between rounded-xl px-4 py-3 border-t ${light ? "border-[#ECECEF] hover:bg-[#F6F6F8]" : "border-white/5 hover:bg-white/[0.04]"}`}>
                          <span className={`text-[13px] font-semibold ${light ? "text-[#C4161C]" : "text-[#ff6b67]"}`}>Build your own from services</span>
                          <span className={light ? "text-[#C4161C]" : "text-[#ff6b67]"}>&rarr;</span>
                        </a>
                      </div>
                    </div>
                  )}
                </div>
                <a href="/pricing/" className={linkCls}>Pricing</a>
                <a href="/#results-section" className={linkCls}>Results</a>
                <a
                  href={trialHref}
                  data-penn-cta=""
                  className={`group relative px-5 py-2.5 text-white rounded-[8px_12px_9px_11px] shadow-[0_3px_0_#8f0f14,0_8px_12px_rgba(14,14,16,0.16)] active:translate-y-[2px] active:shadow-[0_1px_0_#8f0f14,0_3px_6px_rgba(14,14,16,0.16)] text-sm font-semibold overflow-hidden transition-[background-color,transform,box-shadow] duration-150 ${light ? "bg-[#C4161C] hover:bg-[#a31217]" : "bg-[#B1130F] hover:bg-[#a31217]"}`}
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
              <div className="flex lg:hidden items-center gap-2 sm:gap-3">
                <a
                  href={trialHref}
                  data-penn-cta=""
                  className={`inline-flex min-h-[44px] items-center px-3 sm:px-4 text-white rounded-[8px_12px_9px_11px] shadow-[0_3px_0_#8f0f14,0_8px_12px_rgba(14,14,16,0.16)] active:translate-y-[2px] active:shadow-[0_1px_0_#8f0f14,0_3px_6px_rgba(14,14,16,0.16)] text-xs sm:text-sm font-semibold whitespace-nowrap ${light ? "bg-[#C4161C]" : "bg-[#B1130F]"}`}
                >
                  {TRIAL.short}
                </a>
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="text-[var(--text-primary)] inline-flex h-11 w-11 items-center justify-center -mr-2"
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
          <div className={`fixed inset-0 backdrop-blur-sm z-[9990] lg:hidden ${light ? "bg-black/30" : "bg-black/70"}`} onClick={() => setMobileMenuOpen(false)} />
          <div className={`fixed top-0 right-0 bottom-0 w-full sm:w-[400px] border-l border-[var(--border-color)] z-[9991] lg:hidden overflow-y-auto shadow-2xl h-screen ${light ? "bg-white" : "bg-[#0d0d16]"}`}>
            <div className="p-6 sm:p-8 min-h-full flex flex-col">
              <button
                onClick={() => setMobileMenuOpen(false)}
                className={`absolute top-5 right-5 text-[var(--text-secondary)] p-2 rounded-lg ${light ? "hover:text-[#0E0E10]" : "hover:text-white"}`}
                aria-label="Close menu"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <nav className="mt-14 flex flex-col gap-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#505570] mb-2">Packages</p>
                {NAV_OUTCOMES.map((o) => (
                  <a key={o.id} href={o.href} onClick={() => setMobileMenuOpen(false)} className={`rounded-xl px-3 py-3 ${light ? "hover:bg-[#F6F6F8]" : "hover:bg-white/[0.04]"}`}>
                    <span className={`flex items-center gap-2 text-[16px] font-semibold ${light ? "text-[#0E0E10]" : "text-white"}`}>{o.title}<NavIcons id={o.id} /></span>
                    <span className={`block text-[13px] ${light ? "text-[#5B5B66]" : "text-[#9099b8]"}`}>{o.summary}</span>
                  </a>
                ))}
                <div className={`my-4 h-px ${light ? "bg-[#ECECEF]" : "bg-white/5"}`} />
                {[
                  ["/pricing/", "Pricing"],
                  ["/pricing/#builder", "Build your own from services"],
                  ["/#results-section", "Results"],
                ].map(([href, label]) => (
                  <a key={href} href={href} onClick={() => setMobileMenuOpen(false)} className={`px-3 py-3 text-[16px] font-semibold ${light ? "text-[#0E0E10] hover:text-[#C4161C]" : "text-white hover:text-[#ff6b67]"}`}>
                    {label}
                  </a>
                ))}
                <a
                  href={trialHref}
                  data-penn-cta=""
                  onClick={() => setMobileMenuOpen(false)}
                  className={`mt-6 flex items-center justify-center gap-2 w-full min-h-[48px] px-6 py-4 text-white rounded-[8px_12px_9px_11px] shadow-[0_3px_0_#8f0f14,0_8px_12px_rgba(14,14,16,0.16)] active:translate-y-[2px] font-bold text-base ${light ? "bg-[#C4161C]" : "bg-[#B1130F]"}`}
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
