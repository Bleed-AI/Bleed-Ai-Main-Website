"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FREE_BUILD, SERVICES } from "@/lib/offer";
import { freeBuildHref } from "@/lib/free-build";
import "@/app/paper.css";

// The menu (Taha 2026-12-30, sprint-2027-01): the four service pages and Pricing in one flat row, and one red button,
// "First build free". No dropdown, no "Packages", no list of services.
// `light` is accepted so every page keeps compiling: there is only the white header now.

/** The free build opens on the choice that fits the page the visitor is on. */
function buildFrom(pathname: string | null): string {
  const hit = SERVICES.find((s) => pathname?.startsWith(s.href.replace(/\/$/, "")));
  return freeBuildHref(hit?.id ?? "any");
}

const MORE = [
  { href: "/pricing/", name: "Pricing" },
  { href: "/about/", name: "About" },
  { href: "/blog/", name: "Articles" },
  { href: "/book-call/", name: "Book a strategy call" },
];

export default function Navigation({}: { light?: boolean } = {}) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const free = buildFrom(pathname);
  const here = (href: string) => (pathname?.startsWith(href.replace(/\/$/, "")) ? ("page" as const) : undefined);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawer.current?.querySelector<HTMLElement>("a")?.focus();
    const back = toggle.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab" || !drawer.current || !back) return;
      // Keep the keyboard inside the open menu: its links plus the close button.
      const stops = [back, ...Array.from(drawer.current.querySelectorAll<HTMLElement>("a"))];
      const i = stops.indexOf(document.activeElement as HTMLElement);
      e.preventDefault();
      stops[(i + (e.shiftKey ? -1 : 1) + stops.length) % stops.length].focus();
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      back?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <nav aria-label="Main" className="pp-nav" style={open ? { zIndex: 9992 } : undefined}>
        <div className="pp-nav-in mx-auto flex h-14 items-center justify-between px-5 sm:h-[58px] sm:px-8">
          <a href="/" aria-label="BleedAI, home" className="shrink-0">
            <Image src="/images/bleed-ai-logo-ink.svg" alt="BleedAI" width={160} height={48} className="h-8 w-auto sm:h-9 lg:h-11" />
          </a>
          <div className="hidden items-center gap-7 lg:flex">
            {SERVICES.filter((s) => s.id !== "ai").map((s) => (
              <a key={s.id} href={s.href} aria-current={here(s.href) ?? (s.id === "inbound" ? here("/get-recommended-by-ai/") : undefined)} className="pp-nav-link">{s.name}</a>
            ))}
            <span aria-hidden="true" className="h-4 w-px bg-[#D9D3C5]" />
            <a href="/pricing/" aria-current={here("/pricing/")} className="pp-nav-link">Pricing</a>
            <a href={free} className="pp-btn is-small" data-penn-cta="">{FREE_BUILD.short}</a>
          </div>
          <div className="flex items-center gap-1 lg:hidden">
            <a href={free} className="pp-btn is-small whitespace-nowrap" data-penn-cta="">{FREE_BUILD.short}</a>
            <button ref={toggle} type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="site-menu" aria-label={open ? "Close menu" : "Open menu"} className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-[#0E0E10]">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
                {open ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </nav>
      <div className="h-14 sm:h-[58px]" aria-hidden="true" />
      {open && (
        <div ref={drawer} id="site-menu" className="pp-drawer lg:hidden" onClick={(e) => (e.target as Element).closest("a") && setOpen(false)}>
          {SERVICES.map((s) => (
            <a key={s.id} href={s.href} aria-current={here(s.href)} className="pp-dl">{s.name}<span>{s.line}</span></a>
          ))}
          <div className="mt-4 grid grid-cols-2 gap-x-6">
            {MORE.map((m) => <a key={m.href} href={m.href} aria-current={here(m.href)} className="inline-flex min-h-[48px] items-center text-[16.5px] font-medium">{m.name}</a>)}
          </div>
          <a href={free} className="pp-btn mt-6 w-full">{FREE_BUILD.label}</a>
        </div>
      )}
    </>
  );
}
