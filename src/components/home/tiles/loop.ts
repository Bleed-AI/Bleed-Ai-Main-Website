/**
 * Tiny CSS-keyframe loop builder shared by the "One team" tiles (prefix ot-).
 * Every step says when an element animates in (and optionally out) inside ONE looping timeline of D seconds.
 * Frame 0 is the FINISHED state: it holds until H seconds, a short fade dip hides the reset, then the story replays.
 * The plain CSS of each tile already shows the finished state, so no JS / reduced motion / off screen = finished frame.
 */
export type Step = {
  c: string; // class on the element
  at: number; // seconds the element starts to animate in
  d?: number; // duration of the move in (default .45)
  from: string; // css declarations before it appears
  to: string; // css declarations once it has appeared
  out?: number; // optional second the element leaves again
  od?: number;
  outTo?: string; // css declarations after leaving (the finished state when `out` is set)
  ease?: string;
};

const EASE = "cubic-bezier(.22,1,.36,1)";

export function loopCss(scope: string, D: number, H: number, steps: Step[]): string {
  const p = (t: number) => `${((t / D) * 100).toFixed(3)}%`;
  const live = `.ot-wrap.ot-live .${scope}`;
  let css = `.ot-wrap.ot-live:not(.ot-on) .${scope} *, .ot-wrap.ot-live:not(.ot-on) .${scope}{animation-play-state:paused !important}\n`;
  // fade dip over the reset
  css += `@keyframes ${scope}-dip{0%,${p(H)}{opacity:1}${p(H + 0.12)},${p(H + 0.5)}{opacity:0}${p(H + 0.8)},100%{opacity:1}}\n`;
  css += `${live}{animation:${scope}-dip ${D}s linear infinite}\n`;
  const by = new Map<string, string[]>();
  steps.forEach((s, i) => {
    const d = s.d ?? 0.45;
    const fin = s.out != null ? s.outTo ?? s.from : s.to;
    let k = `@keyframes ${scope}-${i}{0%,${p(H)}{${fin}}${p(H + 0.2)},${p(s.at)}{${s.from}}${p(s.at + d)}{${s.to}}`;
    if (s.out != null) k += `${p(s.out)}{${s.to}}${p(s.out + (s.od ?? 0.3))}{${fin}}`;
    k += `100%{${fin}}}\n`;
    css += k;
    const list = by.get(s.c) ?? [];
    list.push(`${scope}-${i} ${D}s ${s.ease ?? EASE} infinite`);
    by.set(s.c, list);
  });
  by.forEach((list, c) => {
    css += `${live} .${c}{animation:${list.join(",")}}\n`;
  });
  return css;
}
