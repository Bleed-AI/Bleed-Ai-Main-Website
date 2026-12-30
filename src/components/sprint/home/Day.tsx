"use client";

import { useEffect, useRef, useState } from "react";
import { css, Person, useName, useScene, You, type Look } from "./kit";

/**
 * The four ways, as one buyer's Tuesday: one stage, one clock. On a laptop the stage stands still and the scroll moves the clock.
 * On a phone (and with reduced motion) the four times are buttons, and the day plays through once by itself.
 * Ruth and everything she sees is made up, and says so. Never give her the trade or the town of a client (ROUND-2 rule 3).
 */
const STOPS = [
  { m: 9 * 60 + 4, way: "Outbound", title: "She answers an email.", line: "One of forty that morning, and the only one written for her.", href: "/outbound/", link: "How we do outbound" },
  { m: 12 * 60 + 30, way: "Authority", title: "She stops scrolling.", line: "Your founder has something to say, and it's worth lunch.", href: "/linkedin-authority/", link: "How we make you the known name" },
  { m: 15 * 60 + 10, way: "AI visibility", title: "She asks ChatGPT, and there you are again.", line: "Nobody can promise what it says. We write the pages it reads, and check.", href: "/get-recommended-by-ai/", link: "How AI picks its names" },
  { m: 15 * 60 + 12, way: "Inbound", title: "She gives you her email.", line: "Your page answered her question before it asked for anything.", href: "/inbound-engine/", link: "How we turn visits into leads" },
];
const say = (m: number) => `${((Math.floor(m / 60) + 11) % 12) + 1}:${String(m % 60).padStart(2, "0")}`;
const DWELL = [5600, 5200, 5000];

/** The red clock. It runs to the next time instead of jumping. */
function Clock({ to, still }: { to: number; still: boolean }) {
  const [m, setM] = useState(to);
  const at = useRef(to);
  useEffect(() => {
    if (still || at.current === to) { at.current = to; setM(to); return; }
    const from = at.current;
    let k = 0;
    const t = setInterval(() => {
      k += 1;
      const v = k >= 11 ? to : Math.round(from + (to - from) * (1 - Math.pow(1 - k / 11, 2)));
      at.current = v;
      setM(v);
      if (k >= 11) clearInterval(t);
    }, 55);
    return () => clearInterval(t);
  }, [to, still]);
  return <span className="sh-clock" aria-hidden="true">{say(m)}</span>;
}

const JUNK = [["Growth Team", "10x your pipeline this quarter"], ["Mark S.", "Quick question"], ["Mark S.", "Re: Quick question"], ["SalesBoost", "Ruth, are you the right person?"], ["Mark S.", "Just bumping this"], ["Webinar Desk", "Last chance to save your seat"]];
const row = (r: string[], i: number) => <div key={i} className="sh-row junk" style={css({ "--i": i })}><b>{r[0]}</b><span>{r[1]}</span></div>;
function Inbox() {
  const ref = useRef<HTMLDivElement>(null);
  const { step } = useScene(ref, [300, 220, 520, 420]);
  return (
    <div ref={ref} className={`sh-inbox s${step}`} role="img" aria-label="An inbox. The junk slides off and one short, personal email stays open.">
      <div className="pp-win-bar"><i /><i /><i /><b>Ruth&apos;s inbox</b><span className="pp-ex">Example</span></div>
      <div className="sh-rows">
        {JUNK.slice(0, 3).map((r, i) => row(r, i))}
        <div className="sh-row mine">
          <b>Leo at <You /></b><span className="sh-subj">the quote I asked for on Tuesday</span>
          <p>Hi Ruth, I asked for a quote on your site on Tuesday and heard back on Friday. How many people wait that long?</p>
          <p className="sh-ans">Honestly? No idea. Can you show me?</p>
        </div>
        {JUNK.slice(3).map((r, i) => row(r, i + 3))}
      </div>
    </div>
  );
}

