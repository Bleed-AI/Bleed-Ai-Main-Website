"use client";
import { useMemo, useState } from "react";
import { rng } from "./useSeen";

/** One market, drawn once. The three choices change who in it gets written to. */
const COLS = 26, ROWS = 13;
const AIMS = [
  { id: "wide", name: "Everyone who fits", when: "You can describe your buyer and there are thousands of them.", month: "Up to 15,000 emails, to about 7,500 people." },
  { id: "named", name: "Accounts you name", when: "You already know which companies you want.", month: "Fewer companies, several people at each one, on email and LinkedIn." },
  { id: "old", name: "Your old leads", when: "They asked once and went quiet.", month: "We clean the list, see who has moved on, and pick the conversation back up." },
] as const;

export default function Aim() {
  const [a, setA] = useState<(typeof AIMS)[number]["id"]>("named");
  const marks = useMemo(() => { const r = rng(23); return Array.from({ length: COLS * ROWS }, (_, i) => {
    const c = i % COLS, y = Math.floor(i / COLS); const inner = c > 0 && c < COLS - 1 && y > 0 && y < ROWS - 1;
    return { x: c * 20 + 10 + (r() - 0.5) * 5, y: y * 20 + 10 + (r() - 0.5) * 5, rot: Math.round((r() - 0.5) * 24), named: inner && c % 4 === 2 && y % 3 === 1 && r() > 0.18, old: c + y * 0.9 > 25 + r() * 3, d: Math.round((c + y) * 9) };
  }); }, []);
  const x = AIMS.find((v) => v.id === a)!;
  return (
    <div className="ox-aim">
      <div className="ox-aimpick" role="group" aria-label="Who we write to">
        {AIMS.map((v) => <button key={v.id} type="button" aria-pressed={a === v.id} onClick={() => setA(v.id)}><b>{v.name}</b><span>{v.when}</span></button>)}
      </div>
      <div>
        <svg className={`ox-market is-${a}`} viewBox={`0 0 ${COLS * 20} ${ROWS * 20}`} role="img" aria-label={`Your market as ${COLS * ROWS} marks. ${x.name}: ${x.month}`}>
          {marks.map((m, i) => <g key={i} transform={`translate(${m.x.toFixed(1)} ${m.y.toFixed(1)}) rotate(${m.rot})`}><rect className={`${m.named ? "n" : ""} ${m.old ? "o" : ""}`} x={-4.5} y={-4.5} width={9} height={9} style={{ transitionDelay: `${m.d}ms` }} /></g>)}
        </svg>
        <p className="ox-aimline" role="status">{x.month}</p>
      </div>
    </div>
  );
}
