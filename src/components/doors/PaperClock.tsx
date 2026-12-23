import c from "./PaperClock.module.css";

/** A paper clock with its first quarter cut out in red: fifteen minutes, split where the call changes subject. */
const at = (min: number, r: number) => { const a = (min * 6 - 90) * (Math.PI / 180); return `${(200 + r * Math.cos(a)).toFixed(1)} ${(200 + r * Math.sin(a)).toFixed(1)}`; };
const slice = (from: number, to: number, r = 172) => `M200 200L${at(from, r)}A${r} ${r} 0 0 1 ${at(to, r)}Z`;

export default function PaperClock({ parts = [0, 3, 9, 13, 15], small = false }: { parts?: number[]; small?: boolean }) {
  return (
    <svg viewBox="0 0 400 400" className={`${c.clock} ${small ? c.small : ""}`} aria-hidden="true" focusable="false">
      <path d="M200 11C307 9 391 96 390 201C389 307 305 391 199 390C94 389 9 305 10 199C11 94 95 13 200 11Z" className={c.face} />
      {Array.from({ length: 60 }, (_, m) => m % 5 === 0
        ? <path key={m} d={`M${at(m, 164)}L${at(m, 181)}`} className={c.hour} />
        : small ? null : <path key={m} d={`M${at(m, 174)}L${at(m, 181)}`} className={c.min} />)}
      {parts.slice(1).map((to, i) => <path key={to} d={slice(parts[i], to)} className={c.slice} style={{ "--i": i } as React.CSSProperties} />)}
      <path d={`M200 200L${at(52, 98)}`} className={c.short} />
      <g className={c.long}><path d="M200 214L200 44" /></g>
      <circle cx="200" cy="200" r="11" className={c.pin} />
    </svg>
  );
}
