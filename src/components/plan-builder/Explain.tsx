"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

/** What a goal or a tile says about itself. */
export type Note = { key: string; title: string; lines: [string, string][]; foot?: string };
export type Pointed = { note: Note; el: HTMLElement };
export const NOTE_ID = "pb-note";

function Lines({ note }: { note: Note }) {
  return <dl>{note.lines.map(([k, v]) => <div key={k}>{note.lines.length > 1 && <dt>{k}</dt>}<dd>{v}</dd></div>)}</dl>;
}

/** The note beside a block: mouse and keyboard. It sits under the row it belongs to, never over its buttons, and stays inside the screen. */
export function Bubble({ at, onStay, onLeave }: { at: Pointed | null; onStay: () => void; onLeave: () => void }) {
  const box = useRef<HTMLDivElement>(null), [pos, setPos] = useState({ x: 0, y: 0, side: "below", tail: 0 });
  useLayoutEffect(() => {
    const el = box.current;
    if (!at || !el) return;
    const place = () => {
      const r = at.el.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight, vw = document.documentElement.clientWidth, vh = window.innerHeight;
      const x = Math.max(12, Math.min(vw - w - 12, r.left + r.width / 2 - w / 2)), tail = Math.max(16, Math.min(w - 16, r.left + r.width / 2 - x));
      if (r.bottom + h + 20 <= vh) return setPos({ x, y: r.bottom + 12, side: "below", tail });
      if (r.top - h - 12 >= 64) return setPos({ x, y: r.top - h - 12, side: "above", tail });
      // a low screen: beside the block, so the block itself is never covered
      const right = r.right + 12 + w <= vw - 8;
      setPos({ x: right ? r.right + 12 : Math.max(8, r.left - w - 12), y: Math.max(64, Math.min(vh - h - 8, r.top - 20)), side: "beside", tail });
    };
    place();
    window.addEventListener("scroll", place, { passive: true }); window.addEventListener("resize", place);
    return () => { window.removeEventListener("scroll", place); window.removeEventListener("resize", place); };
  }, [at]);
  return (
    <div ref={box} id={NOTE_ID} role="tooltip" className={`nt${at ? " is-on" : ""}${pos.side === "above" ? " is-up" : pos.side === "beside" ? " is-side" : ""}`} style={{ left: pos.x, top: pos.y, "--tail": `${pos.tail}px` } as React.CSSProperties} onPointerEnter={onStay} onPointerLeave={onLeave}>
      {at && <><b className="nt-h">{at.note.title}</b><Lines note={at.note} />{at.note.foot && <p className="nt-f">{at.note.foot}</p>}</>}
    </div>
  );
}

/** The same note at the bottom of the screen, for a finger, with the press inside it. */
export function BottomSheet({ note, act, onAct, onClose, children }: { note: Note; act?: string; onAct?: () => void; onClose: () => void; children?: ReactNode }) {
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => { const d = box.current; if (d && !d.open) d.showModal(); }, []);
  return (
    <dialog ref={box} className="bs" aria-labelledby="bs-h" onClose={onClose} onClick={(e) => { if (e.target === box.current) box.current?.close(); }}>
      <div className="bs-in">
        <button type="button" className="pb-x" aria-label="Close" onClick={() => box.current?.close()}>&times;</button>
        <h2 id="bs-h">{note.title}</h2>
        <Lines note={note} />
        {children}
        {act && <button type="button" className="pp-btn is-ink bs-go" onClick={() => { onAct?.(); box.current?.close(); }}>{act}</button>}
      </div>
    </dialog>
  );
}
