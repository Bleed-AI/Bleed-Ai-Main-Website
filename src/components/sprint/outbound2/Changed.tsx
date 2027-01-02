"use client";
import { useEffect, useRef } from "react";
import { useSeen } from "../outbound/useSeen";
/** How we decide: three things we saw and what we changed. Sources: data.ts (RESULTS, PILE), the blog study of 3,842 replies, and the closed campaign of mid 2026. */
function Field({ n, hit = 0 }: { n: number; hit?: number }) { // one mark is one person
  const cv = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => { const c = cv.current; if (!c) return; const draw = () => { const w = c.clientWidth, h = c.clientHeight, d = devicePixelRatio || 1; if (!w) return; c.width = w * d; c.height = h * d; const g = c.getContext("2d")!; g.scale(d, d); const s = Math.sqrt((w * h) / n) * 0.97, cols = Math.floor(w / s), step = hit ? Math.floor(n / hit) : 0; for (let i = 0; i < n; i++) { const on = hit && i % step === Math.floor(step / 2); g.fillStyle = on ? "#C4161C" : "#C9C9CD"; const z = s * (on ? 0.8 : 0.56); g.fillRect((i % cols) * s, Math.floor(i / cols) * s, z, z); } }; draw(); const ro = new ResizeObserver(draw); ro.observe(c); return () => ro.disconnect(); }, [n, hit]);
  return <canvas ref={cv} aria-hidden="true" />;
}
const ROWS = [
  { pic: <Field n={1457} />, saw: "We wrote to 1,457 people at software companies that had just raised money. Not one was interested.", did: "We dropped the idea.", why: "Our guess is everybody else wrote to them the same week. Now the reason has to be one the others don’t have." },
  { pic: <Field n={773} hit={686} />, saw: "773 replies said the person had left. 686 of them named another address.", did: "That’s who we write to next.", why: "It sits in an automatic reply, so it’s easy to miss. It’s a name from inside the company." },
  { pic: <Field n={1144} hit={53} />, saw: "An offer to try something free got one in 22 people interested. Our usual is one in 200.", did: "We start with an easy yes.", why: "First something small they’d want anyway. The call comes after they’ve seen it." },
];
export default function Changed() {
  const { ref, seen } = useSeen<HTMLDivElement>(0.2);
  return (
    <div ref={ref} className={`ow-chg ${seen ? "on" : ""}`}>
      <div className="ow-chghead" aria-hidden="true"><span>What we saw</span><span>What we changed</span></div>
      {ROWS.map((r, i) => <article key={r.did} style={{ "--i": i } as React.CSSProperties}><div className="ow-pic">{r.pic}</div><p className="ow-saw">{r.saw}</p><div><h3>{r.did}</h3><p>{r.why}</p></div></article>)}
    </div>
  );
}
