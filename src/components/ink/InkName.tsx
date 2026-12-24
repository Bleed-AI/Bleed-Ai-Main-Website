import type { Ink } from "./ink";

/** The written word as a picture. Draw it all (default) or let the scene drive `stroke` elements by hand. Server safe. */
export default function InkName({ ink, id, label, className = "" }: { ink: Ink; id: string; label?: string; className?: string }) {
  const vb = `-40 ${ink.top} ${ink.width + 80} ${ink.height}`;
  return (
    <svg className={`ink ${className}`} viewBox={vb} preserveAspectRatio="xMidYMid meet" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} focusable="false">
      <mask id={id} maskUnits="userSpaceOnUse" x={-60} y={ink.top - 40} width={ink.width + 120} height={ink.height + 80}>
        {ink.strokes.map((s, i) => (
          <path key={i} data-s={i} d={s.d} fill="none" stroke="#fff" strokeWidth={s.w * 1.75} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 2" />
        ))}
      </mask>
      <g mask={`url(#${id})`} fill="#C4161C">
        {ink.outlines.map((o, i) => (
          <path key={i} d={o.d} transform={`translate(${o.x.toFixed(0)} ${((o as { dy?: number }).dy ?? 0).toFixed(0)})`} />
        ))}
      </g>
    </svg>
  );
}
