"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { App, Face, Tick, useLoop, type AppName } from "../kit";
import type { StartId } from "./starts";

/* eslint-disable @next/next/no-img-element */
/** What they would get, as a picture that plays. It takes the visitor's own answers, so it becomes theirs while they type. */
export type Answers = Record<string, string>;
type P = { a: Answers; host: string };

function Out({ a, host }: P) {
  const { ref, i, calm } = useLoop(3, [2200, 2200, 3600]); const s = calm ? 2 : i;
  return (
    <div className="fs-p fs-out" ref={ref}>
      <p className="fs-big"><b>1,500</b><span>people at most{a.who ? <>: <em key={a.who} className="k-pop">{a.who}</em></> : ", all of them your kind of buyer"}</span></p>
      <div className="fs-w fs-mail"><p className="fs-bar"><App n="gmail" s={18} /><b>night shift, Grove City</b><span>{host || "for you"}</span></p><p>Dana, eleven night shift jobs went up for Grove City in nine days.</p><p>Want the plan we used in Columbus?</p></div>
      <div className={`fs-w fs-back ${s > 0 ? "in" : ""}`}><Face name="Dana Whitlock" s={40} /><p>Sure, send it. Thursday works.</p></div>
      <div className={`fs-chip ${s > 1 ? "in" : ""}`}><App n="gcal" s={26} /><b>Call with Dana</b><span>Thu, 2:30</span></div>
    </div>
  );
}

const LEADS: Record<string, AppName> = { "My inbox": "gmail", "A Slack channel": "slack" };
function Magnet({ a, host }: P) {
  const { ref, i, calm } = useLoop(4, [1500, 1500, 1800, 3400]); const s = calm ? 3 : i, page = a.kind === "A landing page";
  const title = a.asked || "What does it cost?";
  return (
    <div className="fs-p fs-app" ref={ref}>
      <div className="fs-w"><p className="fs-bar is-web"><i /><i /><i /><span>{host || "yourcompany.com"}{page ? "/start" : "/check"}</span></p>
        <div className="fs-app-in">
          <h4 key={title} className="k-up">{title}</h4>
          {page ? <><p>An honest answer, in two minutes. No call needed.</p><ul>{["What you get", "What it takes", "What it costs"].map((x) => <li key={x}><Tick s={16} />{x}</li>)}</ul></>
            : <><p className="fs-lab">People on your team <b>{[12, 24, 38, 38][s]}</b></p><div className="fs-slide"><i style={{ transform: `scaleX(${[0.2, 0.42, 0.66, 0.66][s]})` }} /><u style={{ transform: `translateX(${[20, 42, 66, 66][s]}%)` }} /></div><p className="fs-sum"><b>${["3,600", "7,200", "11,400", "11,400"][s]}</b> a month</p></>}
          <p className="fs-get"><span>dana@brindlewood.com</span><b>{page ? "Get the answer" : "Send me my number"}</b></p>
        </div>
      </div>
      <div className={`fs-w fs-back ${s > 2 ? "in" : ""}`}><App n={LEADS[a.leads] ?? "gmail"} s={34} /><p><b>New lead: Dana Whitlock</b>{page ? "asked for the answer" : "38 people, $11,400 a month"}</p></div>
    </div>
  );
}

