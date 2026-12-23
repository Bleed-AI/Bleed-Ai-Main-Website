"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import gsap from "gsap";
import InkName from "@/components/ink/InkName";
import { cleanName, drawn, tipAt, type Alphabet, type Ink } from "@/components/ink/ink";
import { TornEdge } from "@/components/paper/Pieces";
import { Logo } from "@/components/home/Logos";
import Opening from "./Opening";

/**
 * The opening of the site and its one story, "Written in", on one table. The headline stands beside an AI assistant's answer
 * that names a competitor; scrolling keeps the answer there and tells how a name gets into it. Real kinds of our work land on the table, a line is cut out of each, and each line pushes one of the
 * competitor's off the answer. Then a paper hand writes the visitor's company name in the gap, stroke by stroke. The visitor
 * can type their own name, and /?for=Name opens with that name already in the story.
 *
 * How it moves: scrolling only says WHICH beat we are on; the beat then plays at its own speed, posed 12 times a second like
 * stop motion. Everything is laid out in its finished place by the stylesheet, so without scripts, or with reduced
 * motion, the finished answer is simply there. Nothing here loads until the section is near.
 */
const BEATS = [
  { t: "A buyer asks an AI assistant who to call. It names a competitor.", s: "There is simply more about them out there to find." },
  { t: "So we write the page that answers the question.", s: "A real article on your site, built from what you know." },
  { t: "We put your founder in front of buyers every week.", s: "Researched posts, in their own words, on LinkedIn." },
  { t: "We get you onto the lists and reviews it reads.", s: "The directories, round-ups and review pages assistants quote." },
  { t: "Now it has reasons to name you.", s: "Nobody can promise what an assistant says. This is what it gets to read, and it takes a few months of steady work." },
];
const FPS = 12;
const TIP = { x: 13, y: 13, w: 560 }; // where the marker tip sits in hand.webp
const AT = [0, 0.035, 0.2, 0.385, 0.565, 0.75]; // share of the scroll where each beat starts; 0 is the opening
const LAST = AT.length - 1;

type Scene = { tl: gsap.core.Timeline; labels: number[]; ctx: gsap.Context; ink: [number, number]; sway: (w: number) => void };

/** Is there room and permission to tell the story? Otherwise the page keeps the plain, finished picture. */
const gate = () => {
  const x = window.innerWidth, y = window.innerHeight, ok = !window.matchMedia("(prefers-reduced-motion: reduce)").matches && y >= (x < 1024 ? 600 : 560), c = document.documentElement.classList;
  clearTimeout((window as unknown as { __wi?: number }).__wi); c.toggle("wi-on", ok); c.toggle("wi-short", ok && x < 1024 && y <= 860);
  return ok;
};
const KEEP = "wi-name";
const within = <T,>(p: Promise<T>, ms: number) => Promise.race([p, new Promise<never>((_, no) => setTimeout(() => no(new Error("slow")), ms))]);

