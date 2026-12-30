/**
 * Where Penn may be. Home is the bottom right corner, half behind the edge of the page. Now and then a part of the page has an empty place for him:
 * an element marked data-penn-spot, or the room beside the part's main button or price. Never on words, a button, a picture, a card or a form.
 * All boxes are in screen pixels. Created 2026-12-30, rebuilt the same day after the judges ("Clippy": he used to stand on the cards).
 */
export type Box = { x: number; y: number; w: number; h: number };
export const hit = (a: Box, b: Box, m = 0) => a.x < b.x + b.w + m && a.x + a.w + m > b.x && a.y < b.y + b.h + m && a.y + a.h + m > b.y;
export const free = (a: Box, busy: Box[], m = 0) => !busy.some((b) => hit(a, b, m));
export const boxOf = (e: Element): Box => { const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; };

const THINGS = new Set(["A", "BUTTON", "INPUT", "TEXTAREA", "SELECT", "SUMMARY", "VIDEO", "IFRAME", "IMG", "svg", "CANVAS", "PICTURE", "LABEL", "FORM"]);
/** Everything on screen he must stay off: words and controls (busy), and the cards, windows and coloured sheets they lie on (cards). */
export function look(vw = document.documentElement.clientWidth, vh = innerHeight): { busy: Box[]; cards: Box[] } {
  const busy: Box[] = [], cards: Box[] = [], range = document.createRange(), big = vw * vh * 0.4;
  const seen = (r: { width: number; height: number; bottom: number; top: number; right: number; left: number }) => r.width > 1 && r.height > 1 && r.bottom > -40 && r.top < vh + 40 && r.right > 0 && r.left < vw;
  // a long page inside a short window: only the part that shows counts
  const cut = (r: DOMRect, c: Box): Box | null => { const x = Math.max(r.left, c.x), y = Math.max(r.top, c.y), w = Math.min(r.right, c.x + c.w) - x, h = Math.min(r.bottom, c.y + c.h) - y; return w > 1 && h > 1 ? { x, y, w, h } : null; };
  const walk = (el: Element, clip: Box) => {
    if (el.tagName === "SCRIPT" || el.tagName === "STYLE" || (el as HTMLElement).dataset?.pennRoot !== undefined) return;
    const r = el.getBoundingClientRect(), k = cut(r, clip), on = seen(r) && !!k;
    if (!on && (r.width > 1 || r.height > 1) && el.tagName !== "BODY" && (r.top >= vh + 40 || r.bottom <= -40) && getComputedStyle(el).overflow !== "visible") return;
    if (!on && r.top >= vh + 900) return; // far below: nothing inside it can reach the screen
    if (on && THINGS.has(el.tagName)) { const cs = getComputedStyle(el); if (cs.visibility !== "hidden" && !((r.width * r.height > big || r.width > vw * 0.9) && (cs.pointerEvents === "none" || el.closest("[aria-hidden=true]")))) busy.push(k!); if (el.tagName === "svg" || el.tagName === "SELECT") return; }
    if (on && r.width > 60 && r.height > 40 && r.width < vw * 0.97) { const cs = getComputedStyle(el); if (cs.boxShadow !== "none" || (cs.borderTopWidth !== "0px" && cs.borderLeftWidth !== "0px" && cs.borderTopStyle !== "none") || !/^(rgba\(0, 0, 0, 0\)|transparent)$/.test(cs.backgroundColor)) cards.push(k!); }
    if (on && r.width > 60 && r.height > 40 && getComputedStyle(el).overflowY !== "visible") clip = k!;
    let unseen: boolean | null = null; // words kept only for measuring do not count
    for (let n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 1) walk(n as Element, clip);
      else if (n.nodeType === 3 && n.nodeValue && n.nodeValue.trim() && !(unseen ??= getComputedStyle(el).visibility === "hidden")) { range.selectNodeContents(n); for (const q of range.getClientRects()) { const z = seen(q) && cut(q, clip); if (z) busy.push(z); } }
    }
  };
  walk(document.body, { x: -1e5, y: -1e5, w: 2e5, h: 2e5 });
  return { busy, cards };
}

