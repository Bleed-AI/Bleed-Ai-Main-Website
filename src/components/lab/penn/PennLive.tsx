"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import PennBody, { type PennHandle } from "./PennBody";
import { beside, boxOf, bubbleAt, free, look, type Box } from "./place";
import { anchorOf, partOf, type Part } from "./lines";
import type { Mood } from "./rig";
import Chat from "./Chat";
import "./live.css";

/**
 * One Penn that lives on the page. Home is the bottom right corner, half behind the edge. In three parts (first screen, price, ending) there is
 * empty room beside the button or the price: he goes there, says one thing, and goes home when the part is gone. At a spot he belongs to the page
 * and scrolls with it, so he never slides over words. He hops if the way is clear, else ducks into the paper and comes up at the new place.
 * He watches the pointer, leans in when it comes near, looks at the button somebody reaches for, falls asleep when nothing happens.
 * Press him and you can talk. "Send away" lasts for the visit.
 *   Any element:  data-penn="<part>" (lines.ts)  ·  data-penn-spot = an empty place for him  ·  data-penn-stage = he is drawn there already, so this
 *                 one steps aside  ·  data-ask-penn="<answer id or ''>" on a button opens the chat with that question
 * Phones: always home, silent, and tucked in further while the page moves. Reduced motion: he changes place and face, no travel.
 */
type Bubble = { text: string; box: Box; side: "l" | "r" | "t" };
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const HIDE = "penn-away";

