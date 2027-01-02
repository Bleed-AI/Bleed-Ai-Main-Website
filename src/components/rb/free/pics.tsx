"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { App, Face, Tick, useLoop, type AppName } from "../kit";
import type { StartId } from "./starts";

/* eslint-disable @next/next/no-img-element */
/**
 * What a start looks like, as a picture that plays. Samples are made for OTHER companies and say so on the picture; the visitor's own
 * answers stand beside them as raw material, never as finished words under their name (panel of 2 January).
 */
export type Answers = Record<string, string>;
type P = { a: Answers; host: string };
/** Outside the components on purpose: a new list on every render would start the clock again with each letter somebody types. */
const MS = { out: [2200, 2200, 3600], app: [1700, 2400, 2600, 2600, 4600], ai: [1400, 5000] };
const Tag = ({ children }: { children: ReactNode }) => <p className="fs-tag">{children}</p>;

function Out({ a }: P) {
  const { ref, i, calm } = useLoop(3, MS.out); const s = calm ? 2 : i;
  return (
    <div className="fs-p fs-out" ref={ref}>
      <div className="fs-big"><p><b>1,500</b><span>people at most{a.who && <>: <em key={a.who} className="k-pop">{a.who}</em></>}</span></p></div>
      <div className="fs-w fs-mail"><Tag>Example for a staffing company</Tag><p className="fs-bar"><App n="gmail" s={18} /><b>night shift, Grove City</b></p><p>Dana, eleven night shift jobs went up for Grove City in nine days.</p><p>Want the plan we used in Columbus?</p></div>
      <div className={`fs-w fs-back ${s > 0 ? "in" : ""}`}><Face name="Dana Whitlock" s={40} /><p>Sure, send it. Thursday works.</p></div>
      <div className={`fs-chip ${s > 1 ? "in" : ""}`}><App n="gcal" s={26} /><b>Call with Dana</b><span>Thu, 2:30</span></div>
    </div>
  );
}

/* An app that reads a picture, for a repair company that is made up. What it does after the answer is HOLDS.inbound in ../offers.ts. */
const AFTER = ["Asks their name", "Adds them to your newsletter", "Shows what you sell"];
function Collects({ a }: P) {
  const { ref, i, go, calm } = useLoop(5, MS.app, { rest: 4 }); const page = a.kind === "A landing page", slack = a.leads === "A Slack channel", n = i - 2;
  return (
    <div className="fs-p fs-app" ref={ref}>
      <div className="fs-w"><Tag>Example for a repair company</Tag><p className="fs-bar is-web"><i /><i /><i /><span>{page ? "a page on their site" : "a small app on their site"}</span></p>
        {page ? <div className="fs-page"><p className="fs-h4">Your cold room, checked before the heat.</p><ul>{["40 minutes, both rooms", "A list of what to fix first", "Photos, so you see it too"].map((x) => <li key={x}><Tick s={16} />{x}</li>)}</ul></div>
          : <div className="fs-read"><div className={`fs-plate ${i > 0 || calm ? "is-read" : ""}`} aria-label="A photo of a machine label"><div><b>COMPRESSOR</b><span>MODEL CR-420</span><span>SERIAL 0098 112</span><span>CHARGE 3.2 KG</span></div><i /></div>
            <div className="fs-means"><p>Snap the label. AI tells you what it means.</p>{i > 0 || calm ? <ul className={calm ? "" : "k-up"}><li>From 2011</li><li>That gas is getting hard to buy</li><li><b>Replace it by spring</b></li></ul> : <p className="is-wait">Reading your photo</p>}</div></div>}
      </div>
      <div className="fs-after">
        <ol>{AFTER.map((x, k) => <li key={x}><button type="button" aria-pressed={k === n} className={calm || k < n ? "done" : k === n ? "on" : ""} onClick={() => go(k + 2)}><i>{calm || k < n ? <Tick s={13} /> : k + 1}</i>{x}</button></li>)}</ol>
        <div key={Math.max(n, 0)} className={calm || n < 0 ? "fs-then1" : "fs-then1 k-up"}>{n < 1 ? <p className="fs-get"><span>priya@norrland.example</span><b>{page ? "Pick a morning" : "Send me the answer"}</b></p> : n === 1 ? <p className="fs-new"><App n={slack ? "slack" : "gmail"} s={30} /><span><b>New name: Priya Raman</b>On your newsletter from Tuesday</span></p> : <p className="fs-new"><span><b>The spring check</b>40 minutes</span><b className="is-btn">Pick a morning</b></p>}</div>
      </div>
      {a.asked && <p className="fs-yours k-pop" key={a.asked}><b>Yours answers:</b> “{a.asked}”</p>}
    </div>
  );
}