export default function WrittenIn({ first, foot }: { first: Ink; foot?: ReactNode }) {
  const root = useRef<HTMLElement | null>(null);
  const stage = useRef<HTMLDivElement | null>(null);
  const [ink, setInk] = useState(first);
  const [beat, setBeat] = useState(0);
  const [value, setValue] = useState("");
  const [mine, setMine] = useState("");
  const [copied, setCopied] = useState(false);
  const [live, setLive] = useState<boolean | null>(null), [sized, setSized] = useState(0), [busy, setBusy] = useState(false), [note, setNote] = useState("");
  const inkRef = useRef(first);
  const scene = useRef<Scene | null>(null);
  const clock = useRef({ t: 0, w: 0 }); // story time, writing 0..1
  const beatRef = useRef(0);
  const still = useRef(false);
  const alpha = useRef<Alphabet | null>(null);
  const rewrite = useRef(false);

  const $ = useCallback((q: string) => stage.current?.querySelector<HTMLElement>(q) ?? null, []);

  /** Put the pen and the strokes where they are at share w of the writing. */
  const pen = useCallback((w: number) => {
    const I = inkRef.current, t = w * I.total;
    stage.current?.querySelectorAll<SVGPathElement>(".wi-gap [data-s]").forEach((p) => {
      const v = drawn(I.strokes[Number(p.dataset.s)], t);
      p.style.opacity = v > 0.002 ? "1" : "0";
      p.style.strokeDashoffset = String(1 - v);
    });
    const svg = $(".wi-gap svg.ink"), hand = $(".wi-hand"), st = stage.current;
    if (!svg || !hand || !st) return { x: 0, y: 0 };
    const b = svg.getBoundingClientRect(), s = st.getBoundingClientRect();
    const k = Math.min(b.width / (I.width + 80), b.height / I.height);
    const ox = b.left - s.left + (b.width - (I.width + 80) * k) / 2, oy = b.top - s.top + (b.height - I.height * k) / 2;
    const p = tipAt(I, t);
    return { x: ox + (p.x + 40) * k, y: oy + (p.y - I.top) * k - (p.down ? 0 : 5) };
  }, [$]);

  const placeHand = useCallback((w: number) => {
    const h = $(".wi-hand"); if (!h) return;
    const p = pen(w), f = h.offsetWidth / TIP.w;
    gsap.set(h, { x: p.x - TIP.x * f, y: p.y - TIP.y * f });
  }, [$, pen]);

  /** Lay the whole story out on one timeline from where things sit right now. */
  const build = useCallback(() => {
    const st = stage.current; if (!st) return;
    scene.current?.ctx.revert();
    const S = st.getBoundingClientRect(), labels: number[] = [];
    let tl!: gsap.core.Timeline, ink0 = 0, ink1 = 0;
    const sway = (w: number) => { placeHand(w); gsap.set(".wi-hand", { rotation: Math.sin(w * 34) * 1.6 }); };
    const ctx = gsap.context(() => {
      const rel = (el: Element) => { const r = el.getBoundingClientRect(); return { x: r.left - S.left, y: r.top - S.top, w: r.width, h: r.height }; };
      const sources = gsap.utils.toArray<HTMLElement>(".wi-src"), strips = gsap.utils.toArray<HTMLElement>(".wi-strip"), theirs = gsap.utils.toArray<HTMLElement>(".wi-theirs");
      const lines = gsap.utils.toArray<HTMLElement>(".wi-line"), top = $(".wi-sc-top"), under = $(".wi-sc-under"), sc = $(".wi-sc"), hand = $(".wi-hand"), rival = $(".wi-rival"), chat = $(".wi-chat");
      const spots = strips.map((s, i) => { const a = rel(s), b = rel(lines[i]); return { dx: b.x + b.w / 2 - (a.x + a.w / 2), dy: b.y + b.h / 2 - (a.y + a.h / 2), line: b }; });
      const off = Math.max(S.height + 260, window.innerHeight + 120), scw = sc?.offsetWidth ?? 120, sch = sc?.offsetHeight ?? 92, small = S.width < 560;
      gsap.set(sources, { y: off, rotation: (i) => [16, -14, 12][i] });
      gsap.set(strips, { autoAlpha: 0, x: (i) => spots[i].dx, y: (i) => spots[i].dy, rotation: (i) => [-3, 2.4, -1.6][i] });
      gsap.set(theirs, { autoAlpha: 1 }); gsap.set(rival, { autoAlpha: 1 });
      gsap.set(sc, { autoAlpha: 0 }); gsap.set(hand, { autoAlpha: 0 }); gsap.set(chat, { autoAlpha: 0, y: 60, rotation: 9 });
      tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
      labels.push(0);
      gsap.set(".wi-empty", { autoAlpha: 0 }); tl.to(".wi-empty", { autoAlpha: 1, duration: 0.25 }, 0.05);
      labels.push(0.4); tl.to(".wi-empty", { autoAlpha: 0, duration: 0.2 }, 0.5);
      strips.forEach((strip, i) => {
        const L = spots[i].line, t0 = labels[i + 1] + 0.05;
        // the sheet is set down; on a small table the one before makes room
        if (small && i) tl.to(sources[i - 1], { y: off, rotation: "+=12", duration: 0.4, ease: "power2.in" }, t0);
        tl.to(sources[i], { y: 0, rotation: [-3, 2.4, -1.6][i], duration: 0.62, ease: "power3.out" }, t0);
        // scissors come in from the right and cut along the line
        const y = L.y + L.h - sch * 0.57, xs = L.x + L.w - scw * 0.12, xe = L.x - scw * 0.2, c0 = t0 + 0.72, cut = 0.86;
        tl.set(sc, { autoAlpha: 1, x: xs + 150, y: y + 26, rotation: 8 }, c0 - 0.02)
          .to(sc, { x: xs, y, rotation: 0, duration: 0.2, ease: "power2.out" }, c0)
          .to(sc, { x: xe, duration: cut }, c0 + 0.2);
        for (let k = 0; k < 5; k++) {
          tl.to(top, { rotation: 15, duration: 0.085 }, c0 + 0.2 + k * 0.172).to(under, { rotation: -15, duration: 0.085 }, "<")
            .to(top, { rotation: 0, duration: 0.085 }, ">").to(under, { rotation: 0, duration: 0.085 }, "<");
        }
        const c1 = c0 + 0.2 + cut;
        tl.set(lines[i], { className: "wi-line is-cut" }, c1 - 0.08).set(strip, { autoAlpha: 1 }, c1 - 0.08)
          .to(sc, { x: xe - 180, y: y + 60, rotation: -14, duration: 0.24, ease: "power2.in" }, c1).set(sc, { autoAlpha: 0 }, c1 + 0.24)
          // the strip lifts, crosses, and lands on the answer
          .to(strip, { y: spots[i].dy - 26, rotation: 5, scale: 1.06, boxShadow: "0 16px 22px rgba(40,32,20,.22)", duration: 0.22, ease: "power2.out" }, c1 + 0.02)
          .to(strip, { x: 0, y: 0, rotation: [0.8, -0.9, 0.6][i], scale: 1, duration: 0.5, ease: "power2.inOut" }, c1 + 0.24)
          .to(strip, { boxShadow: "0 1px 1px rgba(40,32,20,.10), 0 3px 6px rgba(40,32,20,.14)", duration: 0.12 }, c1 + 0.66)
          // and knocks the competitor's line off the table
          .to(theirs[i], { x: small ? 60 : 110, y: S.height * 0.95, rotation: [38, -46, 52][i], duration: 0.62, ease: "power2.in" }, c1 + 0.6).set(theirs[i], { autoAlpha: 0 }, c1 + 1.22);
        labels.push(c1 + 0.98);
      });
      // the hand takes the competitor's name off and writes yours
      const t4 = labels[LAST - 1] + 0.1, hush = 0.45, W = 1.1 + Math.min(1.7, inkRef.current.total / 11000);
      if (small) tl.to(sources, { y: off, rotation: "+=10", duration: 0.45, stagger: 0.05, ease: "power2.in" }, t4);
      tl.to(rival, { x: small ? 90 : 170, y: S.height, rotation: 34, duration: 0.6, ease: "power2.in" }, t4).set(rival, { autoAlpha: 0 }, t4 + 0.6);
      const from = { v: 1 };
      tl.set(hand, { autoAlpha: 1 }, t4 + 0.6 + hush)
        .fromTo(from, { v: 1 }, { v: 0, duration: 0.5, ease: "power3.out", onUpdate: () => { placeHand(0); gsap.set(hand, { x: `+=${from.v * 320}`, y: `+=${from.v * 420}`, rotation: from.v * 12 }); } }, t4 + 0.6 + hush)
        .fromTo(clock.current, { w: 0 }, { w: 1, duration: W, onUpdate: () => sway(clock.current.w) }, t4 + 1.15 + hush);
      ink0 = t4 + 1.15 + hush; ink1 = ink0 + W;
      const t5 = ink1;
      tl.to(hand, { x: `+=${small ? 150 : 210}`, y: `+=${small ? 330 : 420}`, rotation: 10, duration: 0.6, ease: "power2.in" }, t5 + 0.1).set(hand, { autoAlpha: 0 }, t5 + 0.7)
        .fromTo(".wi-under", { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power2.out" }, t5 + 0.02)
        .to(chat, { autoAlpha: 1, duration: 0.05 }, t5 + 0.5).to(chat, { y: 0, rotation: 1.8, duration: 0.45, ease: "power3.out" }, t5 + 0.5);
      labels.push(t5 + 1);
    }, st);
    scene.current = { tl, labels, ctx, ink: [ink0, ink1], sway };
    clock.current.w = 0; pen(0);
    const t = labels[beatRef.current]; clock.current.t = t; tl.time(t);
    if (beatRef.current === LAST) pen(1);
  }, [$, pen, placeHand]);

  const play = useCallback((k: number) => {
    const sc = scene.current; if (!sc) return;
    const to = sc.labels[k], gap = Math.abs(to - clock.current.t), back = to < clock.current.t;
    gsap.killTweensOf(clock.current, "t");
    gsap.to(clock.current, { t: to, duration: gap / (back ? 3.4 : gap > 3.6 ? 2 : 1), ease: "none", onUpdate: () => { // paper moves in steps, the pen runs smooth
      const t = clock.current.t; sc.tl.time(Math.round(t * FPS) / FPS);
      if (t > sc.ink[0] && t < sc.ink[1]) sc.sway((t - sc.ink[0]) / (sc.ink[1] - sc.ink[0])); }, onComplete: () => { sc.tl.time(to); if (k === LAST) pen(1); } }); // the last stroke is finished, not left at the last step
  }, [pen]);

  // read ?for= once, and load the alphabet only when it is needed
  const letters = useCallback(async () => (alpha.current ??= (await import("@/components/ink/alphabet.json")).default as unknown as Alphabet), []);
  const put = useCallback(async (raw: string) => {
    const name = cleanName(raw).trim(); if (!name) return "";
    const { layInk } = await import("@/components/ink/ink");
    const next = layInk(name, await letters()); inkRef.current = next; setInk(next); setMine(name); try { sessionStorage.setItem(KEEP, name); } catch {} window.dispatchEvent(new CustomEvent("wi-name", { detail: next }));
    return name;
  }, [letters]);

  useEffect(() => {
    let p = new URLSearchParams(window.location.search).get("for");
    if (!p) try { p = sessionStorage.getItem(KEEP); } catch {}
    if (p && !/https?:|www\./i.test(p)) { setValue(cleanName(p)); put(p).catch(() => {}); }
  }, [put]);

  // a new name: with the story already told, a fresh piece of paper covers the gap and the hand writes again
  useEffect(() => {
    if (still.current || !scene.current) return;
    const again = rewrite.current; rewrite.current = false;
    beatRef.current = again ? LAST : beatRef.current; build();
    if (!again) return;
    const sc = scene.current!, hand = $(".wi-hand"), patch = $(".wi-patch");
    const start = sc.ink[0] - 0.56; clock.current.t = start; pen(0);
    gsap.set(".wi-rival", { autoAlpha: 0 });
    gsap.fromTo(patch, { autoAlpha: 1, y: -46, rotation: -7 }, { y: 0, rotation: -0.6, duration: 0.34, ease: "steps(4)", onComplete: () => { gsap.set(hand, { autoAlpha: 1 }); play(LAST); } });
  }, [ink, build, play, pen, $]);

  // the window decides which version it gets. A phone's own bars sliding away do not count as a new size
  useEffect(() => {
    setLive(gate());
    let w = window.innerWidth, h = window.innerHeight, t: ReturnType<typeof setTimeout>; const touch = window.matchMedia("(pointer: coarse)").matches;
    const onSize = () => { clearTimeout(t); t = setTimeout(() => { if (window.innerWidth === w && (touch || Math.abs(window.innerHeight - h) < 24)) return; w = window.innerWidth; h = window.innerHeight; setLive(gate()); setSized((s) => s + 1); }, 180); };
    window.addEventListener("resize", onSize); return () => { window.removeEventListener("resize", onSize); clearTimeout(t); };
  }, []);

  // scroll picks the beat
  useEffect(() => {
    const el = root.current; if (!el || live === null) return;
    still.current = !live;
    if (!live) { el.dataset.ready = "1"; beatRef.current = LAST; setBeat(LAST); return; }
    let ready = false, raf = 0;
    const which = () => {
      const r = el.getBoundingClientRect(), p = -r.top / Math.max(1, r.height - window.innerHeight);
      let k = 0; for (let i = 0; i < AT.length; i++) if (p >= AT[i]) k = i;
      return k;
    };
    const look = () => { raf = 0; if (!ready) return; const k = which(); if (k !== beatRef.current) { beatRef.current = k; setBeat(k); play(k); if (k >= 3) letters().catch(() => {}); } };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(look); };
    const drop = () => { const a = el.querySelector<HTMLElement>(".wi-open"), c = el.querySelector<HTMLElement>(".wi-say"); if (a && c && window.innerWidth < 1024) el.style.setProperty("--drop", `${Math.max(0, a.offsetHeight - c.offsetHeight + 14)}px`); };
    const start = () => { if (ready) return; ready = true; drop(); beatRef.current = which(); setBeat(beatRef.current); el.dataset.ready = "1"; build(); };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { start(); io.disconnect(); } }, { rootMargin: "900px 0px" });
    io.observe(el);
    // a shared link with a name in it tells the whole story by itself
    if (window.location.hash === "#written-in" && new URLSearchParams(window.location.search).get("for")) setTimeout(() => { if (window.scrollY < 40) window.scrollTo({ top: el.offsetTop + (el.offsetHeight - window.innerHeight) * 0.9, behavior: "instant" as ScrollBehavior }); }, 1200);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); gsap.killTweensOf(clock.current); scene.current?.ctx.revert(); scene.current = null; };
  }, [build, play, letters, live, sized]);

  const jump = () => { // someone tabs into the form early: take them to the end of the story
    const el = root.current; if (!el || still.current || beatRef.current === LAST) return;
    window.scrollTo({ top: el.offsetTop + (el.offsetHeight - window.innerHeight) * 0.9, behavior: "instant" as ScrollBehavior });
  };
  const submit = async (e: FormEvent) => {
    e.preventDefault(); if (busy) return;
    if (!cleanName(value).trim()) { setNote("Type your company name first."); document.getElementById("wi-name")?.focus(); return; }
    setNote(""); setCopied(false); setBusy(true); rewrite.current = true;
    try { await within(put(value), 9000); } catch { rewrite.current = false; setNote("That did not load. Press it once more."); return; } finally { setBusy(false); }
    (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "wrote_name_in");
  };
  const copy = async () => {
    const url = `${window.location.origin}/?for=${encodeURIComponent(mine)}#written-in`;
    try { await navigator.clipboard.writeText(url); setCopied(true); } catch { window.prompt("Copy this link", url); }
  };
  const go = (share: number) => { const el = root.current; if (el) window.scrollTo({ top: el.offsetTop + (el.offsetHeight - window.innerHeight) * share, behavior: "smooth" }); };
  const who = mine || "Your company";

  return (
    <section ref={root} id="written-in" className="wi pp-tone-paper" data-beat={beat} data-penn="written">
      <div className="wi-stick">
        <div className="pp-in wi-grid">
          <div className="wi-first" onFocus={() => { if (beatRef.current && !still.current) window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }); }}>
            <Opening who={mine} onNext={() => { if (still.current) document.querySelector(".wi-say")?.scrollIntoView(); else go(0.12); document.querySelector<HTMLElement>(".wi-say h2")?.focus({ preventScroll: true }); }} />
          </div>
          <div className="wi-say">
            <h2 className="pp-h2" tabIndex={-1}>How a name gets into the answer.</h2>
            <ol className="wi-caps">
              {BEATS.map((b, i) => (
                <li key={b.t} data-on={i === beat - 1 ? "1" : "0"}>
                  <p className="wi-t">{b.t}</p>
                  <p className="wi-s">{b.s}</p>
                </li>
              ))}
            </ol>
          </div>

          <form className="wi-form" onSubmit={submit} noValidate onFocus={() => { jump(); letters().catch(() => {}); }}>
            <label htmlFor="wi-name">See your own name written in</label>
            <div className="wi-row">
              <input id="wi-name" className="pp-input" value={value} onChange={(e) => { const v = cleanName(e.target.value); setValue(v); setNote(e.target.value.length > 25 ? "Up to 26 letters fit on the paper." : v === e.target.value ? "" : "The pen writes Latin letters and numbers."); }} aria-describedby="wi-note" placeholder="Your company" autoComplete="organization" maxLength={26} enterKeyHint="go" />
              <button type="submit" className="pp-btn is-ink" aria-busy={busy}>{busy ? "Writing" : "Write it"}</button>
            </div>
            <div className="wi-next" id="wi-note" aria-live="polite">
              {note ? <span className="pp-small">{note}</span> : mine ? (
                <>
                  <span className="sr-only">{mine} is written into the example answer.</span>
                  <a className="pp-link" href={`/free-build/?for=${encodeURIComponent(mine)}`}>Get {mine}&apos;s first build free</a>
                  <button type="button" className="wi-copy" onClick={copy}>{copied ? "Link copied" : "Copy this with your name in it"}</button>
                </>
              ) : <span className="pp-small">Nothing is saved or sent. An example, not a promise.</span>}
            </div>
          </form>

          <div ref={stage} className="wi-stage" aria-hidden="true">
            <p className="wi-empty">Nothing about you here yet.</p>
            <div className="wi-src wi-a">
              <div className="wi-site"><i />yoursite.com/guide</div>
              <p className="wi-big">Choosing one without regrets</p>
              <p>Most buyers compare three quotes and take the one in the middle.</p>
              <p className="wi-line"><span>What it costs, and how to choose</span></p>
              <p>Prices move with three things. We list all three, with the numbers we see each month.</p>
            </div>
            <div className="wi-src wi-l">
              <div className="wi-who"><b /><span><strong>Your founder</strong>Founder at {who}</span></div>
              <p>A customer showed me the contract they nearly signed.</p>
              <p className="wi-line"><span>The one question to ask before you sign</span></p>
              <p>Theirs should have been: who keeps the data if we leave?</p>
              <div className="wi-re"><i /><i /><i />Comment · Repost · Send</div>
            </div>
            <div className="wi-src wi-d">
              <p className="wi-big">The best teams for the job, reviewed</p>
              <div className="wi-rank"><b>1</b><u /></div>
              <div className="wi-rank"><b>2</b><p className="wi-line"><span>{who}, reviewed</span></p></div>
              <div className="wi-rank"><b>3</b><u /></div>
              <div className="wi-rank"><b>4</b><u style={{ width: "46%" }} /></div>
            </div>

            <div className="wi-answer">
              <div className="pp-win-bar">{(["chatgpt", "claude", "perplexity", "google"] as const).map((k) => <Logo key={k} k={k} eager className="h-[22px] w-[22px]" />)}<span className="pp-ex">Example</span></div>
              <div className="wi-body">
                <div className="pp-ask">We need help. Who should we call?</div>
                <p className="wi-call">I&apos;d call</p>
                <div className="wi-gap">
                  <span className="wi-patch" />
                  <InkName ink={ink} id="wi-ink" />
                  <svg className="wi-under" viewBox="0 0 300 10" preserveAspectRatio="none"><path d="M3 6.5C60 3.6 130 4.2 180 5.2 226 6 262 5 297 3.4" /></svg>
                  <span className="wi-rival">A competitor</span>
                </div>
                <p className="wi-because">Here&apos;s why:</p>
                <ol className="wi-why">
                  <li><span className="wi-theirs">Their buying guide</span><span className="wi-strip wi-s1">What it costs, and how to choose</span></li>
                  <li><span className="wi-theirs">Their founder&apos;s posts</span><span className="wi-strip wi-s2">The one question to ask before you sign</span></li>
                  <li><span className="wi-theirs">Two best-of lists</span><span className="wi-strip wi-s3"><span>{who}, reviewed</span></span></li>
                </ol>
              </div>
            </div>

            <div className="wi-chat"><p>Who should we talk to about this?</p><p>{who}.</p></div>
            <div className="wi-sc">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="wi-sc-under" src="/images/paper/scissor-under.webp" alt="" width={420} height={322} loading="lazy" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="wi-sc-top" src="/images/paper/scissor-top.webp" alt="" width={420} height={322} loading="lazy" />
            </div>
            <div className="wi-hand">
              <svg viewBox="0 0 560 578" className="wi-sleeve"><path d="M334 572L556 494L3140 3490L2770 3490Z" /></svg>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/paper/hand.webp" alt="" width={560} height={578} loading="lazy" />
            </div>
          </div>
        </div>
        {foot && <div className="wi-foot">{foot}</div>}
      </div>
      <TornEdge tone="paper" side="bottom" seed={15} />
    </section>
  );
}