function Feed() {
  const ref = useRef<HTMLDivElement>(null), vid = useRef<HTMLVideoElement>(null);
  const { step, on, still } = useScene(ref, [150, 260, 260, 500]);
  useEffect(() => {
    const v = vid.current;
    if (!v || still) return;
    if (on && step >= 3) v.play().catch(() => {});
    else v.pause();
  }, [on, step, still]);
  return (
    <div ref={ref} className="sh-phone" role="img" aria-label="A phone. Ruth scrolls past grey posts and stops at a founder's short animated film.">
      <div className="sh-screen">
        <div className="sh-feed" style={css({ "--s": Math.min(step, 3) })}>
          {[0, 1, 2].map((k) => <div key={k} className="sh-dull"><span><i /><u /></span><p /><p /><p />{k !== 1 && <em />}</div>)}
          <div className="sh-live">
            <span><i>L</i><b>Leo Marsh<small>Founder, <You /> · Example</small></b></span>
            <p>Say no in March. Not in October.</p>
            <video ref={vid} src="/images/sprint-home/circle-back-loop.mp4" poster="/images/sprint-home/circle-back.webp" muted loop playsInline preload="none" width={576} height={720} />
          </div>
        </div>
      </div>
      <span className={`sh-thumb ${step >= 3 ? "is-stop" : ""}`} aria-hidden="true" />
    </div>
  );
}

