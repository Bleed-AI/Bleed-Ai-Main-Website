"use client";

import { useEffect, useRef, useState } from "react";
import { LookBox, type Look } from "./LookBox";

// OFF THE PAGE since 30 Dec 2026: it was built around the website box. The free build is offered once, at the end of the page.
/** Shown once a visit, when a mouse leaves through the top of the page and no plan was sent. Never on a phone. */
export default function ExitAsk({ off, site, onDone }: { off: boolean; site: string; onDone: (r: Look) => void }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDialogElement>(null), blocked = useRef(off);
  blocked.current = off;
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const since = Date.now();
    const out = (e: MouseEvent) => {
      if (blocked.current || e.relatedTarget || e.clientY > 0 || Date.now() - since < 8000) return;
      try { if (sessionStorage.getItem("pbExit")) return; sessionStorage.setItem("pbExit", "1"); } catch { /* private mode: still only once per page */ }
      document.removeEventListener("mouseout", out);
      setOpen(true);
    };
    document.addEventListener("mouseout", out);
    return () => document.removeEventListener("mouseout", out);
  }, []);
  useEffect(() => { const d = box.current; if (open && d && !d.open) { d.showModal(); d.querySelector<HTMLInputElement>("input")?.focus(); } }, [open]);
  if (!open) return null;
  return (
    <dialog ref={box} className="pb-dialog" aria-labelledby="pb-exit-h" onClose={() => setOpen(false)} onClick={(e) => { if (e.target === box.current) box.current?.close(); }}>
      <div className="pb-dialog-in">
        <button type="button" className="pb-x" aria-label="Close" onClick={() => box.current?.close()}>&times;</button>
        <h2 id="pb-exit-h" className="pb-dh">Before you go: see what we&apos;d do for your company.</h2>
        <LookBox label="Put in your website. In a few seconds you see the plan we'd start with. No email needed." onDone={(r) => { box.current?.close(); onDone(r); }} />
        <p className="pb-alt">Or see our work first: <a className="pp-link" href={`${site}/free-build/`}>get one piece made for you, free</a>.</p>
      </div>
    </dialog>
  );
}
