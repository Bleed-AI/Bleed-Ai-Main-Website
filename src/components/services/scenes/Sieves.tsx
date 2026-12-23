"use client";

import { useMemo, useState, type CSSProperties } from "react";
import c from "./Sieves.module.css";

/**
 * A tower of four sieves with one scrap of paper for every person. The scraps keep their size and their colour all the way
 * down, so the piles can be compared by eye: beige never leaves the first sieve, black gets stuck on the way, red arrives.
 */
type Tray = { total: number; n: string; text: string; red: number; ink: number; w: number };
const TRAYS: Tray[] = [
  { total: 2000, n: "about 2,000", text: "liked or commented on 27 posts", red: 123, ink: 300, w: 250 },
  { total: 423, n: "423", text: "fit our buyer", red: 123, ink: 300, w: 122 },
  { total: 165, n: "165", text: "are the right size, in a country we sell to", red: 123, ink: 42, w: 78 },
  { total: 123, n: "123", text: "have a work email we could check", red: 123, ink: 0, w: 68 },
];
const STEP = 5.8, CHUNKS = 6, LEAN = ["l4.4 .1", "l4.3 .9", "l4.3-.8", "l4.1 1.6", "l4-1.7"];

/** A pile of exactly `total` scraps: fill the cells under a slope, lowest first, then hand out the colours. */
function pile({ total, red, ink, w }: Tray) {
  let s = total * 31 + 7;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const cells: { x: number; y: number; k: number }[] = [];
  for (let row = 0; row < 60; row++) for (let x = 250 - w + 3; x < 250 + w - 5; x += STEP) {
    const slope = Math.max(0.02, 1 - Math.abs(x + 2 - 250) / w);
    cells.push({ x: x + r() * 1.6 + (row % 2) * 2, y: row * STEP + r() * 1.4, k: (row + r() * 1.5) / Math.sqrt(slope) });
  }
  const kept = cells.sort((a, b) => a.k - b.k).slice(0, total), top = Math.max(...kept.map((p) => p.y)) + 8;
  const order = kept.map((_, i) => [i, r()] as const).sort((a, b) => a[1] - b[1]).map(([i]) => i);
  const tone = new Map(order.map((i, k) => [i, k < red ? "red" : k < red + ink ? "ink" : (["b1", "b2", "b3"] as const)[k % 3]]));
  const paths: Record<string, string>[] = Array.from({ length: CHUNKS }, () => ({}));
  kept.forEach((p, i) => {
    const t = tone.get(i)!, g = paths[(i * 7) % CHUNKS];
    g[t] = `${g[t] ?? ""}M${p.x.toFixed(1)} ${(top - p.y - 3).toFixed(1)}${LEAN[(i * 13) % 5]}`;
  });
  return { height: Math.ceil(top), paths };
}

export default function Sieves() {
  const piles = useMemo(() => TRAYS.map(pile), []);
  const [run, setRun] = useState(0);
  return (
    <figure className={`${c.fig} rv`}>
      <ol className={c.tower} onClick={() => setRun((n) => n + 1)}>
        {TRAYS.map((t, i) => (
          <li key={t.n} className={c.tray} style={{ "--i": i } as CSSProperties}>
            <svg key={run} className={c.pile} viewBox={`0 0 500 ${piles[i].height}`} aria-hidden="true" focusable="false">
              {piles[i].paths.map((g, k) => <g key={k} style={{ "--k": k } as CSSProperties}>{Object.entries(g).map(([tone, d]) => <path key={tone} className={c[tone]} d={d} />)}</g>)}
            </svg>
            <p className={c.rim}><b>{t.n}</b> <span>{t.text}</span></p>
          </li>
        ))}
      </ol>
      <figcaption>
        <button type="button" data-shake className="pp-btn is-plain is-small" onClick={() => setRun((n) => n + 1)}>Shake it again</button>
        <span>Our own run on one popular investor's posts, August 2026. One scrap is one person, and the 123 we could write to are red in every pile.</span>
      </figcaption>
    </figure>
  );
}