const Mark = ({ s, a = "" }: { s: string; a?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={`/images/brand/${s}.png`} alt={a} width={22} height={22} />
);
function Ask() {
  const ref = useRef<HTMLDivElement>(null);
  const { step } = useScene(ref, [50, 500, 80, 80, 250, 500]);
  return (
    <div ref={ref} className={`sh-ask s${step}`} role="img" aria-label="Ruth asks ChatGPT who to use. It lists three names, and the last one is yours.">
      <div className="sh-q"><span>What should a cleaning company use to answer quote requests faster?</span></div>
      <div className="sh-a">
        <Mark s="chatgpt" />
        <div>
          <p>Three come up most:</p>
          <ol><li><i style={{ width: "46%" }} /></li><li><i style={{ width: "58%" }} /></li><li className="is-you"><b><You /></b><span>They publish what a slow quote costs.</span></li></ol>
        </div>
      </div>
      <div className="sh-four"><Mark s="chatgpt" a="ChatGPT" /><Mark s="claude" a="Claude" /><Mark s="perplexity" a="Perplexity" /><Mark s="google" a="Google" /><span>We ask all four, every month.</span><span className="pp-ex">Example</span></div>
    </div>
  );
}

function Site() {
  const ref = useRef<HTMLDivElement>(null);
  const { step } = useScene(ref, [250, 200, 200, 200, 350, 350]);
  const n = [3, 5, 8, 11, 14][Math.min(step, 4)];
  return (
    <div ref={ref} className={`sh-site s${step}`} role="img" aria-label="Your page. Ruth moves a slider, sees what slow quotes cost her, and leaves her email.">
      <div className="pp-win-bar"><i /><i /><i /><b><You />, your page</b><span className="pp-ex">Example</span></div>
      <div className="sh-site-b">
        <h4>What does a slow quote cost you?</h4>
        <label><span>Quotes lost a month</span><b>{n}</b></label>
        <div className="sh-range"><i style={{ width: `${(n / 18) * 100}%` }} /><u style={{ left: `${(n / 18) * 100}%` }} /></div>
        <div className="sh-cost"><span>At $600 a contract</span><b>${(n * 600).toLocaleString("en-US")}</b></div>
        <div className="sh-mail"><span>{step >= 5 ? "ruth@brightfloors.example" : "Send me the full sheet"}</span><em>{step >= 6 ? "Sent" : "Send"}</em></div>
      </div>
      <div className="sh-lead"><b>New lead</b>Ruth, 14 quotes lost a month <small>Example</small></div>
    </div>
  );
}
const SCENES = [Inbox, Feed, Ask, Site];

/** She keeps a straight face until the thing written for her opens; the big smile is saved for 3:12. At 12:30 on a laptop the thumb is hers. */
/** Ruth, cut from the same paper. She watches over the edge of whatever she is looking at, and it gets to her a moment later. */
const MOOD: { before: Look; after: Look }[] = [
  { before: { face: "flat" }, after: { face: "calm" } },
  { before: { face: "flat" }, after: { face: "wow" } },
  { before: { face: "flat" }, after: { face: "calm", arms: "point" } },
  { before: { face: "calm" }, after: { face: "smile", arms: "up" } },
];
function Ruth({ i, still, seen }: { i: number; still: boolean; seen: boolean }) {
  const [late, setLate] = useState(still);
  useEffect(() => {
    setLate(still);
    if (still || !seen) return;
    const t = setTimeout(() => setLate(true), 1500);
    return () => clearTimeout(t);
  }, [i, still, seen]);
  const look = late ? MOOD[i].after : MOOD[i].before;
  return <span className={`sh-ruth ${late ? "is-late" : ""}`} aria-hidden="true"><Person hair="bob" hairTone="#3A2A22" tone="#C99F78" top="#C4161C" {...look} /></span>;
}

export default function Day() {
  const wrap = useRef<HTMLDivElement>(null), stage = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [pin, setPin] = useState(false);
  const [still, setStill] = useState(false);
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const typed = useName("");

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)"), big = window.matchMedia("(min-width: 1024px) and (min-height: 700px)");
    const set = () => { setStill(calm.matches); setPin(big.matches && !calm.matches); };
    set();
    calm.addEventListener("change", set);
    big.addEventListener("change", set);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    if (stage.current) io.observe(stage.current);
    return () => { calm.removeEventListener("change", set); big.removeEventListener("change", set); io.disconnect(); };
  }, []);

  // laptop: the scroll is the clock
  useEffect(() => {
    if (!pin) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect(), way = r.height - (window.innerHeight - 58);
      setI(Math.max(0, Math.min(3, Math.floor(((58 - r.top) / way) * 4))));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, [pin]);

  // phone: it plays through once, until somebody presses a time
  useEffect(() => {
    if (pin || still || !auto || !seen || i >= 3) return;
    const t = setTimeout(() => setI((n) => n + 1), DWELL[i]);
    return () => clearTimeout(t);
  }, [pin, still, auto, seen, i]);

  const go = (k: number) => {
    setAuto(false);
    if (!pin) return setI(k);
    const el = wrap.current!;
    const r = el.getBoundingClientRect(), way = r.height - (window.innerHeight - 58);
    window.scrollTo({ top: window.scrollY + r.top - 58 + way * ((k + 0.4) / 4), behavior: "smooth" });
  };
  const Scene = SCENES[i];
  return (
    <section id="services" className="pp-sec sh-day">
      <div className="pp-in">
        <h2 className="pp-h2 sh-big2">At 9:04 on Tuesday, Ruth has never heard of {typed || "you"}</h2>
        <p className="pp-sub">She runs a commercial cleaning company. We made her up. By 3:12 she knows your name.</p>
      </div>
      <div ref={wrap} className={`sh-pin ${pin ? "is-pin" : ""}`}>
        <div className="sh-pin-in pp-in">
          <div className="sh-day-w">
            <Clock to={STOPS[i].m} still={still} />
            <div className="sh-ruth-phone"><Ruth i={i} still={still} seen={seen} /></div>
            <div className="sh-stack">
              {STOPS.map((s, k) => (
                <div key={s.way} className={k === i ? "is-on" : ""} aria-hidden={k !== i} inert={k !== i}>
                  <p className="sh-way">{s.way}</p>
                  <h3>{s.title}</h3>
                  <p>{s.line}</p>
                  <a className="pp-link" href={s.href}>{s.link}</a>
                </div>
              ))}
            </div>
            <div className="sh-stops" role="group" aria-label="Four times in Ruth's day">
              {STOPS.map((s, k) => <button key={s.m} type="button" aria-pressed={k === i} aria-label={`${say(s.m)}, ${s.way}`} className={k < i ? "is-past" : ""} onClick={() => go(k)}>{say(s.m)}</button>)}
            </div>
          </div>
          <div ref={stage} className="sh-stage"><div className={`sh-ruth-desk d${i}`}><Ruth i={i} still={still} seen={seen} /></div><div key={i} className="sh-stage-in"><Scene /></div></div>
        </div>
      </div>
    </section>
  );
}
