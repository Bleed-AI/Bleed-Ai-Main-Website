"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import "./kit.css";

/**
 * THE REBUILD KIT (2 January 2027, campaign-master sprint-2027-01/PAGE-SECTIONS.md version 3). Every new page is built from this.
 * Taha's rules in it: one thing to look at per screen, few words, motion that plays by itself and never needs scrolling, several
 * openings per page, everything readable with motion switched off.
 */

const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");

/* ------------------------------------------------------------------------------------------------ time */
/** The whole page can be held still with one button (<Still>, bottom left). Every clock listens. */
const STILL = "rb-still";
/** How many moving rooms are on the screen right now. The hold button shows only then, so it never floats over a form or a question. */
let moving = 0; const LIVE = "rb-live"; const count = (d: number) => { moving += d; window.dispatchEvent(new Event(LIVE)); };
const isStill = () => typeof document !== "undefined" && document.documentElement.dataset.still === "1";
const words = (el: HTMLElement | null) => (el?.innerText || "").toLowerCase().match(/[a-z0-9$%’']{2,}/g) ?? [];

/**
 * One clock for a small story of `n` steps. It runs only while it is on screen and the tab is open.
 * READING TIME: `ms` is the least a step stays. If the step brought new words, it stays long enough to read them (about 230 ms a word, 11 s at most).
 * A PRESS TAKES OVER: after `go(x)` the clock stops for good, the visitor is in charge. `play(x)` tells one story to its end, then stops too.
 * `touched` is true from then on, so a room that moves from story to story knows to stay. Reduced motion: `calm`, the clock never runs, the step is `rest`.
 */
export function useLoop<T extends HTMLElement = HTMLDivElement>(n: number, ms: number | number[] = 2600, opt: { rest?: number; loop?: boolean } = {}) {
  const { rest = n - 1, loop = true } = opt;
  const ref = useRef<T | null>(null), before = useRef<Set<string>>(new Set());
  const [i, setI] = useState(0), [calm, setCalm] = useState(false), [on, setOn] = useState(false), [stop, setStop] = useState(false), [touched, setTouched] = useState(false), [still, setStill] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setCalm(true); setI(rest); return; }
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.28 });
    io.observe(el);
    const hear = () => setStill(isStill()); hear(); window.addEventListener(STILL, hear);
    return () => { io.disconnect(); window.removeEventListener(STILL, hear); };
  }, [rest]);
  const pace = useRef(ms); pace.current = ms; // a list written inside the call is new on every render and must not restart the clock
  useEffect(() => {
    if (calm || !on || stop || still) return;
    if ((!loop || touched) && i === n - 1) return;
    const now = words(ref.current), fresh = now.filter((w) => !before.current.has(w)).length; before.current = new Set(now);
    const m = pace.current, least = Array.isArray(m) ? m[i] ?? 2600 : m, read = i === 0 && fresh === now.length ? 0 : 500 + fresh * 230;
    const t = setTimeout(() => setI((x) => (x + 1) % n), Math.max(least, Math.min(11000, read)));
    return () => clearTimeout(t);
  }, [i, on, calm, n, loop, stop, still, touched]);
  useEffect(() => { if (calm || !on) return; count(1); return () => count(-1); }, [calm, on]);
  const go = useCallback((x: number) => { setI(x); setStop(true); setTouched(true); }, []);
  /** Tell the story again from step x, for a tab that opens a new one. */
  const play = useCallback((x = 0) => { setStop(false); setTouched(true); setI(x); }, []);
  return { ref, i, go, play, calm, on, touched, playing: on && !calm && !stop && !still, stop, toggle: () => setStop((s) => !s) };
}
/** Holds every moving thing on the page still, and starts it again. Needed by people who can't read beside movement. */
export function Still() {
  const [still, setS] = useState(false), [live, setLive] = useState(false);
  useEffect(() => { const f = () => setLive(moving > 0); f(); window.addEventListener(LIVE, f); return () => window.removeEventListener(LIVE, f); }, []);
  useEffect(() => { try { if (sessionStorage.getItem(STILL) === "1") { document.documentElement.dataset.still = "1"; setS(true); window.dispatchEvent(new Event(STILL)); } } catch {} }, []);
  const flip = () => { const x = !still; setS(x); document.documentElement.dataset.still = x ? "1" : ""; try { sessionStorage.setItem(STILL, x ? "1" : ""); } catch {} window.dispatchEvent(new Event(STILL)); document.querySelectorAll<HTMLVideoElement>(".rb video").forEach((v) => { if (v.muted) { if (x) v.pause(); else v.play().catch(() => {}); } }); };
  return <button type="button" className={cx("k-still", !live && !still && "is-off")} onClick={flip} aria-pressed={still} aria-label={still ? "Play the moving pictures" : "Hold the moving pictures still"} title={still ? "Play" : "Hold still"}><svg viewBox="0 0 20 20" aria-hidden="true">{still ? <path d="M6 4l10 6-10 6z" /> : <path d="M5 4h3.5v12H5zM11.5 4H15v12h-3.5z" />}</svg></button>;
}
/** done | on | next, for a step of a story. With motion off every step is done, so nothing is missing. */
export const at = (k: number, i: number, calm = false) => (calm ? (k === i ? "on" : "done") : k < i ? "done" : k === i ? "on" : "next");