function Week({ a, host }: P) {
  const { ref, i, go, calm } = useLoop(3, 3000, { rest: 0 }); const page = a.whose === "Our company page";
  const say = (a.wrong || "They think cheap is cheaper").replace(/[.\s]+$/, "");
  const POSTS: { d: string; t: string; pic: ReactNode }[] = [
    { d: "Mon", t: "I hear this in every first meeting.", pic: <p className="is-red">“{say}.”</p> },
    { d: "Wed", t: "Three questions to ask before you sign anything.", pic: <ol className="is-white"><li>Who does the work?</li><li>What happens when it’s late?</li><li>Can I talk to a customer?</li></ol> },
    { d: "Fri", t: "We lost a deal last month. Here’s what I’d do now.", pic: <p className="is-ink">“I answered three days later.”</p> },
  ];
  return (
    <div className="fs-p fs-week" ref={ref}>
      <div className="fs-days">{["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => { const k = POSTS.findIndex((x) => x.d === d); return k < 0 ? <span key={d}>{d}</span> : <button key={d} type="button" aria-pressed={k === i} aria-label={`Show the post for ${d}`} onClick={() => go(k)}>{d}<App n="linkedin" s={18} /></button>; })}</div>
      <div className="fs-w fs-post" key={i}><p className="fs-by"><span className={page ? "is-co" : ""}>{page ? (host[0] || "c").toUpperCase() : "You"}</span><b>{page ? host || "Your company" : "You"}</b><App n="linkedin" s={20} /></p><p>{POSTS[i].t}</p><div className={calm ? "fs-art" : "fs-art k-pop"}>{POSTS[i].pic}</div></div>
    </div>
  );
}

function Film() {
  const v = useRef<HTMLVideoElement>(null), box = useRef<HTMLDivElement>(null), held = useRef(false); const [on, setOn] = useState(false);
  useEffect(() => {
    held.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = box.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { const x = v.current; if (!x) return; if (e.isIntersecting && !held.current) x.play().catch(() => {}); else x.pause(); }, { threshold: 0.3 });
    io.observe(el); return () => io.disconnect();
  }, []);
  const press = () => { const x = v.current; if (!x) return; if (x.paused) { held.current = false; x.play().catch(() => {}); } else { held.current = true; x.pause(); } };
  return (
    <div className="fs-p fs-film" ref={box}>
      <video ref={v} muted loop playsInline preload="metadata" poster="/images/sprint-home/tap-the-song.webp" src="/images/sprint-home/tap-the-song-loop.mp4" width={540} height={675} onPlay={() => setOn(true)} onPause={() => setOn(false)} aria-label="Our film: knock a song on your desk, they won’t get it" />
      <div><ol><li><Tick s={18} />Script</li><li><Tick s={18} />Drawing</li><li><Tick s={18} />Voice</li><li><Tick s={18} />Cut</li></ol><p>One of our own. Yours says what you want to say.</p><button type="button" onClick={press}>{on ? "Stop" : "Play"}</button></div>
    </div>
  );
}

/* Real: src/content/boards/managed-it-providers.json, 48 answers, 20 and 22 December 2026. */
const NAMED: [string, number][] = [["Dataprise", 28], ["Ntiva", 28], ["Thrive", 25]];
function Ai({ a, host }: P) {
  const { ref, i, calm } = useLoop(2, [1400, 5000]); const on = calm || i > 0, own = a.question && a.question !== "You choose the question";
  const rival = a.rival && !/^(No idea|I’ll tell you)/.test(a.rival) ? a.rival : "";
  return (
    <div className="fs-p fs-ai" ref={ref}>
      <p className="fs-q"><span>{own ? a.question : "Which managed IT provider should a company like ours use?"}</span></p>
      <p className="fs-four">{(["chatgpt", "claude", "perplexity", "google"] as AppName[]).map((n) => <App key={n} n={n} s={30} />)}<span>{own ? "We’ll ask all four" : "All four answered"}</span></p>
      <ol>
        {own ? <><li key={rival || "r"} className={rival ? "k-pop" : ""}><b>{rival || "The one everybody knows?"}</b><em>{rival ? "your bet" : "we count"}</em></li><li><b>One you’ve never heard of?</b><em>we count</em></li><li><b>A company half your size?</b><em>we count</em></li></> : NAMED.map(([n, t]) => <li key={n}><i style={{ transform: `scaleX(${on ? t / 48 : 0.04})` }} /><b>{n}</b><em>{t} of 48</em></li>)}
        <li className="is-you"><b>{host || "Your company"}</b><em>?</em></li>
      </ol>
      <p className="fs-src">{own ? "You see every name, and an article for the biggest gap." : "A real count, December 2026. Yours comes with an article."}</p>
    </div>
  );
}

function Any({ host }: P) {
  return (
    <div className="fs-p fs-any">
      <img src="/images/rb/about/taha-cut.webp" width={640} height={860} alt="Taha Anwar" />
      <div><p className="fs-bub">Let me read {host ? <b key={host} className="k-pop">{host}</b> : "your site"} first. Then I’ll pick the one that helps you soonest.</p><p className="fs-me"><b>Taha Anwar</b>Founder and engineer</p></div>
    </div>
  );
}
export default function Pic({ id, ...p }: P & { id: StartId }) {
  return id === "outbound" ? <Out {...p} /> : id === "inbound" ? <Magnet {...p} /> : id === "linkedin" ? <Week {...p} /> : id === "film" ? <Film /> : id === "ai" ? <Ai {...p} /> : <Any {...p} />;
}
