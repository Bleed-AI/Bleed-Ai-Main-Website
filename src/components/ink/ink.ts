/**
 * Writes any name with a marker. The letters come from alphabet.json: an outline plus the middle line of every stroke, in
 * writing order (made once by scripts/paper/ink-alphabet.cjs). The outline is shown through a mask of the strokes, so
 * drawing the strokes from 0 to 1 truly writes the word, and we always know where the pen tip is.
 */
export type Alphabet = { em: number; space: number; g: Record<string, { a: number; d: string; s: number[][]; w: number }> };
export type InkStroke = { d: string; len: number; pts: [number, number][]; w: number; at: number };
export type Ink = { text: string; width: number; top: number; height: number; outlines: { d: string; x: number }[]; strokes: InkStroke[]; total: number };

const LIFT = 130; // the pen travels this far in the air between strokes, in letter units of 1000

/** Letters, digits and a few signs; accents fold to plain letters. Long names stop at 26 signs. */
export function cleanName(raw: string): string {
  return raw.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[\u2018\u2019]/g, "'").replace(/[\u2013\u2014]/g, "-").replace(/[^A-Za-z0-9&.,\-'!+/ ]/g, "").replace(/\s+/g, " ").trimStart().slice(0, 26);
}

/** A steady small wobble so two equal letters never look stamped. */
const wob = (i: number, k: number) => Math.sin(i * 12.9898 + k * 78.233) * 0.5;

export function layInk(text: string, A: Alphabet): Ink {
  let x = 0, at = 0;
  const outlines: Ink["outlines"] = [], strokes: InkStroke[] = [];
  let top = 1e9, bottom = -1e9;
  Array.from(text).forEach((ch, i) => {
    if (ch === " ") { x += A.space * 0.9; return; }
    const g = A.g[ch]; if (!g) return;
    const dy = wob(i, 1) * 26;
    outlines.push({ d: g.d, x: x });
    for (const s of g.s) {
      const pts: [number, number][] = [];
      for (let k = 0; k < s.length; k += 2) pts.push([s[k] + x, s[k + 1] + dy]);
      let len = 0; for (let k = 1; k < pts.length; k++) len += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
      len = Math.max(len, 24);
      for (const p of pts) { top = Math.min(top, p[1]); bottom = Math.max(bottom, p[1]); }
      strokes.push({ d: pts.map((p, k) => `${k ? "L" : "M"}${p[0].toFixed(0)} ${p[1].toFixed(0)}`).join(""), len, pts, w: g.w, at });
      at += len + LIFT;
    }
    (outlines[outlines.length - 1] as { dy?: number }).dy = dy;
    x += g.a * 1.02;
  });
  if (!strokes.length) { top = -600; bottom = 0; }
  return { text, width: Math.max(x, 200), top: top - 70, height: bottom - top + 140, outlines, strokes, total: Math.max(at - LIFT, 1) };
}

/** How much of stroke i is drawn at distance t along the whole writing. */
export const drawn = (s: InkStroke, t: number) => Math.max(0, Math.min(1, (t - s.at) / s.len));

/** Where the tip is at distance t, and whether it touches the paper. */
export function tipAt(ink: Ink, t: number): { x: number; y: number; down: boolean } {
  const S = ink.strokes; if (!S.length) return { x: 0, y: 0, down: false };
  let i = 0; while (i < S.length - 1 && t >= S[i + 1].at) i++;
  const s = S[i], into = t - s.at;
  if (into <= s.len) {
    let left = Math.max(0, into);
    for (let k = 1; k < s.pts.length; k++) {
      const [ax, ay] = s.pts[k - 1], [bx, by] = s.pts[k], L = Math.hypot(bx - ax, by - ay);
      if (left <= L) { const f = L ? left / L : 0; return { x: ax + (bx - ax) * f, y: ay + (by - ay) * f, down: true }; }
      left -= L;
    }
    const e = s.pts[s.pts.length - 1]; return { x: e[0], y: e[1], down: true };
  }
  const e = s.pts[s.pts.length - 1], n = S[i + 1]?.pts[0] ?? e, f = Math.min(1, (into - s.len) / LIFT);
  return { x: e[0] + (n[0] - e[0]) * f, y: e[1] + (n[1] - e[1]) * f - Math.sin(f * Math.PI) * 60, down: false };
}
