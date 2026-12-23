"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import c from "./CardTray.module.css";

/**
 * A tray of index cards. Tap a tab, drag sideways, press the buttons or use the arrow keys to flip through it.
 * --i is the card in front and may be a fraction while dragging; the stylesheet works out where every card stands.
 * Without scripts the cards are simply laid out one after another.
 */
const CARDS: { tab: string; what: string; size: string; who: string; job: string; posted: string }[] = [
  { tab: "Freight", what: "Freight planning software", size: "50 to 100 people", who: "CEO and Founder", job: "Sales Development Representative", posted: "26 June" },
  { tab: "Space", what: "Space and satellite optics maker", size: "50 to 100 people", who: "VP of Business Development", job: "Director of Sales", posted: "22 June" },
  { tab: "Legal", what: "Real estate legal AI software", size: "100 to 300 people", who: "Chief Operating Officer", job: "Sales Development Manager", posted: "28 June" },
  { tab: "Security", what: "Security testing firm", size: "Under 50 people", who: "CEO and Founder", job: "Business Development Representative", posted: "26 June" },
  { tab: "Water", what: "Water utility software", size: "50 to 100 people", who: "Chief Revenue Officer", job: "Strategic Account Executive", posted: "26 June" },
  { tab: "Factories", what: "Factory audit software", size: "50 to 100 people", who: "CEO", job: "Account Executive", posted: "25 June" },
  { tab: "Elevators", what: "Elevator service group", size: "50 to 100 people", who: "VP of Business Development", job: "Business Development Representative", posted: "24 June" },
  { tab: "Aircraft", what: "Aircraft parts marketplace", size: "100 to 300 people", who: "Founder and CEO", job: "Sales Development Representative", posted: "26 June" },
];
const LAST = CARDS.length - 1;

export default function CardTray() {
  const [i, setI] = useState(0);
  const [fresh, setFresh] = useState(true);
  const tray = useRef<HTMLDivElement | null>(null);
  const drag = useRef<{ x: number; from: number; pos: number; moved: boolean } | null>(null);

  const show = (n: number) => {
    const to = Math.max(0, Math.min(LAST, n));
    tray.current?.style.setProperty("--i", String(to)); // a drag may have left a fraction here
    setFresh(false); setI(to);
  };
  const next = () => show(i === LAST ? 0 : i + 1);
  const keys = (e: KeyboardEvent) => {
    const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: LAST }[e.key];
    if (to === undefined) return;
    e.preventDefault(); show(to);
  };
  const down = (e: PointerEvent) => { if (e.button === 0) drag.current = { x: e.clientX, from: i, pos: i, moved: false }; };
  const move = (e: PointerEvent) => {
    const d = drag.current, el = tray.current; if (!d || !el) return;
    const dx = e.clientX - d.x;
    if (!d.moved) { if (Math.abs(dx) < 7) return; d.moved = true; el.setPointerCapture(e.pointerId); el.dataset.drag = "1"; setFresh(false); }
    d.pos = Math.max(0, Math.min(LAST, d.from - dx / 80));
    el.style.setProperty("--i", d.pos.toFixed(3));
  };
  const up = (e: PointerEvent) => {
    const d = drag.current; drag.current = null; if (!d) return;
    delete tray.current?.dataset.drag;
    if (d.moved) { show(Math.round(d.pos + Math.sign(d.pos - d.from) * 0.3)); return; }
    const k = (e.target as HTMLElement).closest<HTMLElement>("[data-k]")?.dataset.k;
    if (k === undefined || Number(k) === i) next(); else show(Number(k));
  };
  const cancel = () => { if (drag.current?.moved) { delete tray.current?.dataset.drag; show(Math.round(drag.current.pos)); } drag.current = null; };

  return (
    <figure className={`${c.stage} rv`}>
      <div ref={tray} className={c.tray} data-fresh={fresh || undefined} style={{ "--i": i } as CSSProperties} tabIndex={0} role="group" aria-label="Eight cards from the list. Use the arrow keys to flip through them."
        onKeyDown={keys} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={cancel}>
        <span className={c.walls} aria-hidden="true" />
        <ol className={c.cards}>
          {CARDS.map((x, k) => (
            <li key={x.tab} data-k={k} data-front={k === i} className={c.card} style={{ "--k": k, "--at": k % 3 } as CSSProperties}>
              <span className={c.tab} aria-hidden="true">{x.tab}</span>
              <div className={c.face}>
                <h3>{x.what}</h3>
                <dl>
                  <div><dt>Size</dt><dd>{x.size}</dd></div>
                  <div><dt>Hiring a</dt><dd>{x.job}</dd></div>
                  <div><dt>Posted</dt><dd>{x.posted}</dd></div>
                  <div><dt>Write to</dt><dd><b>{x.who}</b></dd></div>
                </dl>
              </div>
            </li>
          ))}
        </ol>
        <div className={c.front}><p><b>646 people</b><span>Companies hiring in sales or marketing, June 2026</span></p></div>
      </div>
      <figcaption className={c.nav}>
        <button type="button" onClick={() => show(i === 0 ? LAST : i - 1)} aria-label="Card before"><Arrow back /></button>
        <span aria-live="polite">Real card {i + 1} of {CARDS.length}<span className="sr-only">: {CARDS[i].what}</span></span>
        <button type="button" onClick={next} aria-label="Next card"><Arrow /></button>
      </figcaption>
    </figure>
  );
}

const Arrow = ({ back }: { back?: boolean }) => (
  <svg viewBox="0 0 24 14" aria-hidden="true" style={back ? { scale: "-1 1" } : undefined}><path d="M1.5 7.4C7 6.6 14 7.3 22 7M16.6 1.6C18.2 3.8 20 5.6 22.3 7 20 8.4 18.4 10.2 16.9 12.4" /></svg>
);
