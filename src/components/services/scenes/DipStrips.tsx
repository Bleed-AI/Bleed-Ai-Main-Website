import type { CSSProperties } from "react";
import { Stamp } from "@/components/paper";
import c from "./DipStrips.module.css";

/** Test strips dipped in red ink: the higher it climbs, the more buyers there are in that crowd. */
const FULL = 25; // percent at the top of a strip
const CROWDS = [
  { who: "A well-known SaaS investor", comment: 21.1, like: 17, kept: true },
  { who: "A well-known founder", comment: 7.4, like: 12, kept: false },
  { who: "Another well-known founder", comment: 5.4, like: 4, kept: false },
];

export default function DipStrips() {
  return (
    <figure className={`${c.fig} rv`}>
      <ul className={c.crowds}>
        {CROWDS.map((w, i) => (
          <li key={w.who} data-kept={w.kept}>
            <div className={c.pair}>
              {([["of commenters", w.comment], ["of likes", w.like]] as const).map(([t, v], k) => (
                <div key={t} className={c.strip} style={{ "--h": `${(v / FULL) * 100}%`, "--r": `${[[-1.4, 1], [0.8, -1.2], [-0.9, 1.5]][i][k]}deg`, "--d": `${i * 180 + k * 90 + 200}ms` } as CSSProperties}>
                  <span className={c.ink} aria-hidden="true"><i /></span>
                  <p><b>{v}%</b>{t}</p>
                </div>
              ))}
            </div>
            <h3>{w.who}</h3>
            <div className={c.end}>{w.kept ? <Stamp>Kept</Stamp> : <span>Dropped</span>}</div>
          </li>
        ))}
      </ul>
      <figcaption className="sv-src">Share of the people under each one&apos;s posts who fit our buyer. The top of a strip is 25%. Our own check, August 2026.</figcaption>
    </figure>
  );
}
