"use client";
import { useMemo, useState } from "react";
import { rng } from "./useSeen";

/** One market, drawn once. The three choices change who in it gets written to. */
const COLS = 15, ROWS = 8, S = 34; const NAMED = new Set([19, 26, 38, 49, 57, 71, 83, 92, 100]);
const AIMS = [
  { id: "wide", name: "Everyone who fits", when: "You can describe your buyer and there are thousands of them.", month: "Up to 15,000 emails, to about 7,500 people." },
  { id: "named", name: "Accounts you name", when: "You already know which companies you want.", month: "Fewer companies, several people at each one, on email and LinkedIn." },
  { id: "old", name: "Your old leads", when: "They asked once and went quiet.", month: "We clean the list, see who has moved on, and pick the conversation back up." },
] as const;

export default function Aim() {
  const [a, setA] = useState<(typeof AIMS)[number]["id"]>("named");
  const marks = useMemo(() => { const r = rng(23); return Array.from({ length: COLS * ROWS }, (_, i) => {
    const c = i % COLS, y = Math.floor(i / COLS);
    return { x: c * S + S / 2 + (r() - 0.5) * 6, y: y * S + S / 2 + (r() - 0.5) * 6, rot: Math.round((r() - 0.5) * 14), named: NAMED.has(i), old: r() < 0.24, d: Math.round((c + y) * 14) };
  }); }, []);
  const x = AIMS.find((v) => v.id === a)!;
  return (
    <div className="ox-aim">
      <div className="ox-aimpick" role="group" aria-label="Who we write to">
        {AIMS.map((v) => <button key={v.id} type="button" aria-pressed={a === v.id} onClick={() => setA(v.id)}><b>{v.name}</b><span>{v.when}</span></button>)}
      </div>
      <div>
        <svg className={`ox-market is-${a}`} viewBox={`0 0 ${COLS * S} ${ROWS * S}`} role="img" aria-label={`Your market as ${COLS * ROWS} companies. ${x.name}: ${x.month}`}>
          {marks.map((m, i) => <g key={i} transform={`translate(${m.x.toFixed(1)} ${m.y.toFixed(1)}) rotate(${m.rot})`}><g className={`c ${m.named ? "n" : ""} ${m.old ? "o" : ""}`} style={{ transitionDelay: `${m.d}ms` }}><path d="M-10-10H9.6L10 10H-9.7Z" /><circle className="p0" r={3.2} /><circle className="p1" cx={-4.6} cy={-4.4} r={2.5} /><circle className="p2" cx={4.6} cy={-3.9} r={2.5} /><circle className="p3" cx={-3.9} cy={4.6} r={2.5} /><circle className="p4" cx={4.4} cy={4.4} r={2.5} /></g></g>)}
        </svg>
        <p className="ox-aimline" role="status">{x.month}</p>
      </div>
    </div>
  );
}
