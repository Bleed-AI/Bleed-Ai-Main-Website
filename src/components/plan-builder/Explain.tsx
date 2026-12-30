"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Spot } from "./math";

/** What a goal or a tile says about itself. */
export type Note = { key: string; title: string; lines: [string, string][]; foot?: string[] };
/** What the mouse or the keyboard is on: a goal (its words are made from the plan as it is now) or a tile with fixed words. */
export type Pointed = { el: HTMLElement; spot?: Spot; note?: Note };
export const NOTE_ID = "pb-note";

function Lines({ note }: { note: Note }) {
  return <dl>{note.lines.map(([k, v]) => <div key={k}>{note.lines.length > 1 && <dt>{k}</dt>}<dd>{v}</dd></div>)}</dl>;
}

type Pos = { x: number; y: number; side: "below" | "above"; tail: number; high?: number };
/** The note beside a block: mouse and keyboard. It never covers the block it belongs to and stays inside the screen. */
export function Bubble({ el, note, onStay, onLeave, onShut }: { el: HTMLElement | null; note: Note | null; onStay: () => void; onLeave: () => void; onShut: () => void }) {
  const box = useRef<HTMLDivElement>(null), [pos, setPos] = useState<Pos>({ x: 0, y: 0, side: "below", tail: 0 });
  useLayoutEffect(() => {
    const b = box.current;
    if (!el || !b || !note) return;
    const place = () => {
      b.style.maxHeight = "";
      const r = el.getBoundingClientRect(), w = b.offsetWidth, h = b.offsetHeight, vw = document.documentElement.clientWidth, vh = window.innerHeight;
      const edge = Math.max(12, Math.min(el.closest(".kd-g")?.getBoundingClientRect().left ?? 12, vw - w - 12)), x = Math.max(edge, Math.min(vw - w - 12, r.left + r.width / 2 - w / 2)), tail = Math.max(16, Math.min(w - 16, r.left + r.width / 2 - x)), under = vh - r.bottom - 20, over = r.top - 76;
      if (h <= under) return setPos({ x, y: r.bottom + 12, side: "below", tail });
      if (h <= over) return setPos({ x, y: r.top - h - 12, side: "above", tail });
      const below = under >= over, high = Math.max(120, below ? under : over);   // a low screen: the larger side, and the note scrolls. Never beside: that would cover the other goals of the same bar
      setPos({ x, y: below ? r.bottom + 12 : r.top - high - 12, side: below ? "below" : "above", tail, high });
    };
    // the page moved: under the keyboard the note follows its block, under a mouse it goes away at once, so it never waits on top of another button
    const moved = () => (el.querySelector(":focus-visible") ? place() : onShut());
    place();
    window.addEventListener("scroll", moved, { passive: true }); window.addEventListener("resize", place);
    return () => { window.removeEventListener("scroll", moved); window.removeEventListener("resize", place); };
  }, [el, note?.key, note?.foot?.join(), onShut]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div ref={box} id={NOTE_ID} role="tooltip" className={`nt${el && note ? " is-on" : ""}${pos.side === "above" ? " is-up" : ""}`} style={{ left: pos.x, top: pos.y, maxHeight: pos.high, "--tail": `${pos.tail}px` } as CSSProperties} onPointerEnter={onStay} onPointerLeave={onLeave}>
      {note && <><b className="nt-h">{note.title}</b><Lines note={note} />{!!note.foot?.length && <div className="nt-f">{note.foot.map((f) => <p key={f}>{f}</p>)}</div>}</>}
    </div>
  );
}

/** The same note at the bottom of the screen, for a finger, with the press inside it. */
export function BottomSheet({ note, act, extra, onAct, onClose, children }: { note: Note; act?: string; /** what else the press changes */ extra?: string; onAct?: () => void; onClose: () => void; children?: ReactNode }) {
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => { const d = box.current; if (d && !d.open) d.showModal(); }, []);
  return (
    <dialog ref={box} className="bs" aria-labelledby="bs-h" onClose={onClose} onClick={(e) => { if (e.target === box.current) box.current?.close(); }}>
      <div className="bs-in">
        <button type="button" className="pb-x" aria-label="Close" onClick={() => box.current?.close()}>&times;</button>
        <h2 id="bs-h">{note.title}</h2>
        <Lines note={note} />
        {children}
        {extra && <p className="bs-x">{extra}</p>}
        {act && <button type="button" className="pp-btn is-ink bs-go" onClick={() => { onAct?.(); box.current?.close(); }}>{act}</button>}
      </div>
    </dialog>
  );
}
