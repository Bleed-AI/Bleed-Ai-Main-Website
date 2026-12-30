"use client";

// The red pen. Handwriting comes from the site's own marker alphabet (components/ink), the hand is the paper hand of the
// homepage. `runPen` writes, strikes or circles a list of things in order while the hand follows the tip.

import { useEffect, useState } from "react";
import { cleanName, drawn, layInk, tipAt, type Alphabet, type Ink } from "@/components/ink/ink";

let letters: Alphabet | null = null;
let loading: Promise<Alphabet> | null = null;
const load = () => (loading ??= import("@/components/ink/alphabet.json").then((m) => (letters = m.default as unknown as Alphabet)));
export function useLetters(): Alphabet | null {
  const [a, setA] = useState<Alphabet | null>(letters);
  useEffect(() => { if (!a) load().then(setA).catch(() => {}); }, [a]);
  return a;
}

const inks = new WeakMap<Element, Ink>();
const PAD = 40, TOP = -820, TALL = 1130;

/** Words in red marker. Reads as normal text, and stays plain red type until the letters are here (or for other alphabets). */
export function Written({ text, className = "", hidden = false }: { text: string; className?: string; /** starts unwritten, for runPen */ hidden?: boolean }) {
  const A = useLetters();
  const clean = cleanName(text);
  if (!A || !clean || clean.length < Math.min(26, text.trim().length) - 2) return <span className={`ib-hw is-type ${className}`}>{text}</span>;
  const ink = layInk(clean, A), w = ink.width + PAD * 2;
  return (
    <span className={`ib-hw ${className}`}>
      <span className="sr-only">{text}</span>
      <svg ref={(el) => { if (el) inks.set(el, ink); }} viewBox={`${-PAD} ${TOP} ${w} ${TALL}`} preserveAspectRatio="xMinYMax meet" style={{ aspectRatio: `${w} / ${TALL}` }} aria-hidden="true" focusable="false" data-ink="">
        {ink.strokes.map((s, i) => (
          <path key={i} data-s={i} d={s.d} fill="none" stroke="currentColor" strokeWidth={s.w} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 2" style={hidden ? { strokeDashoffset: 1, opacity: 0 } : undefined} />
        ))}
      </svg>
    </span>
  );
}
/** The paper hand. Its arm runs on out of the picture. */
export function Hand({ className = "" }: { className?: string }) {
  return (
    <span className={`ib-hand ${className}`} aria-hidden="true">
      <svg viewBox="0 0 560 578"><path d="M341 574L558 496L2690 2990L2275 2990Z" fill="#151515" /></svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/paper/hand.webp" alt="" width={560} height={578} />
    </span>
  );
}

export type PenStep = { el: SVGSVGElement | SVGPathElement | null | undefined; ms: number };
export const wait = (ms: number, stop: { off: boolean }) => new Promise<void>((yes) => setTimeout(() => { if (!stop.off) yes(); }, ms));

const show = (el: Element, f: number): { x: number; y: number; down: boolean; m: DOMMatrix | null } => {
  if (el instanceof SVGPathElement) {
    const L = el.getTotalLength(), p = el.getPointAtLength(L * f);
    if (el.dataset.strike !== undefined) (el.ownerSVGElement as SVGElement).style.clipPath = `inset(-20% ${100 - f * 100}% -20% 0)`;
    else { el.style.opacity = f > 0.002 ? "1" : "0"; el.style.strokeDashoffset = String(1 - f); }
    return { x: p.x, y: p.y, down: true, m: el.getScreenCTM() };
  }
  const ink = inks.get(el);
  if (!ink) return { x: 0, y: 0, down: false, m: null };
  const t = f * ink.total;
  el.querySelectorAll<SVGPathElement>("[data-s]").forEach((p) => {
    const v = f >= 1 ? 1 : drawn(ink.strokes[+p.dataset.s!], t);
    p.style.opacity = v > 0.002 ? "1" : "0";
    p.style.strokeDashoffset = String(1 - v);
  });
  return { ...tipAt(ink, t), m: (el as SVGSVGElement).getScreenCTM() };
};
/** Everything drawn at once. */
export const finish = (steps: PenStep[]) => steps.forEach((s) => s.el && show(s.el, 1));
export const blank = (steps: PenStep[]) => steps.forEach((s) => s.el && show(s.el, 0));

/** Put the pen tip on a point of the screen. `box` is what the hand is positioned in, and is never rotated. */
function place(hand: HTMLElement | null, box: HTMLElement, x: number, y: number, up: boolean) {
  if (!hand) return;
  const b = box.getBoundingClientRect(), k = hand.offsetWidth / 560;
  hand.style.opacity = "1";
  hand.style.transform = `translate(${(x - b.left - 13 * k).toFixed(1)}px, ${(y - b.top - 13 * k - (up ? 7 : 0)).toFixed(1)}px) rotate(${up ? 2 : 0}deg)`;
}
const point = (r: ReturnType<typeof show>) => (r.m ? { x: r.m.a * r.x + r.m.c * r.y + r.m.e, y: r.m.b * r.x + r.m.d * r.y + r.m.f } : null);

/** On a small screen the hand would lie on the words, so it goes home when it has finished. */
export function leave(hand: HTMLElement | null) {
  if (!hand || window.innerWidth >= 960) return;
  hand.style.transition = "transform .7s cubic-bezier(.5,0,.8,.4), opacity .1s .6s";
  hand.style.transform += " translate(340px, 420px)";
  hand.style.opacity = "0";
}

/** Leave the hand resting where the last step ends. */
export function rest(hand: HTMLElement | null, box: HTMLElement, el: PenStep["el"]) {
  if (!el) return;
  if (window.innerWidth < 960) { show(el, 1); return; }
  const p = point(show(el, 1));
  if (p) place(hand, box, p.x, p.y, true);
}

export async function runPen(box: HTMLElement, hand: HTMLElement | null, steps: PenStep[], stop: { off: boolean }, from?: { x: number; y: number }) {
  let last = from ?? null;
  for (const s of steps) {
    if (!s.el || stop.off) continue;
    const el = s.el;
    await new Promise<void>((done) => {
      const move = last ? 190 : 0;
      let t0 = 0;
      const tick = (now: number) => {
        if (stop.off) return;
        t0 ||= now;
        const t = now - t0;
        if (t < move && last) {
          const p = point(show(el, 0)), f = t / move, e = f * f * (3 - 2 * f);
          if (p) place(hand, box, last.x + (p.x - last.x) * e, last.y + (p.y - last.y) * e, true);
          requestAnimationFrame(tick);
          return;
        }
        const f = Math.min(1, (t - move) / s.ms), r = show(el, f), p = point(r);
        if (p) place(hand, box, p.x, p.y, !r.down);
        if (f < 1) requestAnimationFrame(tick);
        else { last = p; done(); }
      };
      requestAnimationFrame(tick);
    });
  }
}