/** Does this lie on a card, a window or a coloured panel, instead of on the open page? */
function onCard(e: Element): boolean {
  const vw = document.documentElement.clientWidth;
  for (let n: Element | null = e; n && n !== document.body; n = n.parentElement) { const w = n.getBoundingClientRect().width, cs = getComputedStyle(n), solid = !/^(rgba\(.*, 0\)|transparent)$/.test(cs.backgroundColor); if (w < vw * 0.97 && (solid || cs.boxShadow !== "none")) return true; if (solid) return false; }
  return false;
}
/** A plus sign or anything else that opens, close beside him: he would look like part of it. */
export const besideControl = (b: Box) => [...document.querySelectorAll("summary, [aria-expanded]")].some((e) => { const r = boxOf(e); return !e.closest("header, nav, [data-penn-root]") && r.w > 1 && hit(b, r, 34); });
/** Is a piece of work or the list of questions on screen? On narrow screens there is no margin for him then. */
export const workShowing = () => [...document.querySelectorAll(".k-win, .k-sheet, .x, main form, main details")].some((e) => { const r = e.getBoundingClientRect(); return r.width > 90 && r.height > 30 && r.top < innerHeight - 24 && r.bottom > 110 && !e.closest("[data-penn-root]"); });
/** Quick look while the page moves: are words, a picture or a button under this box right now? */
export function covers(b: Box): boolean {
  const g = document.createRange(), done = new Set<Element>();
  for (const fx of [0.08, 0.5, 0.92]) for (const fy of [0.08, 0.5, 0.92]) {
    const e = document.elementsFromPoint(b.x + b.w * fx, b.y + b.h * fy).find((n) => !n.closest("[data-penn-root]")); if (!e || done.has(e)) continue; done.add(e);
    if (THINGS.has(e.tagName) || e.closest("a, button, svg, label") || onCard(e)) return true;
    for (const n of e.childNodes) if (n.nodeType === 3 && n.nodeValue?.trim()) { g.selectNodeContents(n); for (const q of g.getClientRects()) if (hit(b, { x: q.left, y: q.top, w: q.width, h: q.height }, 4)) return true; }
  }
  return false;
}
/** Is the page red at this point? Then he needs something light behind him. */
export function onRed(x: number, y: number): boolean {
  for (const e of document.elementsFromPoint(x, y)) { if (e.closest("[data-penn-root]")) continue; const m = /rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?/.exec(getComputedStyle(e).backgroundColor); if (!m || m[4] === "0") continue; return +m[1] > 130 && +m[2] < 75 && +m[3] < 75; }
  return false;
}
/** A heading is as wide as its column: take the box of its words instead. */
const wordsOf = (e: Element): Box => { if (e.matches("a, button")) return boxOf(e); const g = document.createRange(); g.selectNodeContents(e); const r = g.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; };
/** Empty room beside something, feet on the same line as its lower edge: to the right first, then to the left. Null when there is none. */
export function beside(anchor: Element, w: number, h: number, all: Box[]): { x: number; y: number } | null {
  const sheet = anchor.closest("form, .k-sheet, .k-win"), r = sheet ? boxOf(sheet) : wordsOf(anchor), vw = document.documentElement.clientWidth;
  if (r.w < 2) return null;
  for (const gap of [30, 52, 84, 130, 190, 260, 340, 440]) for (const x of [r.x + r.w + gap, r.x - gap - w]) for (const dy of [4, 16, -10, 30]) {
    const me = { x, y: r.y + r.h - h + dy, w, h }; if (me.x > 24 && me.x + w < vw - 26 && // his picture has air around him, and that must stay on the page too
       me.y > 88 && me.y + h < innerHeight - 12 && free(me, all, 12)) return { x: me.x, y: me.y };
  }
  return null;
}
/** Room for his words next to him: beside him first, then above. */
export function bubbleAt(me: Box, b: { w: number; h: number }, all: Box[]): (Box & { side: "l" | "r" | "t" }) | null {
  const vw = document.documentElement.clientWidth, y = me.y + me.h * 0.28 - b.h / 2;
  const at = [{ side: "r" as const, x: me.x + me.w + 12, y }, { side: "l" as const, x: me.x - b.w - 12, y }, { side: "t" as const, x: Math.min(vw - b.w - 10, Math.max(10, me.x + me.w / 2 - b.w / 2)), y: me.y - b.h - 12 }];
  for (const p of at) { const q = { ...p, w: b.w, h: b.h }; if (q.x > 8 && q.x + q.w < vw - 8 && q.y > 78 && q.y + q.h < innerHeight - 8 && free(q, all, 8)) return q; }
  return null;
}
