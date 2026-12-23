import type { CSSProperties } from "react";
import c from "./PaperCrowd.module.css";

/** Rows of paper people holding hands, cut from one folded sheet. One figure per person, and exactly `red` of them are red. */
const W = 24, H = 41;
const BODY = "M0 14.8C3.8 14.4 6.9 13 9.3 12.2H14.7C17.1 13 20.2 14.4 24 14.8V18.2C20.8 18.1 18.2 17.4 16.4 16.5L17.8 37.6H13L12.4 27.4H11.6L11 37.6H6.2L7.6 16.5C5.8 17.4 3.2 18.1 0 18.2Z";

/** Which places are red: a fixed shuffle, so the picture is the same on every visit. */
function pick(total: number, red: number, seed: number): number[] {
  const a = Array.from({ length: total }, (_, i) => i);
  let s = seed * 48271 + 11;
  for (let i = total - 1; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a.slice(0, red);
}

export function PaperCrowd({ id, total, red, cols, seed = 1, label, className = "" }: { id: string; total: number; red: number; cols: number; seed?: number; label: string; className?: string }) {
  const rows = Math.ceil(total / cols);
  return (
    <svg className={`${c.crowd} ${className}`} viewBox={`0 0 ${cols * W} ${rows * H - 2}`} role="img" aria-label={label}>
      <defs>
        <g id={`${id}-p`}><circle cx="12" cy="6.4" r="4.7" /><path d={BODY} /></g>
        <pattern id={`${id}-row`} width={W} height={H} patternUnits="userSpaceOnUse"><use href={`#${id}-p`} /></pattern>
      </defs>
      {Array.from({ length: rows }, (_, r) => (
        <rect key={r} className={c.row} y={r * H} width={Math.min(cols, total - r * cols) * W} height={H} fill={`url(#${id}-row)`} style={{ "--d": `${r * 45}ms` } as CSSProperties} />
      ))}
      <g className={c.red}>
        {pick(total, red, seed).map((i, k) => <use key={i} href={`#${id}-p`} x={(i % cols) * W} y={Math.floor(i / cols) * H} style={{ "--t": `${(k % 24) * 28}ms` } as CSSProperties} />)}
      </g>
    </svg>
  );
}

const SENT = 495, YES = 103;
/** The whole campaign: 45 across on a desk, 33 across on a phone. Both show every one of the 495. */
export default function Invites() {
  const label = `${SENT} paper figures, one for each invite. ${YES} are red: those people said yes.`;
  return (
    <figure className={`${c.fig} rv`}>
      <PaperCrowd id="inv-d" total={SENT} red={YES} cols={45} seed={7} label={label} className={c.desk} />
      <PaperCrowd id="inv-m" total={SENT} red={YES} cols={33} seed={7} label={label} className={c.phone} />
      <figcaption className={c.cap}>
        <p><b>{SENT}</b> invites sent from our founder&apos;s own profile</p>
        <p className={c.yes}><b>{YES}</b> said yes. That is {((YES / SENT) * 100).toFixed(1)}%</p>
      </figcaption>
      <p className="sv-src">Sent between 11 September and 6 October 2026. Where the red ones stand is random, how many there are is exact.</p>
    </figure>
  );
}
