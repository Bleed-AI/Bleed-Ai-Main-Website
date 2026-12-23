import type { CSSProperties } from "react";
import c from "./CardStack.module.css";

/** Three card backs on top of each other, each with its own first line. */
const LINES: { src: string; text: string }[] = [
  { src: "opening-2", text: "You told me to ping you back in 6 months after the [product] breakdown" },
  { src: "opening-3", text: "You asked for the program details and cost/duration, and I sent them over, but it landed in spam." },
  { src: "opening-1", text: "You asked for the [product] strategy doc, I sent it, and then it went quiet." },
];
export function CardStack() {
  return (
    <ul className={c.stack}>
      {LINES.map((l, i) => (
        <li key={l.src} className="rv" style={{ "--d": `${i * 110}ms`, "--x": `${[0, 9, 3][i]}%`, "--rot": `${[-1.6, 1.1, -0.6][i]}deg` } as CSSProperties}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/images/services/direct-mail/${l.src}.svg`} alt={l.text} width={332} height={94} loading="lazy" decoding="async" />
        </li>
      ))}
    </ul>
  );
}

/** One small card for every card in the mail. */
export function MailBag({ groups }: { groups: { n: number; where: string }[] }) {
  let k = 0;
  return (
    <div className={`${c.bag} rv`}>
      {groups.map((g) => (
        <div key={g.where}>
          <div className={c.minis} aria-hidden="true">
            {Array.from({ length: g.n }, () => { k++; return <i key={k} style={{ "--r": `${((k * 53) % 13) - 6}deg`, "--y": `${((k * 29) % 9) - 4}px`, "--w": `${k * 35}ms` } as CSSProperties}><b /></i>; })}
          </div>
          <p><b>{g.n}</b> {g.where}</p>
        </div>
      ))}
    </div>
  );
}
