// The empty slip on the board: a red marker writes "you?" on it and it is never lit.
// Server component, so the letter file never reaches the browser. The hand follows the real strokes (tipAt).
import alphabet from "@/components/ink/alphabet.json";
import { layInk, tipAt, type Alphabet } from "@/components/ink/ink";
import type { CSSProperties } from "react";

const ink = layInk("you", alphabet as unknown as Alphabet);
const X = ink.width + 50, VB = { x: -50, y: Math.min(ink.top, -760), w: ink.width + 470 };
const H = ink.top + ink.height - VB.y;
const HOOK: [number, number][] = [[X, -500], [X + 30, -610], [X + 130, -660], [X + 235, -600], [X + 235, -490], [X + 150, -390], [X + 118, -300], [X + 116, -210]];
const hook = `M${HOOK[0]} C${X + 10} -690 ${X + 270} -720 ${X + 245} -510 C${X + 230} -400 ${X + 108} -370 ${X + 116} -205`;
const DUR = 1700, share = 0.78; // the word takes 78% of the time, the question mark the rest

/** Where the tip is at k from 0 to 1, in percent of the slip. */
const at = (k: number) => {
  let x: number, y: number;
  if (k < share) { const t = tipAt(ink, (k / share) * ink.total); x = t.x; y = t.y; }
  else { const j = Math.min(HOOK.length - 1, Math.floor(((k - share) / (1 - share)) * HOOK.length)); [x, y] = HOOK[j]; }
  return `left:${(((x - VB.x) / VB.w) * 100).toFixed(1)}%;top:${(((y - VB.y) / H) * 100).toFixed(1)}%`;
};
const frames = Array.from({ length: 27 }, (_, i) => `${((i / 26) * 84).toFixed(1)}%{${at(i / 26)}}`).join("");
const REST = "left:104%;top:74%";

export default function You({ id, hand = false }: { id: string; hand?: boolean }) {
  return (
    <span className="av-you" data-hand={hand || undefined} aria-hidden="true">
      {hand && <style>{`@keyframes av-hand{${frames}100%{${REST}}}`}</style>}
      <svg viewBox={`${VB.x} ${VB.y} ${VB.w} ${H}`} focusable="false">
        <mask id={id} maskUnits="userSpaceOnUse" x={VB.x} y={VB.y} width={VB.w} height={H}>
          {ink.strokes.map((s, i) => (
            <path key={i} d={s.d} fill="none" stroke="#fff" strokeWidth={s.w * 1.75} strokeLinecap="round" strokeLinejoin="round" pathLength={1}
              style={{ "--at": `${Math.round((s.at / ink.total) * DUR * share * 0.84)}ms`, "--len": `${Math.max(60, Math.round((s.len / ink.total) * DUR * share * 0.84))}ms` } as CSSProperties} />
          ))}
        </mask>
        <g mask={`url(#${id})`} fill="#C4161C">
          {ink.outlines.map((o, i) => <path key={i} d={o.d} transform={`translate(${o.x.toFixed(0)} ${((o as { dy?: number }).dy ?? 0).toFixed(0)})`} />)}
        </g>
        <g fill="none" stroke="#C4161C" strokeWidth={74} strokeLinecap="round" strokeLinejoin="round">
          <path d={hook} pathLength={1} style={{ "--at": `${Math.round(DUR * share * 0.84)}ms`, "--len": "260ms" } as CSSProperties} />
          <path d={`M${X + 112} -36l10 6`} pathLength={1} style={{ "--at": `${Math.round(DUR * 0.84)}ms`, "--len": "60ms" } as CSSProperties} />
        </g>
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {hand && <span className="av-hand"><svg viewBox="0 0 560 578"><path d="M334 572L556 494L1180 1210L880 1210Z" /></svg><img src="/images/paper/hand.webp" alt="" width={560} height={578} /></span>}
    </span>
  );
}
