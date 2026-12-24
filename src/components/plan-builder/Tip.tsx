"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

/** A small i that opens a note: hover, tap or keyboard. Stays inside the screen. Escape or a tap elsewhere closes it. */
export default function Tip({ about, children }: { about: string; children: ReactNode }) {
  const [open, setOpen] = useState(false), [pin, setPin] = useState(false), id = useId();
  const box = useRef<HTMLSpanElement>(null), note = useRef<HTMLSpanElement>(null), wait = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shut = () => { setOpen(false); setPin(false); };
  const hover = (on: boolean) => (e: React.PointerEvent) => { if (e.pointerType !== "mouse") return; if (wait.current) clearTimeout(wait.current); if (on) setOpen(true); else if (!pin) wait.current = setTimeout(() => setOpen(false), 160); };
  useEffect(() => {
    const n = note.current;
    if (!open || !n) return;
    n.style.setProperty("--x", "0px"); n.classList.remove("is-below");
    const r = n.getBoundingClientRect(), w = document.documentElement.clientWidth, dx = r.left < 12 ? 12 - r.left : r.right > w - 12 ? w - 12 - r.right : 0;
    n.style.setProperty("--x", `${dx}px`); n.classList.toggle("is-below", r.top < 90);
    const away = (e: Event) => { if (!box.current?.contains(e.target as Node)) shut(); }, esc = (e: KeyboardEvent) => { if (e.key === "Escape") { shut(); box.current?.querySelector("button")?.focus(); } };
    document.addEventListener("pointerdown", away); document.addEventListener("focusin", away); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("focusin", away); document.removeEventListener("keydown", esc); };
  }, [open]);
  return (
    <span ref={box} className="pb-tip" onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
      <button type="button" aria-label={`About ${about}`} aria-expanded={open} aria-controls={id} onClick={() => { if (open && pin) shut(); else { setOpen(true); setPin(true); } }}><i aria-hidden="true">i</i></button>
      <span ref={note} id={id} role="note" className="pb-tip-n" hidden={!open}>{children}</span>
    </span>
  );
}
