import type { CSSProperties, ReactNode } from "react";
import c from "./PaperDoors.module.css";

export type Pass = { day: number; title: string; send: string; counts: string; behind: "note" | "gift" | "pair" | "card" };

const lines = (x: number, y: number, n: number, w: number) => Array.from({ length: n }, (_, i) => <path key={i} className={c.txt} d={`M${x} ${y + i * 11}H${x + (i === n - 1 ? w * 0.6 : w)}`} />);
const BEHIND: Record<Pass["behind"], ReactNode> = {
  note: <g transform="rotate(-4 80 150)"><path className={c.sheet} d="M28 108C62 106 98 108 134 106L133 180C108 182 86 180 62 182L44 200 45 182 27 182Z" /><circle className={c.red} cx="50" cy="130" r="10" />{lines(68, 126, 2, 48)}{lines(42, 154, 2, 76)}</g>,
  gift: <><path className={c.sheet} d="M34 84 124 81 127 206 36 209Z" /><path className={c.red} d="M46 96 112 94 112 124 47 126Z" />{lines(48, 142, 5, 64)}</>,
  pair: <><g transform="rotate(-6 60 150)"><path className={c.sheet} d="M20 92 98 90 99 192 21 194Z" /><circle className={c.dark} cx="59" cy="118" r="12" /><path className={c.dark} d="M38 150C40 134 78 134 80 150Z" />{lines(36, 166, 2, 46)}</g><g transform="rotate(5 110 170)"><path className={c.sheet} d="M66 112 143 110 144 210 67 212Z" /><circle className={c.red} cx="105" cy="138" r="12" /><path className={c.red} d="M84 170C86 154 124 154 126 170Z" />{lines(82, 186, 2, 46)}</g></>,
  card: <><g transform="rotate(6 84 180)"><path className={c.dark} d="M24 134 142 132 143 212 25 214Z" /><path className={c.txt} d="M27 137 84 178 139 135" /></g><g transform="rotate(-6 78 124)"><path className={c.sheet} d="M16 82 142 79 143 164 17 167Z" /><path className={c.red} d="M112 89 134 88.500 134 114 112 114.500Z" />{lines(28, 100, 5, 42)}<path className={c.txt} d="M82 92V155M92 130H132M92 143H122" /></g></>,
};

/** Four paper doors under a strip of thirty days. Each door is tied to its real day on the strip and swings open when it comes into view. */
export default function PaperDoors({ items, days = 30 }: { items: Pass[]; days?: number }) {
  const mid = (i: number) => ((i + 0.5) / items.length) * 1000;
  return (
    <div className={`${c.wrap} rv`}>
      <div className={c.cal} aria-hidden="true">
        <div className={c.strip}>
          {Array.from({ length: days }, (_, d) => <i key={d} className={items.some((p) => p.day === d) ? c.hit : ""}>{items.some((p) => p.day === d) ? d : d === days - 1 ? days : ""}</i>)}
        </div>
        <svg className={c.ties} viewBox="0 0 1000 100" preserveAspectRatio="none">
          {items.map((p, i) => { const x = ((p.day + 0.5) / days) * 1000, y = mid(i); return <path key={p.day} d={`M${x} 0C${x} 62 ${y} 38 ${y} 100`} />; })}
        </svg>
      </div>
      <ol className={c.doors}>
        {items.map((p, i) => (
          <li key={p.day} style={{ "--d": `${200 + i * 220}ms` } as CSSProperties}>
            <div className={c.door} aria-hidden="true">
              <div className={c.way}><svg viewBox="0 0 160 240">{BEHIND[p.behind]}</svg></div>
              <div className={c.leaf}><b>{i + 1}</b><i /></div>
            </div>
            <div className={c.words}>
              <p className={c.day}>Day {p.day}</p>
              <h3>{p.title}</h3>
              <p>{p.send}</p>
              <p className={c.counts}><span>It worked if</span> {p.counts}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