/* An advisory firm in Copenhagen, made up. Three posts and five comments, as in offers.ts HOLDS.authority. */
const WEEK: { d: string; n: string; post?: string[]; on?: { who: string; tone: number; t: string; us: string }[] }[] = [
  { d: "Mon", n: "Post", post: ["A client rang on a Sunday. He’d signed a ten year lease that morning and wanted to know if it was a good idea.", "It wasn’t. We spent six weeks getting a way out of it.", "Now the first thing I ask a new client is what they’re about to sign."] },
  { d: "Tue", n: "2 comments", on: [{ who: "Marcus Oyelaran", tone: 1, t: "We lost two good people to a bigger firm this month.", us: "Same here last spring. We asked the ones who stayed what would make them leave. One answer was the parking." }] },
  { d: "Wed", n: "Post", post: ["I turned down our biggest enquiry of the autumn.", "They wanted a report that said yes. I offered one that might say no.", "In November their finance lead called with a different question."] },
  { d: "Thu", n: "3 comments", on: [{ who: "Priya Raman", tone: 3, t: "Does anybody read a quarterly report to the end?", us: "We cut ours to one page and put the bad news first. Two clients wrote back. That had never happened." }] },
  { d: "Fri", n: "Post", post: ["Before I look at a single number, I ask three things.", "Who made it, and when were they told to? Which customer left last year? What did the meeting go quiet about?", "The third one is usually the report."] },
];
function Week({ a }: P) {
  const { ref, i, go, calm } = useLoop(5, 4200, { rest: 0 }), w = WEEK[i];
  const Signe = () => <p className="fs-by"><Face name="Signe Lauritsen" s={38} tone={2} /><span><b>Signe Lauritsen</b>Runs a 12 person advisory firm, Copenhagen</span><App n="linkedin" s={20} /></p>;
  return (
    <div className="fs-p fs-week" ref={ref}>
      <div className="fs-days" role="group" aria-label="The week">{WEEK.map((d, k) => <button key={d.d} type="button" aria-pressed={k === i} onClick={() => go(k)}><b>{d.d}</b>{d.n}</button>)}</div>
      <div className="fs-w fs-post"><Tag>Example for an advisory firm</Tag><div key={i} className={calm ? "" : "k-up"}>
        {w.post ? <><Signe />{w.post.map((t) => <p key={t}>{t}</p>)}</> : w.on!.map((c) => <div key={c.who}><p className="fs-by"><Face name={c.who} s={38} tone={c.tone} /><span><b>{c.who}</b>A post her buyers read</span><App n="linkedin" s={20} /></p><p>{c.t}</p><div className="fs-re"><Face name="Signe Lauritsen" s={32} tone={2} /><p><b>Signe Lauritsen</b>{c.us}</p></div></div>)}
      </div></div>
      {a.wrong && <p className="fs-yours k-pop" key={a.wrong}><b>You said:</b> “{a.wrong.replace(/[.\s]+$/, "")}.” <span>We ask you about it first, then we write.</span></p>}
    </div>
  );
}

function Film() {
  const v = useRef<HTMLVideoElement>(null), box = useRef<HTMLDivElement>(null), held = useRef(false), seen = useRef(false); const [on, setOn] = useState(false);
  useEffect(() => {
    const still = () => document.documentElement.dataset.still === "1";
    held.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = box.current; if (!el) return;
    const turn = () => { const x = v.current; if (!x) return; if (seen.current && !held.current && !still()) x.play().catch(() => {}); else x.pause(); };
    const io = new IntersectionObserver(([e]) => { seen.current = e.isIntersecting; turn(); }, { threshold: 0.3 });
    io.observe(el); window.addEventListener("rb-still", turn); return () => { io.disconnect(); window.removeEventListener("rb-still", turn); };
  }, []);
  const press = () => { const x = v.current; if (!x) return; if (x.paused) { held.current = false; x.play().catch(() => {}); } else { held.current = true; x.pause(); } };
  return (
    <div className="fs-p fs-film" ref={box}>
      <video ref={v} muted loop playsInline preload="metadata" poster="/images/sprint-home/tap-the-song.webp" src="/images/sprint-home/tap-the-song-loop.mp4" width={540} height={675} onPlay={() => setOn(true)} onPause={() => setOn(false)} aria-label="Our film: knock a song on your desk, they won’t get it" />
      <Tag>One of ours</Tag>
      <div><ol><li><Tick s={18} />Script</li><li><Tick s={18} />Drawing</li><li><Tick s={18} />Voice</li><li><Tick s={18} />The post</li></ol><p>Yours says what you want to say.</p><button type="button" onClick={press}>{on ? "Stop" : "Play"}</button></div>
    </div>
  );
}

