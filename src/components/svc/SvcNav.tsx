"use client";

import { useEffect, useState } from "react";
import { FREE_BUILD } from "@/lib/site-copy";

// Light nav for the service-company pages (2026-12-16). The dark pages keep components/Navigation.tsx,
// which now carries the same links and the same free build button.
export const NAV_LINKS: [string, string][] = [
  ["/services/", "Services"],
  ["/healthtech/", "Healthtech"],
  ["/team/", "Team"],
  ["/#how", "How we work"],
];

export default function SvcNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
          scrolled || open ? "bg-white/95 shadow-[0_1px_0_#e4e0d8] backdrop-blur" : "bg-white"
        }`}
      >
        <div className="wrap flex h-[68px] items-center justify-between gap-6">
          <a href="/" className="flex min-h-[44px] items-center gap-2.5 no-underline" aria-label="BleedAI home">
            <img src="/favicon.png?v=2" alt="" width={30} height={30} className="h-[30px] w-[30px]" />
            <span className="display text-[22px] leading-none text-[var(--ink)]">BleedAI</span>
          </a>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
            {NAV_LINKS.map(([href, label]) => (
              <a key={href} href={href} className="text-[15px] font-medium text-[var(--ink2)] no-underline transition-colors hover:text-[var(--ink)]">
                {label}
              </a>
            ))}
            <a href={FREE_BUILD.href} className="btn btn-red !px-5 !py-3 !text-[15px]">
              {FREE_BUILD.short}
            </a>
          </nav>
          <div className="flex items-center gap-1 lg:hidden">
          <a href={FREE_BUILD.href} className="btn btn-red !min-h-[44px] !px-4 !py-2.5 !text-[14px]">
            Free build
          </a>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--ink)]"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              {open ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
          </div>
        </div>
        {open && (
          <div className="border-t border-[var(--line)] bg-white lg:hidden">
            <nav className="wrap flex flex-col py-4" aria-label="Mobile">
              {NAV_LINKS.map(([href, label]) => (
                <a key={href} href={href} onClick={() => setOpen(false)} className="py-3.5 text-[18px] font-semibold text-[var(--ink)] no-underline">
                  {label}
                </a>
              ))}
              <a href={FREE_BUILD.href} onClick={() => setOpen(false)} className="btn btn-red mt-4 w-full">
                {FREE_BUILD.label}
              </a>
            </nav>
          </div>
        )}
      </header>
      <div className="h-[68px]" aria-hidden="true" />
    </>
  );
}