/* ------------------------------------------------------------------------------------------------ small parts */
const SRC = {
  gmail: "/images/home-tiles/gmail.png", outlook: "/images/home-tiles/outlook.svg", gcal: "/images/home-tiles/gcal.svg", linkedin: "/images/brand/linkedin.png", google: "/images/brand/google.png",
  chatgpt: "/images/brand/chatgpt.png", claude: "/images/brand/claude.png", perplexity: "/images/brand/perplexity.png", gemini: "/images/brand/gemini.svg", youtube: "/images/home-tiles/logos/svgl-youtube.svg", meet: "/images/home-tiles/logos/meet.svg",
} as const;
export type AppName = keyof typeof SRC | "slack";
/** The mark of an app people know, in its own colours. */
export function App({ n, s = 22 }: { n: AppName; s?: number }) {
  if (n === "slack") return <svg className="k-app" width={s} height={s} viewBox="0 0 24 24" aria-hidden="true"><path fill="#E01E5A" d="M5 15.2a2.1 2.1 0 1 1-2.1-2.1H5zm1 0a2.1 2.1 0 0 1 4.2 0v5.3a2.1 2.1 0 0 1-4.2 0z" /><path fill="#36C5F0" d="M8.1 5A2.1 2.1 0 1 1 10.2 3v2zm0 1a2.1 2.1 0 0 1 0 4.2H2.9a2.1 2.1 0 0 1 0-4.2z" /><path fill="#2EB67D" d="M19 8.1a2.1 2.1 0 1 1 2.1 2.1H19zm-1 0a2.1 2.1 0 0 1-4.2 0V2.9a2.1 2.1 0 0 1 4.2 0z" /><path fill="#ECB22E" d="M15.9 19a2.1 2.1 0 1 1-2.1 2.1V19zm0-1a2.1 2.1 0 0 1 0-4.2h5.2a2.1 2.1 0 0 1 0 4.2z" /></svg>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="k-app" src={SRC[n]} width={s} height={s} alt="" loading="lazy" decoding="async" />;
}
export const Tick = ({ s = 18 }: { s?: number }) => <svg className="k-tick" width={s} height={s} viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.6 8.2 15 16 5.4" /></svg>;
export const Cross = ({ s = 18 }: { s?: number }) => <svg className="k-cross" width={s} height={s} viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15" /></svg>;
/** A person. `img` for a face we may show, otherwise the initials. */
export function Face({ name, img, s = 36, tone = 0 }: { name: string; img?: string; s?: number; tone?: number }) {
  const T = ["#2F4858", "#7A4B2A", "#54406B", "#1E5B4A", "#8A2F3B", "#4A4F57"];
  // eslint-disable-next-line @next/next/no-img-element
  return img ? <img className="k-face" src={img} width={s} height={s} alt="" loading="lazy" /> : <span className="k-face" style={{ width: s, height: s, background: T[tone % T.length], fontSize: s * 0.38 }} aria-hidden="true">{name.split(" ").map((x) => x[0]).slice(0, 2).join("")}</span>;
}
export type Mood = "celebrating" | "happy" | "neutral" | "proud" | "reading" | "sleeping" | "thinking" | "waving";
/** Penn, our agent. */
export function Penn({ mood = "neutral", s = 64 }: { mood?: Mood; s?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="k-penn" key={mood} src={`/images/penn/cut-${mood}.webp`} width={s} height={s} alt="" decoding="async" />;
}
/** A window: email, browser, Slack. `app` puts the real mark in the bar. */
export function Win({ app, title, right, children, className, tone }: { app?: AppName; title: ReactNode; right?: ReactNode; children: ReactNode; className?: string; tone?: "dark" }) {
  return <div className={cx("k-win", tone && `is-${tone}`, className)}><div className="k-bar">{app && <App n={app} s={17} />}<b>{title}</b>{right && <span>{right}</span>}</div><div className="k-body">{children}</div></div>;
}
/** One message in a Slack channel: how the client hears about things. */
export function SlackMsg({ from = "BleedAI", when = "now", children, channel }: { from?: string; when?: string; children: ReactNode; channel?: string }) {
  return <div className="k-slack">{channel && <p className="k-chan"><App n="slack" s={15} /> # {channel}</p>}<div><span className="k-sav" aria-hidden="true"><svg viewBox="0 0 20 26"><path d="M10 1C14 8 18.5 12 18.5 17a8.5 8.5 0 0 1-17 0C1.5 12 6 8 10 1z" /></svg></span><div><p><b>{from}</b> <small>{when}</small></p><div>{children}</div></div></div></div>;
}
export const Ex = ({ children = "Example" }: { children?: ReactNode }) => <p className="k-ex">{children}</p>;

/* ------------------------------------------------------------------------------------------------ buttons */
/** The one red button of a page. */
export function Go({ href, children, small, light }: { href: string; children: ReactNode; small?: boolean; light?: boolean }) {
  return <a href={href} className={cx("pp-btn", small && "is-small", light && "k-light")} data-penn-cta="">{children}<svg className="pp-arrow" viewBox="0 0 24 14" aria-hidden="true"><path d="M1.5 7h20M16 1.5 22 7l-6 5.5" /></svg></a>;
}
export const Quiet = ({ href, children }: { href: string; children: ReactNode }) => <a href={href} className="k-quiet">{children}</a>;

/* ------------------------------------------------------------------------------------------------ openings */
/**
 * Three openings on one page, so Taha can compare them. ?hero=2 shows the second. The switch is only there on a preview or a local
 * address; on bleedai.com the first one is the page. Write the winner first when it is chosen.
 */
export function Openings({ items }: { items: { name: string; node: ReactNode }[] }) {
  const [k, setK] = useState(0), [show, setShow] = useState(false);
  useEffect(() => {
    const host = window.location.hostname; if (/(^|\.)bleedai\.com$/.test(host)) return;
    setShow(true); const q = Number(new URLSearchParams(window.location.search).get("hero")); if (q >= 1 && q <= items.length) setK(q - 1);
  }, [items.length]);
  const pick = (x: number) => { setK(x); const u = new URL(window.location.href); u.searchParams.set("hero", String(x + 1)); window.history.replaceState(null, "", u); window.scrollTo({ top: 0 }); };
  return (
    <>
      <div key={k} className="k-opening">{items[k].node}</div>
      <Still />
      {show && items.length > 1 && <div className="k-switch" role="group" aria-label="Preview only: choose an opening"><span>Opening</span>{items.map((x, i) => <button key={x.name} type="button" aria-pressed={i === k} onClick={() => pick(i)}>{i + 1}<em>{x.name}</em></button>)}</div>}
    </>
  );
}
/** Words of an opening. */
export function Say({ title, sub, children, center, note }: { title: ReactNode; sub?: ReactNode; children?: ReactNode; center?: boolean; note?: ReactNode }) {
  return <div className={cx("k-say", center && "is-center")}><h1 className="pp-h1">{title}</h1>{sub && <p className="pp-sub">{sub}</p>}{children && <div className="k-acts">{children}</div>}{note && <p className="k-note">{note}</p>}</div>;
}
/**
 * The headline in the middle, living pieces around it. They light up one after the other, in the order things happen, so the eye is led
 * instead of scattered. Six pieces: three left, three right. On a phone they stand under the words, two and two.
 */
export function FloatHero({ say, bubbles, ms = 2300 }: { say: ReactNode; bubbles: { label: string; node: ReactNode }[]; ms?: number }) {
  const { ref, i, go, calm } = useLoop(bubbles.length, ms, { rest: 0 });
  return (
    <div ref={ref} className={cx("k-float", calm && "is-calm")}>
      <div className="k-float-say">{say}</div>
      {bubbles.map((b, k) => (
        <button key={b.label} type="button" className={cx("k-bub", `b${k + 1}`, !calm && k === i && "is-on")} onClick={() => go(k)} style={{ "--k": k } as CSSProperties}>
          <span className="k-blab"><i>{k + 1}</i>{b.label}</span><span className="k-bin">{b.node}</span>
        </button>
      ))}
      <div className="k-dots" role="group" aria-label="Steps">{bubbles.map((b, k) => <button key={b.label} type="button" aria-label={b.label} aria-pressed={k === i} onClick={() => go(k)} />)}</div>
    </div>
  );
}

/* ------------------------------------------------------------------------------------------------ the whole thing in one look */
/** `big` is a larger, richer picture for the tour (about 620 by 480, 340 by 300 on a phone); without it the card picture is shown larger. */
type Part = { id: string; name: string; line: string; node: ReactNode; big?: ReactNode; apps?: AppName[] };
/** Preview only: which version of the part below the opening. ?below=2 opens the second. */
export function useBelow(n: number) {
  const [v, setV] = useState(0), [show, setShow] = useState(false);
  useEffect(() => { if (/(^|\.)bleedai\.com$/.test(window.location.hostname)) return; setShow(true); const q = Number(new URLSearchParams(window.location.search).get("below")); if (q >= 1 && q <= n) setV(q - 1); }, [n]);
  const pick = (x: number) => { setV(x); const u = new URL(window.location.href); u.searchParams.set("below", String(x + 1)); window.history.replaceState(null, "", u); };
  return { v, show, pick };
}
export function BelowSwitch({ names, v, pick }: { names: string[]; v: number; pick: (x: number) => void }) {
  return <div className="k-below" role="group" aria-label="Preview only: choose a version of this part"><span>Below the opening</span>{names.map((x, i) => <button key={x} type="button" aria-pressed={i === v} onClick={() => pick(i)}>{i + 1}<em>{x}</em></button>)}</div>;
}
/**
 * Every part of the service in one look, in two versions Taha can compare on a preview (?below=2). 1: cards, each its own small living
 * picture. 2: a tour, the parts as a list and one large picture that plays through them. `extra` adds a page's own third version.
 */
export function OneLook({ title, sub, items, cols = 3, extra, first = 0 }: { title: ReactNode; sub?: ReactNode; items: Part[]; cols?: 2 | 3 | 4; extra?: { name: string; node: ReactNode }; first?: number }) {
  const names = ["Cards", "Tour", ...(extra ? [extra.name] : [])], { v, show, pick } = useBelow(names.length), k = (v + first) % names.length;
  return (
    <section className="pp-sec k-look" id="one-look">
      <div className="pp-in">
        {show && <BelowSwitch names={names} v={v} pick={pick} />}
        <Head title={title} sub={sub} center />
        {k === 0 ? <Cards items={items} cols={cols} /> : k === 1 ? <Tour items={items} /> : extra!.node}
      </div>
    </section>
  );
}
function Cards({ items, cols }: { items: Part[]; cols: number }) {
  const { ref, i, calm } = useLoop(items.length, 2400, { rest: -1 });
  return (
    <div ref={ref} className={`k-cards c${cols}`}>
      {items.map((x, k) => (
        <a key={x.id} href={`#${x.id}`} className={cx("k-card", !calm && k === i && "is-on")}>
          <div className="k-pic" aria-hidden="true">{x.node}</div>
          {x.apps && <span className="k-apps" aria-hidden="true">{x.apps.map((a) => <span key={a}><App n={a} s={20} /></span>)}</span>}
          <h3>{x.name}</h3><p>{x.line}</p>
        </a>
      ))}
    </div>
  );
}
function Tour({ items }: { items: Part[] }) {
  const { ref, i, go, calm } = useLoop(items.length, 3000, { rest: 0 }); const x = items[i];
  return (
    <div ref={ref} className="k-tour">
      <ol>{items.map((t, k) => <li key={t.id}><button type="button" aria-pressed={k === i} onClick={() => go(k)}><i>{k + 1}</i><span><b>{t.name}</b>{t.line}</span></button></li>)}</ol>
      <a href={`#${x.id}`} className="k-tstage" aria-label={`${x.name}: see how it works`}>{x.big ? <div key={x.id} className={cx("k-tbig", !calm && "k-pop")} aria-hidden="true">{x.big}</div> : <div key={x.id} className={cx("k-card is-on", !calm && "k-pop")} aria-hidden="true"><div className="k-pic">{x.node}</div></div>}<span>See how it works</span></a>
    </div>
  );
}

/* ------------------------------------------------------------------------------------------------ sections */
export function Head({ title, sub, center, children }: { title: ReactNode; sub?: ReactNode; center?: boolean; children?: ReactNode }) {
  return <div className={cx("k-head", center && "is-center")}><h2 className="pp-h2">{title}</h2>{sub && <p className="pp-sub">{sub}</p>}{children}</div>;
}
/** A room of the page. Each part of a service gets its own ground: white, paper, ink, red or sand. */
export function Room({ id, tone = "white", children, className, flush }: { id?: string; tone?: "white" | "paper" | "ink" | "red"; children: ReactNode; className?: string; flush?: boolean }) {
  return <section id={id} className={cx("k-room", `is-${tone}`, flush && "is-flush", className)}><div className="pp-in">{children}</div></section>;
}
/**
 * Taha's picture for a section: a long panel that plays the journey and a short one beside it with the detail of the step that is playing.
 * `stage` and `side` get the step. Steps are buttons, so a visitor can take over.
 */
export function Duo({ steps, ms, stage, side, flip, label }: { steps: string[]; ms?: number | number[]; stage: (i: number, calm: boolean) => ReactNode; side: (i: number, calm: boolean) => ReactNode; flip?: boolean; label: string }) {
  const { ref, i, go, calm } = useLoop(steps.length, ms ?? 3400);
  return (
    <div ref={ref} className={cx("k-duo", flip && "is-flip")}>
      <div className="k-long">
        <div className="k-steps" role="group" aria-label={label}>{steps.map((s, k) => <button key={s} type="button" aria-pressed={k === i} className={at(k, i)} onClick={() => go(k)}><i />{s}</button>)}</div>
        <div className="k-stage">{stage(i, calm)}</div>
      </div>
      <div className="k-short" aria-live="off">{side(i, calm)}</div>
    </div>
  );
}
/** Tabs that play by themselves until somebody presses one. */
export function Tabs({ items, i, go, label }: { items: ReactNode[]; i: number; go: (k: number) => void; label: string }) {
  return <div className="k-tabs" role="group" aria-label={label}>{items.map((x, k) => <button key={k} type="button" aria-pressed={k === i} onClick={() => go(k)}>{x}</button>)}</div>;
}
/** One number that stands alone, with where it comes from. */
export function One({ n, children, src }: { n: ReactNode; children: ReactNode; src?: ReactNode }) {
  return <div className="k-one"><b>{n}</b><div><p>{children}</p>{src && <small>{src}</small>}</div></div>;
}
/** The end of every page: its own free thing, asked for with one field. Carries the website over to the free page. */
export function FreeEnd({ title, sub, button, href, art, quiet }: { title: ReactNode; sub: ReactNode; button: string; href: string; art?: ReactNode; quiet?: ReactNode }) {
  const [v, setV] = useState("");
  return (
    <section className="k-room is-red k-end" id="start">
      <div className="pp-in k-endgrid">
        <div>
          <h2 className="pp-h2">{title}</h2><p className="pp-sub">{sub}</p>
          <form className="k-ask" onSubmit={(e) => { e.preventDefault(); try { if (v.trim()) sessionStorage.setItem("fb-site", v.trim().slice(0, 200)); } catch {} window.location.href = href; }}>
            <label><span>Your website</span><input value={v} onChange={(e) => setV(e.target.value)} placeholder="yourcompany.com" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} maxLength={200} /></label>
            <button type="submit" className="pp-btn is-ink">{button}</button>
          </form>
          {quiet && <p className="k-note">{quiet}</p>}
        </div>
        {art && <div className="k-endart">{art}</div>}
      </div>
    </section>
  );
}