export default function PennLive() {
  const [here, setHere] = useState(false), [open, setOpen] = useState(false), [first, setFirst] = useState<string | null>(null), [mood, setMoodS] = useState<Mood>("calm"), [talking, setTalking] = useState(false), [bubble, setBubble] = useState<Bubble | null>(null), [shown, setShown] = useState(false);
  const root = useRef<HTMLDivElement>(null), mover = useRef<HTMLDivElement>(null), lift = useRef<HTMLDivElement>(null), shade = useRef<HTMLSpanElement>(null), penn = useRef<PennHandle>(null), probe = useRef<HTMLParagraphElement>(null);
  const s = useRef({ x: 0, y: 0, w: 124, up: false, busyMove: false, home: false, tucked: false, refocus: false, open: false, mood: "calm" as Mood, key: "", said: new Set<string>(), calm: false, phone: false, px: -1, py: -1, pt: 0, near: false, hot: 0, idle: 0, clicks: [] as number[], away: false, dead: false, dock: false }).current;

  const rig = () => penn.current?.rig() ?? null;
  const setMood = useCallback((m: Mood) => { s.mood = m; setMoodS(m); }, [s]);
  /** His body inside the picture, without the air around it. */
  const inner = (w = s.w) => ({ dx: w * 0.17, dy: w * 0.1, w: w * 0.66, h: w * 0.75 });
  const bodyBox = useCallback((): Box => { const o = root.current!.getBoundingClientRect(), i = inner(); return { x: (s.dock ? 0 : o.left) + s.x + i.dx, y: (s.dock ? 0 : o.top) + s.y + i.dy, w: i.w, h: i.h }; }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const put = (x: number, y: number) => { s.x = x; s.y = y; if (mover.current) mover.current.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`; };
  const rise = (k: number) => { if (lift.current) lift.current.style.transform = `translate3d(0,${(k * 100).toFixed(2)}%,0)`; if (shade.current) { shade.current.style.opacity = s.home || s.dock ? "0" : String(1 - Math.min(1, Math.max(0, k * 1.2))); } };
  const lean = (k: number) => rig()?.tilt(k + (s.home ? 0.2 : 0));
  const tween = (ms: number, f: (t: number) => void) => new Promise<void>((done) => { if (s.calm) { f(1); return done(); } const a = performance.now(); const go = (t: number) => { const k = Math.min(1, (t - a) / ms); f(k); if (k < 1 && !s.dead) requestAnimationFrame(go); else done(); }; requestAnimationFrame(go); });

  const duck = useCallback(async () => { if (!s.up) return; s.up = false; setBubble(null); rig()?.point(null); rig()?.push(3); await tween(230, (t) => rise(t * t * 0.86)); setShown(false); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const popUp = useCallback(async () => { if (s.up) return; s.up = true; setShown(true); rig()?.push(-4.5); await tween(520, (t) => { const u = t - 1, b = 1.9; rise((1 - (1 + (b + 1) * u * u * u + b * u * u)) * 0.86); }); rise(0); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /** Home is at the edge: he leans in from the side instead of coming up. */
  const slideIn = useCallback(async () => { if (s.up) return; s.up = true; rise(0); setShown(true); const x = s.x; await tween(520, (t) => put(x + (1 - (1 - (1 - t) ** 3)) * s.w * 0.6, s.y)); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /** Go to a place on screen (body box, top left). Hop if nothing is in the way, else through the paper. */
  const go = useCallback(async (bx: number, by: number, busy: Box[], dock = false, home = false) => {
    const i = inner(), o = root.current!.getBoundingClientRect(), nx = bx - i.dx - (dock ? 0 : o.left), ny = by - i.dy - (dock ? 0 : o.top); s.busyMove = true; s.home = home; mover.current!.dataset.home = home ? "1" : "0";
    if (dock !== s.dock) { const b = bodyBox(); s.dock = dock; mover.current!.dataset.dock = dock ? "1" : "0"; put(b.x - i.dx - (dock ? 0 : o.left), b.y - i.dy - (dock ? 0 : o.top)); }
    const x0 = s.x, y0 = s.y, far = Math.hypot(nx - x0, ny - y0), high = Math.min(120, 34 + far * 0.2), path = (t: number) => ({ x: x0 + (nx - x0) * t, y: y0 + (ny - y0) * t - 4 * high * t * (1 - t) });
    const clear = s.up && !s.calm && far < 900 && (busy.length === 0 || Array.from({ length: 9 }, (_, k) => path((k + 1) / 10)).every((p) => free({ x: p.x + (dock ? 0 : o.left) + i.dx, y: p.y + (dock ? 0 : o.top) + i.dy, w: i.w, h: i.h }, busy, 0)));
    if (far < 6) { /* already there */ }
    else if (clear) {
      rig()?.push(5); await wait(130); rig()?.push(-7); rig()?.tilt((nx > x0 ? -1 : 1) * Math.min(0.24, far / 1400));
      const ms = 430 + Math.min(330, far * 0.5); await tween(ms, (t) => { const e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2, m = e * 0.55 + t * 0.45, p = path(m); put(p.x, p.y); if (shade.current) shade.current.style.opacity = "0"; });
      put(nx, ny); rise(0); lean(0); rig()?.push(7.5); await wait(240);
    } else { await duck(); put(nx, ny); await wait(s.calm ? 0 : 110); }
    if (!s.up) { if (home) await slideIn(); else await popUp(); } lean(0); s.busyMove = false;
    if (s.refocus) { s.refocus = false; setTimeout(() => { if (document.activeElement === document.body) root.current?.querySelector<HTMLElement>(".plive-b")?.focus({ preventScroll: true }); }, 80); } // the chat closed: the keyboard is back on him
  }, [bodyBox, duck, popUp, slideIn]); // eslint-disable-line react-hooks/exhaustive-deps

  const sayIt = useCallback((text: string, ms = 5600) => {
    const p = probe.current; if (!p) return false; p.textContent = text; const b = bubbleAt(bodyBox(), { w: p.offsetWidth, h: p.offsetHeight }, [...look().busy, ...look().cards]); if (!b) return false;
    const o = root.current!.getBoundingClientRect(); setBubble({ text, side: b.side, box: { x: b.x - o.left, y: b.y - o.top, w: b.w, h: b.h } }); setTalking(true); setTimeout(() => setTalking(false), Math.min(1900, text.length * 38)); const mine = ++s.hot; setTimeout(() => { if (s.hot === mine) setBubble(null); }, ms); return true;
  }, [bodyBox, s]);

  const pointAt = useCallback((el: Element | null, ms = 2400) => {
    if (!el || s.calm) return; const r = el.getBoundingClientRect(), b = bodyBox(), dx = r.left + r.width / 2 - (b.x + b.w / 2), dy = r.top + r.height / 2 - (b.y + b.h / 2); if (r.width < 2 || r.bottom < 0 || r.top > innerHeight) return;
    const arm: Box = { x: dx > 0 ? b.x + b.w : b.x - b.w * 0.34, y: b.y + b.h * 0.2, w: b.w * 0.34, h: b.h * 0.6 }; rig()?.lookAt({ x: Math.max(-1, Math.min(1, dx / 300)), y: Math.max(-1, Math.min(1, -dy / 300)) }); s.pt = performance.now() + ms;
    if (free(arm, look().busy, 0)) { rig()?.point(Math.atan2(dx, -dy)); setTimeout(() => rig()?.point(null), ms); }
  }, [bodyBox, s]);

  /** The part of the page that fills the middle of the screen. */
  const partNow = () => { let best: Element | null = null, most = 0; (document.querySelector("[data-penn]") ? document.querySelectorAll("[data-penn]") : document.querySelectorAll("main section, section[id]")).forEach((e) => { const r = e.getBoundingClientRect(), v = Math.min(r.bottom, innerHeight * 0.8) - Math.max(r.top, innerHeight * 0.15); if (v > most) { most = v; best = e; } }); return best as Element | null; };
  const staged = () => Array.from(document.querySelectorAll("[data-penn-stage]")).some((e) => { const r = e.getBoundingClientRect(), v = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0); return v > Math.min(r.height, innerHeight) * 0.25; });

  /** Home: bottom right, about half of him behind the edge. Where words reach into the corner only a sliver shows. */
  const homeAt = (busy: Box[] | null) => { const i = inner(), vw = document.documentElement.clientWidth, y = innerHeight - i.h - (s.phone ? 12 : 18), open = i.w * (s.phone ? 0.56 : 0.6), room = (w: number) => !busy || free({ x: vw - w, y, w, h: i.h }, busy, 2), sliver = busy ? (s.phone ? 20 : 26) : s.phone ? 11 : 20, v = busy && room(open) ? open : room(sliver) ? sliver : 0; // words right up to the edge: he waits outside
    return { x: vw - v, y, open: v === open }; };
  const goHome = useCallback(async (busy: Box[]) => { const h = homeAt(busy); s.tucked = !h.open; if (s.home && s.up) { const i = inner(), x0 = s.x, x1 = h.x - i.dx, y1 = h.y - i.dy; if (Math.abs(x0 - x1) > 1 || Math.abs(s.y - y1) > 1) await tween(420, (t) => put(x0 + (x1 - x0) * (1 - (1 - t) ** 3), y1)); return; } await go(h.x, h.y, busy.length ? busy : [{ x: -9, y: -9, w: 1, h: 1 }], true, true); }, [go]); // eslint-disable-line react-hooks/exhaustive-deps

  /** The page has come to rest: is there an empty place for him here, or does he stay home? */
  const settle = useCallback(async () => {
    if (s.busyMove || s.open || s.away || s.dead || !root.current || document.hidden) return;
    if (staged()) { if (s.up) { s.busyMove = true; await duck(); s.home = false; s.busyMove = false; } return; }
    const el = partNow(), p = partOf(el), key = p?.key ?? "", part: Part = p?.part ?? { mood: "calm" }, fresh = key !== s.key, all = look(), solid = [...all.busy, ...all.cards], i = inner(), b = bodyBox(); s.key = key;
    if (s.up && !s.dock && !fresh && b.y > 84 && b.y + b.h < innerHeight - 8 && free(b, solid, 1)) return;
    const mark = el?.querySelector("[data-penn-spot]"), a = el && !s.phone ? anchorOf(el, part) : null; let to = a && !mark ? beside(a, i.w, i.h, solid) : null;
    if (mark && !s.phone) { const m = boxOf(mark), me = { x: m.x + m.w / 2 - i.w / 2, y: m.y + m.h - i.h, w: i.w, h: i.h }; if (me.y > 84 && me.y + i.h < innerHeight - 8 && free(me, all.busy, 2)) to = me; }
    setBubble(null); if (to) await go(to.x, to.y, solid); else await goHome(all.busy); if (s.open || s.away || s.dead) return; s.idle = performance.now();
    if (!to) { if (fresh) { const m: Mood = part.mood === "waving" || part.mood === "celebrating" ? "happy" : part.mood; setMood(m); setTimeout(() => { if (!s.open && s.key === key && s.mood === m) setMood("calm"); }, 2600); } return; }
    const now = bodyBox(), wide = free({ x: now.x - now.w * 0.34, y: now.y, w: now.w * 1.68, h: now.h }, look().busy, 0), m: Mood = wide || (part.mood !== "waving" && part.mood !== "celebrating") ? part.mood : "happy"; setMood(m);
    if (part.line && !s.said.has(key)) { await wait(450); if (s.key === key && !s.open && s.up && sayIt(part.line)) s.said.add(key); }
    if (part.point && el) pointAt(el.querySelector(part.point)); setTimeout(() => { if (!s.open && s.key === key && s.mood === m) setMood("calm"); }, 3200);
  }, [bodyBox, duck, go, goHome, pointAt, s, sayIt, setMood]); // eslint-disable-line react-hooks/exhaustive-deps

  const leave = useCallback(async () => { s.away = true; setOpen(false); s.open = false; setMood("concerned"); try { sessionStorage.setItem(HIDE, "1"); } catch {} await wait(s.calm ? 0 : 320); await duck(); setHere(false); }, [duck, s, setMood]);
  const dock = useCallback(async () => { const p = root.current?.querySelector(".pchat")?.getBoundingClientRect(); if (!p) return; const i = inner(); await go(p.left + (s.phone ? 14 : 16), p.top - i.h + 5, [], true); }, [go, s]); // eslint-disable-line react-hooks/exhaustive-deps
  const openChat = useCallback((q: string | null = null) => { setFirst(q); setBubble(null); s.open = true; setOpen(true); }, [s]);
  const closeChat = useCallback(async () => { setOpen(false); s.open = false; s.key = ""; setMood("calm"); const i = inner(), b = bodyBox(), o = root.current!.getBoundingClientRect(); s.busyMove = true; await duck(); s.dock = false; mover.current!.dataset.dock = "0"; put(b.x - i.dx - o.left, b.y - i.dy - o.top); s.busyMove = false; s.refocus = true; setTimeout(() => void settle(), 250); }, [bodyBox, duck, s, setMood, settle]); // eslint-disable-line react-hooks/exhaustive-deps

  // he arrives when the page is idle, unless he was sent away. A button that asks for him brings him back.
  useEffect(() => {
    const ask = (e: Event) => { const t = (e.target as Element | null)?.closest?.("[data-ask-penn]"); if (!t) return; e.preventDefault(); s.away = false; try { sessionStorage.removeItem(HIDE); } catch {} setHere(true); const q = (t as HTMLElement).dataset.askPenn || null; setTimeout(() => openChat(q), 30); };
    document.addEventListener("click", ask); document.documentElement.dataset.pennHere = ""; let id = 0; try { if (sessionStorage.getItem(HIDE) !== "1") id = window.setTimeout(() => setHere(true), 900); } catch { setHere(true); }
    return () => { document.removeEventListener("click", ask); delete document.documentElement.dataset.pennHere; clearTimeout(id); };
  }, [openChat, s]);

  useEffect(() => {
    if (!here) return; s.dead = false; s.up = false; s.key = ""; s.calm = matchMedia("(prefers-reduced-motion: reduce)").matches; rise(0.86);
    const sizeUp = () => { s.phone = innerWidth < 900; s.w = s.phone ? 100 : 132; root.current?.style.setProperty("--pw", `${s.w}px`); }; sizeUp();
    let rest = 0, last = scrollY, gap = 0; const later = (ms: number) => { clearTimeout(rest); rest = window.setTimeout(() => settle(), ms); };
    const onScroll = () => { const d = scrollY - last; last = scrollY; s.idle = performance.now(); if (s.mood === "sleeping" || s.mood === "sleepy") setMood("calm"); if (!s.open && !s.calm) { lean(Math.max(-0.16, Math.min(0.16, d * 0.004))); clearTimeout(gap); gap = window.setTimeout(() => lean(0), 120); if (s.home && s.up && !s.tucked && !s.busyMove && innerWidth < 1400) { const h = homeAt(null), x0 = s.x, x1 = h.x - inner().dx; s.tucked = true; void tween(170, (t) => put(x0 + (x1 - x0) * t, s.y)); } } later(s.phone ? 620 : 240); };
    const onSize = () => { sizeUp(); s.key = ""; if (s.open) void dock(); else later(200); }; const onClick = () => { if (!s.open) later(480); };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || !root.current) return; const b = bodyBox(), dx = e.clientX - (b.x + b.w / 2), dy = e.clientY - (b.y + b.h * 0.42), far = Math.hypot(dx, dy), now = performance.now();
      if (s.mood === "sleeping") { setMood("startled"); rig()?.push(-3); setTimeout(() => { if (s.mood === "startled") setMood("calm"); }, 700); } else if (s.mood === "sleepy") setMood("calm");
      s.idle = now; if (now < s.pt) return; rig()?.lookAt({ x: Math.max(-1, Math.min(1, dx / 380)), y: Math.max(-1, Math.min(1, -dy / 300)) });
      const near = far < 165; if (near !== s.near) { s.near = near; if (!s.open && (s.mood === "calm" || s.mood === "curious")) setMood(near ? "curious" : "calm"); lean(near ? Math.max(-0.12, Math.min(0.12, -dx / 900)) : 0); }
    };
    let reach = 0; const onOver = (e: Event) => { const t = (e.target as Element | null)?.closest?.("[data-penn-cta], a[href*='free-build']"); if (!t || s.open || !s.up || s.busyMove || s.phone || performance.now() - reach < 7000 || root.current?.contains(t)) return; reach = performance.now(); setMood("happy"); rig()?.push(-3.5); pointAt(t, 2200); setTimeout(() => { if (s.mood === "happy" && !s.open) setMood("calm"); }, 2300); };
    s.idle = performance.now(); const doze = window.setInterval(() => { if (s.open || !s.up || s.calm) return; const q = performance.now() - s.idle; if (q > 46000) { if (s.mood !== "sleeping") { setBubble(null); setMood("sleeping"); rig()?.lookAt(null); } } else if (q > 34000) { if (s.mood === "calm") setMood("sleepy"); } }, 1500);
    const ro = new ResizeObserver(() => { if (!s.open) later(500); }); ro.observe(document.body);
    addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onSize); addEventListener("pointermove", onMove, { passive: true }); document.addEventListener("pointerover", onOver, { passive: true }); document.addEventListener("click", onClick); later(700);
    return () => { s.dead = true; clearTimeout(rest); clearTimeout(gap); clearInterval(doze); ro.disconnect(); removeEventListener("scroll", onScroll); removeEventListener("resize", onSize); removeEventListener("pointermove", onMove); document.removeEventListener("pointerover", onOver); document.removeEventListener("click", onClick); };
  }, [here]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { if (open) { const id = setTimeout(() => void dock(), 40); return () => clearTimeout(id); } }, [open, dock]);

  const press = () => {
    const now = performance.now(); s.clicks = [...s.clicks.filter((t) => now - t < 1300), now]; s.idle = now;
    if (s.clicks.length >= 4) { s.clicks = []; setMood("startled"); rig()?.push(-8); setTimeout(() => { if (s.mood === "startled") setMood("concerned"); }, 900); setTimeout(() => { if (s.mood === "concerned") setMood("calm"); }, 2300); return; }
    rig()?.push(s.open ? -4.5 : 4); if (!s.open) openChat(); else if (s.mood !== "startled" && s.mood !== "thinking") { setMood("happy"); setTimeout(() => { if (s.mood === "happy") setMood("calm"); }, 1200); }
  };

  if (!here) return null;
  return (
    <div ref={root} data-penn-root="" className="plive" data-open={open ? "1" : "0"}>
      <p ref={probe} className="plive-say is-probe" aria-hidden="true" />
      {bubble && !open && <p className={`plive-say is-${bubble.side}`} style={{ transform: `translate3d(${bubble.box.x}px,${bubble.box.y}px,0)`, width: bubble.box.w }} role="status"><span>{bubble.text}</span></p>}
      {open && <Chat first={first} onMood={setMood} onTalk={setTalking} onClose={closeChat} onHide={leave} />}
      <div ref={mover} className="plive-m" data-on={shown ? "1" : "0"} data-dock="0">
        <span ref={shade} className="plive-g" aria-hidden="true" />
        <div className="plive-c"><div ref={lift} className="plive-u"><PennBody ref={penn} mood={mood} talking={talking} follow={false} alt="" eager /></div></div>
        <button type="button" className="plive-b" aria-label={open ? "Penn" : "Ask Penn, BleedAI's AI agent"} tabIndex={shown ? 0 : -1} onClick={press} />
        {!open && <button type="button" className="plive-x" aria-label="Send Penn away" tabIndex={shown ? 0 : -1} onClick={leave}><svg width="9" height="9" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg></button>}
      </div>
    </div>
  );
}
