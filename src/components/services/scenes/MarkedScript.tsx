import type { CSSProperties } from "react";
import { Example } from "@/components/paper";
import alphabet from "@/components/ink/alphabet.json";
import { layInk, type Alphabet } from "@/components/ink/ink";
import c from "./MarkedScript.module.css";

/** A script page after its reader has been through it with a red pen. The notes are written stroke by stroke. */
function Pen({ text, id, from = 0, className }: { text: string; id: string; from?: number; className?: string }) {
  const ink = layInk(text, alphabet as unknown as Alphabet), took = 1500;
  return (
    <svg className={`${c.pen} ${className ?? ""}`} viewBox={`-30 ${ink.top} ${ink.width + 60} ${ink.height}`} role="img" aria-label={text} focusable="false">
      <mask id={id} maskUnits="userSpaceOnUse" x={-60} y={ink.top - 40} width={ink.width + 120} height={ink.height + 80}>
        {ink.strokes.map((s, i) => <path key={i} d={s.d} fill="none" stroke="#fff" strokeWidth={s.w * 1.75} strokeLinecap="round" strokeLinejoin="round" pathLength={1} style={{ "--t": `${Math.round((s.len / ink.total) * took)}ms`, "--w": `${Math.round(from + (s.at / ink.total) * took)}ms` } as CSSProperties} />)}
      </mask>
      <g mask={`url(#${id})`}>{ink.outlines.map((o, i) => <path key={i} d={o.d} transform={`translate(${o.x.toFixed(0)} ${((o as { dy?: number }).dy ?? 0).toFixed(0)})`} />)}</g>
    </svg>
  );
}

export default function MarkedScript() {
  return (
    <figure className={`${c.sheet} rv`}>
      <span aria-hidden="true" className="pp-tape is-right" />
      <figcaption><b>How a lab got its reports out on time</b><Example>Example script</Example></figcaption>
      <dl className={c.rows}>
        <div className={c.cols} aria-hidden="true"><span>The voice says</span><span>People see</span></div>
        <div><dt>&ldquo;Every month, a lab we work with sent its reports three days late.&rdquo;</dt><dd>A calendar with three days crossed out</dd></div>
        <div>
          <dt><del className={c.cut}>&ldquo;We implemented a revised approval workflow.&rdquo;</del> <Pen id="pen-a" from={500} text="We took out two signatures" className={c.big} /></dt>
          <dd>Your own approval screen</dd>
        </div>
        <div><dt>&ldquo;The next batch went out on the second.&rdquo;</dt><dd>The sent folder<Pen id="pen-b" from={1100} text="use my screen" className={c.small} /></dd></div>
      </dl>
    </figure>
  );
}