/* Real: src/content/boards/managed-it-providers.json, 48 answers, 20 and 22 December 2026. */
const NAMED: [string, number][] = [["Dataprise", 28], ["Ntiva", 28], ["Thrive", 25]];
function Ai({ a, host }: P) {
  const { ref, i, calm } = useLoop(2, MS.ai, { loop: false }); const on = calm || i > 0, own = a.question && a.question !== "You choose the question";
  const rival = a.rival && !/^(No idea|I’ll tell you)/.test(a.rival) ? a.rival : "";
  return (
    <div className="fs-p fs-ai" ref={ref}>
      <Tag>{own ? "Your question" : "A real count, for managed IT"}</Tag>
      <p className="fs-q"><span>{own ? a.question : "Which managed IT provider should a company like ours use?"}</span></p>
      <p className="fs-four">{(["chatgpt", "claude", "perplexity", "google"] as AppName[]).map((n) => <App key={n} n={n} s={30} />)}<span>{own ? "We’ll ask all four" : "All four answered"}</span></p>
      <ol>
        {own ? <><li key={rival || "r"} className={rival ? "k-pop" : ""}><b>{rival || "The one everybody knows?"}</b><em>{rival ? "your bet" : "we count"}</em></li><li><b>One you’ve never heard of?</b><em>we count</em></li><li><b>A company half your size?</b><em>we count</em></li></> : NAMED.map(([n, t]) => <li key={n}><i style={{ transform: `scaleX(${on ? t / 48 : 0.04})` }} /><b>{n}</b><em>{t} of 48</em></li>)}
        <li className="is-you"><b>{host || "Your company"}</b><em>?</em></li>
      </ol>
      <p className="fs-src">{own ? "You see every name, and an article for the biggest gap." : "48 answers, December 2026. Yours comes with an article."}</p>
    </div>
  );
}

function Any({ host }: P) {
  return (
    <div className="fs-p fs-any">
      <img src="/images/rb/about/taha-cut.webp" width={640} height={830} alt="Taha Anwar" />
      <div><p className="fs-bub">Let me read {host ? <b key={host} className="k-pop">{host}</b> : "your site"} first. Then I’ll pick the one that helps you soonest.</p><p className="fs-me"><b>Taha Anwar</b>Founder and engineer</p></div>
    </div>
  );
}
export default function Pic({ id, ...p }: P & { id: StartId }) {
  return id === "outbound" ? <Out {...p} /> : id === "inbound" ? <Collects {...p} /> : id === "linkedin" ? <Week {...p} /> : id === "film" ? <Film /> : id === "ai" ? <Ai {...p} /> : <Any {...p} />;
}

/** The film on its tile: a picture until it is picked, then it plays. Silent, and held by the button that holds the page. */
function TileFilm({ on }: { on: boolean }) {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const turn = () => { const x = v.current; if (!x) return; if (on && document.documentElement.dataset.still !== "1" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) x.play().catch(() => {}); else x.pause(); };
    turn(); window.addEventListener("rb-still", turn); return () => window.removeEventListener("rb-still", turn);
  }, [on]);
  return <video ref={v} muted loop playsInline preload="none" poster="/images/sprint-home/tap-the-song.webp" src="/images/sprint-home/tap-the-song-loop.mp4" width={540} height={675} tabIndex={-1} />;
}
/** The small picture on a choice. Still, so the large one beside it is the one that moves. */
export function Tile({ id, on }: { id: StartId; on: boolean }) {
  const I: Record<StartId, ReactNode> = {
    outbound: <><App n="gmail" s={38} /><span className="t-faces">{["Dana Whitlock", "Tom Brandt", "Ines Carvalho"].map((n, k) => <Face key={n} name={n} s={34} tone={k} />)}</span></>,
    inbound: <span className="t-plate"><b>MODEL CR-420</b><i /></span>,
    linkedin: <><App n="linkedin" s={36} /><span className="t-week"><b>3 posts</b><b>5 comments</b></span></>,
    film: <TileFilm on={on} />,
    ai: (["chatgpt", "claude", "perplexity", "google"] as AppName[]).map((n) => <App key={n} n={n} s={30} />),
    any: <img src="/images/rb/about/taha-face.webp" width={176} height={176} alt="" className="t-face" />,
  };
  return <span className={`fs-t is-${id}`} aria-hidden="true">{I[id]}</span>;
}
