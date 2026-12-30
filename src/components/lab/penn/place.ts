/**
 * Where Penn may stand. He never covers words, a button or a picture: this reads what is on the screen and finds empty room, best of all
 * the top edge of a card he can stand on. All boxes are in screen pixels. Created 2026-12-30.
 */
export type Box = { x: number; y: number; w: number; h: number };
export type Spot = { x: number; y: number; perch: boolean; score: number };
export const hit = (a: Box, b: Box, m = 0) => a.x < b.x + b.w + m && a.x + a.w + m > b.x && a.y < b.y + b.h + m && a.y + a.h + m > b.y;
export const free = (a: Box, busy: Box[], m = 0) => !busy.some((b) => hit(a, b, m));

const THINGS = new Set(["A", "BUTTON", "INPUT", "TEXTAREA", "SELECT", "SUMMARY", "VIDEO", "IFRAME", "IMG", "svg", "CANVAS", "PICTURE", "LABEL"]);
/** Everything on screen he must stay off, and the edges he may stand on. */
export function look(vw = innerWidth, vh = innerHeight): { busy: Box[]; edges: Box[] } {
  const busy: Box[] = [], edges: Box[] = [], range = document.createRange(), big = vw * vh * 0.4;
  const seen = (r: DOMRect) => r.width > 1 && r.height > 1 && r.bottom > -40 && r.top < vh + 40 && r.right > 0 && r.left < vw;
  const walk = (el: Element) => {
    if (el.tagName === "SCRIPT" || el.tagName === "STYLE" || (el as HTMLElement).dataset?.pennRoot !== undefined) return;
    const r = el.getBoundingClientRect(), on = seen(r);
    if (!on && (r.width > 1 || r.height > 1) && el.tagName !== "BODY" && (r.top >= vh + 40 || r.bottom <= -40) && getComputedStyle(el).overflow !== "visible") return;
    if (!on && r.top >= vh + 900) return; // far below: nothing inside it can reach the screen
    if (on && THINGS.has(el.tagName)) { const cs = getComputedStyle(el); if (cs.visibility !== "hidden" && !(r.width * r.height > big && (cs.pointerEvents === "none" || el.closest("[aria-hidden=true]")))) busy.push({ x: r.left, y: r.top, w: r.width, h: r.height }); if (el.tagName === "svg" || el.tagName === "SELECT") return; }
    if (on && r.width > 190 && r.height > 64 && r.width < vw * 0.96 && r.top > 110 && r.top < vh - 20) { const cs = getComputedStyle(el); if (cs.boxShadow !== "none" || (cs.borderTopWidth !== "0px" && cs.borderTopStyle !== "none")) edges.push({ x: r.left, y: r.top, w: r.width, h: r.height }); }
    for (let n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 1) walk(n as Element);
      else if (n.nodeType === 3 && n.nodeValue && n.nodeValue.trim()) { range.selectNodeContents(n); for (const q of range.getClientRects()) if (seen(q)) busy.push({ x: q.left, y: q.top, w: q.width, h: q.height }); }
    }
  };
  walk(document.body);
  return { busy, edges };
}

/** The best free place for a body of w by h. near = what he is there for. bubble = the size of what he wants to say, if anything. */
export function find(o: { w: number; h: number; busy: Box[]; edges: Box[]; near?: Box | null; from?: { x: number; y: number }; bubble?: { w: number; h: number } | null; top?: number; phone?: boolean }): Spot | null {
  const { w, h, busy, edges, near, from, bubble, phone } = o, vw = document.documentElement.clientWidth, vh = innerHeight, top = o.top ?? 86, m = phone ? 5 : 12; let best: Spot | null = null;
  const tryAt = (x: number, y: number, perch: boolean) => {
    if (x < 6 || x + w > vw - 6 || y < top || y + h > vh - 10) return; const me = { x, y, w, h: perch ? h - 4 : h }; if (!free(me, busy, m)) return;
    let s = perch ? 170 : 0; const cx = x + w / 2, cy = y + h / 2;
    if (near) s -= Math.hypot(cx - (near.x + near.w / 2), cy - (near.y + near.h / 2)) * 0.28;
    s -= Math.abs(cy - vh * (phone ? 0.72 : 0.6)) * 0.12; s += Math.min(cx, vw - cx) < 130 ? 26 : 0; if (from) s -= Math.min(90, Math.hypot(x - from.x, y - from.y) * 0.06);
    if (bubble) s += bubbleAt(me, bubble, busy) ? 210 : 0;
    if (!best || s > best.score) best = { x, y, perch, score: s };
  };
  for (const e of edges) for (const k of [0.9, 0.08, 0.5, 0.72, 0.28]) tryAt(e.x + (e.w - w) * k, e.y - h + 3, true);
  const step = phone ? 14 : 22; for (let y = top; y < vh - h; y += step) for (let x = 8; x < vw - w; x += step) tryAt(x, y, false);
  return best;
}
/** Room for his words next to him: beside him first, then above. */
export function bubbleAt(me: Box, b: { w: number; h: number }, busy: Box[]): (Box & { side: "l" | "r" | "t" }) | null {
  const vw = document.documentElement.clientWidth, y = me.y + me.h * 0.28 - b.h / 2;
  const all = [{ side: "l" as const, x: me.x - b.w - 12, y }, { side: "r" as const, x: me.x + me.w + 12, y }, { side: "t" as const, x: Math.min(vw - b.w - 10, Math.max(10, me.x + me.w / 2 - b.w / 2)), y: me.y - b.h - 12 }];
  for (const p of all) { const q = { ...p, w: b.w, h: b.h }; if (q.x > 8 && q.x + q.w < vw - 8 && q.y > 78 && q.y + q.h < innerHeight - 8 && free(q, busy, 8)) return q; }
  return null;
}
