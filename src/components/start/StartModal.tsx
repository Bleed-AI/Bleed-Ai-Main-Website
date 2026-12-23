"use client";

import { useEffect, useRef, useState } from "react";
import StartFlow from "./StartFlow";
import { modeForPath, readStartSelection, type StartSelection } from "./startQuery";

/**
 * Any link to /book-call/ opens this sheet in place of leaving the page. Links stay real links, so without JavaScript, or with
 * a modifier key, the page itself opens. Escape, the back button or a click outside closes it (a click outside only while nothing
 * is typed), the focus goes back where it was, and what was typed is still there the next time.
 */
export default function StartModal() {
  const [open, setOpen] = useState<{ selection: StartSelection; key: number } | null>(null);
  const box = useRef<HTMLDivElement | null>(null), back = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || !modeForPath(url.pathname) || modeForPath(window.location.pathname)) return;
      e.preventDefault(); back.current = a;
      setOpen({ selection: readStartSelection(url.search), key: Date.now() }); window.history.pushState({ start: 1 }, "");
    };
    const onBack = () => setOpen(null);
    document.addEventListener("click", onClick); window.addEventListener("popstate", onBack);
    return () => { document.removeEventListener("click", onClick); window.removeEventListener("popstate", onBack); };
  }, []);

  /** Closing takes our own history entry back, which closes the sheet. */
  const close = () => { if (window.history.state?.start) window.history.back(); else setOpen(null); };
  const outside = () => { if (!Array.from(box.current?.querySelectorAll("input") ?? []).some((i) => i.value.trim())) close(); };

  useEffect(() => {
    if (!open) return;
    const sheet = box.current?.closest<HTMLElement>("[role=dialog]"), rest: HTMLElement[] = []; // everything behind the sheet is switched off, so focus stays here even past the calendar frame
    for (let n: HTMLElement | null | undefined = sheet; n && n !== document.body; n = n.parentElement) for (const s of Array.from(n.parentElement?.children ?? [])) if (s !== n && s instanceof HTMLElement && !s.inert && !/^(SCRIPT|STYLE|LINK)$/.test(s.tagName)) { s.inert = true; rest.push(s); }
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    box.current?.querySelector<HTMLElement>("input")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab" || !box.current) return;
      const f = Array.from(box.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled]),input:not(.hidden),iframe")), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); rest.forEach((s) => { s.inert = false; }); back.current?.focus?.({ preventScroll: true }); };
  }, [open]);

  if (!open) return null;
  return (
    <div className="pp bai-jakarta fixed inset-0 z-[10000] flex items-end justify-center bg-[rgba(20,17,12,.55)] sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label="Book a call" onClick={outside}>
      <div ref={box} className="relative max-h-[94vh] w-full max-w-[640px] overflow-y-auto rounded-t-[10px] bg-white p-6 shadow-[0_24px_60px_rgba(20,17,12,.35)] sm:rounded-[7px_12px_8px_10px] sm:p-9" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={close} aria-label="Close" className="absolute right-2 top-2 grid h-11 w-11 place-items-center text-[#55555F] hover:text-[#C4161C]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><path d="M5.2 5.4C10 9.8 14.4 14.2 18.9 18.7M18.7 5.2C14.2 9.9 9.8 14.3 5.3 18.8" /></svg>
        </button>
        <StartFlow key={open.key} selection={open.selection} page={window.location.pathname} />
      </div>
    </div>
  );
}
