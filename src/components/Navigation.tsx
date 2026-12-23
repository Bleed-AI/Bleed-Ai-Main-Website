"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { OUTCOMES, SLOTS, TRIAL } from "@/lib/slots";

/**
 * The one header, on paper, for every page (23 Dec 2026). What we do opens a menu of the four outcome pages plus the full
 * list of services; then pricing, results, articles and the free build. The menu opens on hover and on click or Enter,
 * closes on Escape, on a click outside and when focus leaves it. On a phone it is a full sheet.
 */
function freeBuildHref(pathname: string | null): string {
  // Carry the outcome page the visitor came from so /free-build/ can preselect it.
  const hit = OUTCOMES.find((o) => pathname?.startsWith(o.href.replace(/\/$/, "")));
  return hit ? `${TRIAL.href}?outcome=${hit.id}` : TRIAL.href;
}

const LINKS = [
  { href: "/pricing/", label: "Pricing" },
  { href: "/#results-section", label: "Results" },
  { href: "/blog/", label: "Articles" },
  { href: "/about/", label: "About" },
];

// `light` is accepted so older pages keep compiling; there is only the paper header now.
export default function Navigation(_props: { light?: boolean } = {}) {
  const [drawer, setDrawer] = useState(false);
  const [menu, setMenu] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrap = useRef<HTMLDivElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const burger = useRef<HTMLButtonElement | null>(null);
  const pathname = usePathname();
  const cta = freeBuildHref(pathname);
  const here = (href: string) => (!href.includes("#") && pathname?.startsWith(href.replace(/\/$/, "")) ? ("page" as const) : undefined);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    if (drawer) drawerRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  useEffect(() => {
    if (!menu && !drawer) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (menu) document.querySelector<HTMLElement>('.pp-nav [aria-expanded="true"]')?.focus();
        setMenu(false);
        if (drawer) {
          setDrawer(false);
          burger.current?.focus();
        }
      }
      if (e.key === "Tab" && drawer && drawerRef.current) {
        const f = Array.from(drawerRef.current.querySelectorAll<HTMLElement>("a,button"));
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    const onDown = (e: PointerEvent) => {
      if (menu && wrap.current && !wrap.current.contains(e.target as Node)) setMenu(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [menu, drawer]);

  const open = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenu(true);
  };
  const closeSoon = () => {
    closeTimer.current = setTimeout(() => setMenu(false), 180);
  };

  return (
    <>
      <header className="pp-nav">
        <div className="pp-in flex h-[58px] items-center justify-between">
          <a href="/" aria-label="BleedAI, home" className="flex min-h-[44px] items-center">
            <Image src="/images/bleed-ai-logo-ink.svg" alt="BleedAI" width={140} height={48} className="h-9 w-auto" priority />
          </a>

          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            <div
              ref={wrap}
              className="relative"
              onPointerEnter={(e) => e.pointerType === "mouse" && open()}
              onPointerLeave={(e) => e.pointerType === "mouse" && closeSoon()}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setMenu(false)}
            >
              <button type="button" className="pp-nav-link" aria-expanded={menu} aria-controls="nav-what" onClick={(e) => (e.detail === 0 || !menu ? setMenu((m) => !m) : null)}>
                What we do
                <svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ rotate: menu ? "180deg" : "0deg", transition: "rotate .2s" }}>
                  <path d="M4 7.2C6 9.4 8 11.4 10.1 13.4 12 11.3 14 9.3 16.2 7.1" />
                </svg>
              </button>
              <div id="nav-what" className="pp-menu" hidden={!menu}>
                <div className="grid grid-cols-2 gap-1">
                  {OUTCOMES.map((o) => (
                    <a key={o.id} href={o.href} className="pp-menu-item">
                      <b>{o.title}</b>
                      <span>{o.summary}</span>
                    </a>
                  ))}
                </div>
                <a href="/services/" className="pp-menu-item mt-1 border-t border-[#E4E0D7]">
                  <b>All {SLOTS.length} services</b>
                  <span>Everything the team can run for you, and what arrives each month.</span>
                </a>
              </div>
            </div>
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="pp-nav-link" aria-current={here(l.href)}>
                {l.label}
              </a>
            ))}
            <a href={cta} data-penn-cta="" className="pp-btn is-small">
              {TRIAL.short}
            </a>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <a href={cta} data-penn-cta="" className="pp-btn is-small" style={{ paddingLeft: 14, paddingRight: 14, fontSize: 14 }}>
              {TRIAL.short}
            </a>
            <button ref={burger} type="button" onClick={() => setDrawer(true)} className="-mr-2 grid h-11 w-11 place-items-center" aria-label="Open menu" aria-expanded={drawer}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0E0E10" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
                <path d="M3.6 7.2C9 6.6 15 7.4 20.4 7M3.5 12.2C9 11.7 15 12.5 20.3 12M3.7 17.1C9 16.7 15 17.4 20.4 17" />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <div className="h-[58px]" aria-hidden="true" />

      {drawer && (
        <div ref={drawerRef} className="pp-drawer lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" onClick={() => { setDrawer(false); burger.current?.focus(); }} className="absolute right-3 top-2 grid h-11 w-11 place-items-center" aria-label="Close menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0E0E10" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
              <path d="M5.2 5.4C10 9.8 14.4 14.2 18.9 18.7M18.7 5.2C14.2 9.9 9.8 14.3 5.3 18.8" />
            </svg>
          </button>
          <nav aria-label="Menu">
            {OUTCOMES.map((o) => (
              <a key={o.id} href={o.href} className="pp-dl" onClick={() => setDrawer(false)}>
                {o.title}
                <span>{o.name}</span>
              </a>
            ))}
            {[{ href: "/services/", label: `All ${SLOTS.length} services` }, ...LINKS].map((l) => (
              <a key={l.href} href={l.href} className="pp-dl" onClick={() => setDrawer(false)}>
                {l.label}
              </a>
            ))}
            <a href={cta} data-penn-cta="" className="pp-btn mt-7 w-full" onClick={() => setDrawer(false)}>
              {TRIAL.label}
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
