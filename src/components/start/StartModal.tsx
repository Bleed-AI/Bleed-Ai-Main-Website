"use client";

import { useEffect, useRef, useState } from "react";
import { jakarta } from "@/app/blog/_paper/font";
import StartFlow from "./StartFlow";
import { isBookCall, readStartSelection, type StartSelection } from "./startQuery";

/**
 * Site-wide call popup (Taha 2026-10-30, on paper since 2026-12-30). A link to /book-call/ opens this instead of leaving the
 * page. Links stay real links, so a visitor without JavaScript (or a link in an email) lands on the page itself.
 * A link inside a dialog, or one with data-direct, goes straight to the page: that visitor has already told us who they are.
 */
export default function StartModal() {
  const box = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<{ selection: StartSelection; key: number } | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.dataset.direct !== undefined || a.closest("dialog")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || !isBookCall(url.pathname) || isBookCall(window.location.pathname)) return;
      e.preventDefault();
      setOpen({ selection: readStartSelection(url.search), key: Date.now() });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!open) return;
    const d = box.current;
    if (d && !d.open) d.showModal();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;
  return (
    <dialog
      ref={box}
      aria-label="Book a strategy call"
      className={`${jakarta.variable} pp st-dialog`}
      onClose={() => setOpen(null)}
      onMouseDown={(e) => e.target === box.current && box.current?.close()}
    >
      <div className="st-in">
        <button type="button" onClick={() => box.current?.close()} aria-label="Close" className="st-x">&times;</button>
        <StartFlow key={open.key} selection={open.selection} page={window.location.pathname} />
      </div>
    </dialog>
  );
}
