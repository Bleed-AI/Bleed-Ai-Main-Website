"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FREE_BUILD } from "@/lib/offer";
import { Arrow } from "@/components/paper/Pieces";
import { css, NameField, Person, Say, useName, useScene, wide } from "./kit";

const IMG = "/images/sprint-home";
/** The two ways out are the same on every top: one red button, one quiet link. */
function Go({ left }: { left?: boolean }) {
  return (
    <div className={`sh-go ${left ? "is-left" : ""}`}>
      <a href={FREE_BUILD.href} data-penn-cta="" className="pp-btn">{FREE_BUILD.label}<Arrow /></a>
      <p className="sh-quiet"><a href="/pricing/" className="pp-link">Plans from $2,500 a month</a>{" "}<a href="/book-call/" className="pp-link">or talk to Taha for 15 minutes</a></p>
      <small>25 buyers by name, a page, an article, a LinkedIn post, or who ChatGPT names. No card, no call.</small>
    </div>
  );
}

/* ================= 1. The last marketing team you'll ever hire: the job ads come down ================= */
const ADS = [
  { job: "Email writer", kind: "Full time", done: "Email, sent" },
  { job: "Content writer", kind: "Full time", done: "Article, live" },
  { job: "LinkedIn manager", kind: "Part time", done: "Post, out" },
  { job: "Video editor", kind: "Contract", done: "Film, finished" },
  { job: "Sales assistant", kind: "Full time", done: "Reply, answered" },
  { job: "Web designer", kind: "Contract", done: "Page, built" },
];
const DOWN = 1 + ADS.length * 2;
// the ads, then the hand comes to the headline, draws the line, and leaves
const AD_WAITS = [600, ...ADS.flatMap(() => [420, 260]), 350, 900];

function Piece({ i }: { i: number }) {
  if (i === 0) return <div className="sh-w sh-w-mail"><b>The quote I asked for on Tuesday</b><p>Hi Ruth, I asked for a quote on Tuesday and heard back on Friday. How many people wait that long?</p></div>;
  if (i === 1) return <div className="sh-w sh-w-art"><b>What does a slow quote cost you?</b><i className="sh-bars">{[34, 52, 46, 88].map((h, k) => <u key={k} style={{ height: `${h}%` }} />)}</i><p /><p /></div>;
  // eslint-disable-next-line @next/next/no-img-element
  if (i === 2) return <div className="sh-w sh-w-post"><span><i />Your founder</span><p>We lost a customer in March. This is the email I should have sent.</p><img src={`${IMG}/tap-the-song.webp`} alt="" width={576} height={720} /></div>;
  // eslint-disable-next-line @next/next/no-img-element
  if (i === 3) return <div className="sh-w sh-w-film"><img src={`${IMG}/circle-back.webp`} alt="" width={576} height={720} /></div>;
  if (i === 4) return <div className="sh-w sh-w-reply"><p>Sounds useful. What does it cost?</p><p className="is-us">Usually the middle plan. Thursday at 10 to go through it?</p><p>Thursday works.</p></div>;
  return <div className="sh-w sh-w-page"><i /><b>Every quote answered the same day.</b><u /><em>See what you lose</em></div>;
}

function Top1() {
  const ref = useRef<HTMLDivElement>(null);
  const { step } = useScene(ref, AD_WAITS, { threshold: 0.2 });
  const at = Math.min(ADS.length - 1, Math.max(0, Math.floor((step - 1) / 2)));
  const working = step > 0 && step < DOWN;
  return (
    <div ref={ref} className="sh-top sh-t1">
      <div className="sh-t1-stage" aria-hidden="true">
        {ADS.map((a, i) => (
          <div key={a.job} className={`sh-spot p${i} ${step > i * 2 ? "is-x" : ""} ${step > i * 2 + 1 ? "is-down" : ""}`}>
            <div className="sh-done"><Piece i={i} /><span className="sh-done-t">{a.done}</span></div>
            <div className="sh-ad">
              <span className="pp-tape" />
              <small>We are hiring</small>
              <b>{a.job}</b>
              <span>{a.kind}, start now</span>
              <i className="sh-tabs">{Array.from({ length: 7 }, (_, k) => <u key={k}>call us</u>)}</i>
              <svg viewBox="0 0 100 80" preserveAspectRatio="none"><path d="M12 14C38 28 62 50 90 68" /><path d="M88 12C62 30 36 52 11 70" /></svg>
            </div>
          </div>
        ))}
        <span className="pp-ex sh-t1-ex">Examples. The film is ours.</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={`sh-hand is-l at${Math.min(at, 2)} ${working && at < 3 ? "is-in" : ""}`} src="/images/paper/hand.webp" alt="" width={560} height={578} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={`sh-hand is-r at${Math.max(at, 3)} ${working && at >= 3 ? "is-in" : ""}`} src="/images/paper/hand.webp" alt="" width={560} height={578} />
      </div>
      <div className="sh-t1-words">
        <h1 className="sh-h1">The last <span className="pp-strip">marketing</span> team you&rsquo;ll <span className={`sh-ever ${step > DOWN ? "is-on" : ""} ${step === DOWN + 1 ? "is-drawing" : ""}`}>ever hire.<svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M1 6.4C22 2.6 45 8.2 68 4.6C82 2.6 92 5 99 3.4" /></svg>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/paper/hand.webp" alt="" width={560} height={578} aria-hidden="true" /></span></h1>
        <p className="sh-sub">For founder-led companies of about 10 to 50 people with nobody in marketing. We write, post, film and answer the replies. You can take the job ads down.</p>
        <Go />
      </div>
    </div>
  );
}

/* ================= 2. Anyone can build it now: the belt of new apps, and the one she knows ================= */
const SHRUG = ["Never heard of it.", "Or that one.", "Same again?", "Who?", "Never heard of it."];
const BELT = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
function Top2() {
  const ref = useRef<HTMLDivElement>(null);
  const you = useName();
  const { step } = useScene(ref, [1100, 1000, 1000, 1000, 1000], { loop: 5200, threshold: 0.2 });
  const found = step >= 5;
  return (
    <div ref={ref} className="sh-top sh-t2">
      <div className="sh-t2-words">
        <h1 className="sh-h1">Anyone can build it now.<br />Be the one they&rsquo;ve <span className="pp-strip">heard of</span>.</h1>
        <p className="sh-sub">ChatGPT and Claude will help anyone make the product. Getting your name around is the hard part. We do it for founder-led companies of about 10 to 50 people with nobody in marketing.</p>
        <Go />
      </div>
      <div className="sh-belt" aria-hidden="true">
        <div className="sh-buyer">
          <Say key={step} tail="left" red={found}>{found ? "Oh, them. I know them." : SHRUG[step]}</Say>
          <Person hair="bob" hairTone="#3A2A22" top="#6A6558" arms={found ? "point" : "down"} face={found ? "smile" : "flat"} flip={found} />
        </div>
        <div className="sh-boxes" style={css({ "--s": step })}>
          {BELT.map((k) => {
            const mine = k === 7;
            return <div key={k} className={`sh-box ${mine ? "is-you" : ""}`}><i /><b>{mine ? you : "Another one"}</b><span>{mine ? "" : "Started today"}</span></div>;
          })}
        </div>
        <div className="sh-rail"><i style={css({ "--s": step })} /></div>
      </div>
    </div>
  );
}

/* ================= 3. Small team. Big name.: three people pull the name up ================= */
function Top3() {
  const ref = useRef<HTMLDivElement>(null);
  const you = useName("");
  const { step, done } = useScene(ref, [700, 620, 620, 620, 500], { threshold: 0.2 });
  const pull = Math.min(step, 4);
  const size = wide(you || "Big name.");
  return (
    <div ref={ref} className="sh-top sh-t3" style={css({ "--p": pull, "--n": size })}>
      <h1 className="sh-t3-h">
        <span className="sh-t3-small">Small team.</span>
        <span className="sh-t3-stage">
          <span className="sh-t3-big"><i aria-hidden="true" className="sh-big-paper" /><i aria-hidden="true" className="sh-rope a" /><i aria-hidden="true" className="sh-rope b" />Big name.</span>
          {you && done && <span className="sh-t3-you" aria-hidden="true"><b>{you}</b></span>}
          <span className="sh-pullers" aria-hidden="true">
            <svg className="sh-rope2" viewBox="0 0 300 600"><path d={done ? "M12 -10V592" : "M12 -10L30 462C60 474 90 456 114 464C146 476 176 458 200 466C250 486 236 560 292 594"} /></svg>
            {(["short", "bun", "curl"] as const).map((h, i) => (
              <Person key={h} hair={h} hairTone={["#17171A", "#5A3423", "#17171A"][i]} tone={["#EADBC3", "#C99F78", "#8E6245"][i]} top={["#17171A", "#C4161C", "#6A6558"][i]} arms={done ? "up" : "pull"} face={done ? "smile" : "calm"} flip={!done} className={`u${i} ${pull % 2 ? "is-lean" : ""}`} />
            ))}
          </span>
        </span>
      </h1>
      <div className="sh-t3-foot">
        <div>
        <p className="sh-sub"><b>The last marketing team you&rsquo;ll ever hire.</b>For founder-led companies of about 10 to 50 people with nobody in marketing.</p>
        <Go left />
        </div>
        <NameField id="sh-name-top" label="Put your name up there" />
      </div>
    </div>
  );
}

/** Production shows top 1 and nothing else. Anywhere that is not bleedai.com, ?top=2 or 3 works and the small switcher shows. */
const useLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;
const LIVE = /(^|\.)bleedai\.com$/;
export default function Tops() {
  const [top, setTop] = useState(1);
  const [preview, setPreview] = useState(false);
  useLayout(() => {
    if (LIVE.test(window.location.hostname)) return;
    const q = new URLSearchParams(window.location.search);
    setPreview(q.get("switch") !== "0");
    const n = Number(q.get("top"));
    if (n === 2 || n === 3) setTop(n);
  }, []);
  const pick = (n: number) => {
    setTop(n);
    const u = new URL(window.location.href);
    u.searchParams.set("top", String(n));
    window.history.replaceState(null, "", u);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  return (
    <>
      <section className="sh-hero" data-top={top}>
        {top === 1 ? <Top1 /> : top === 2 ? <Top2 /> : <Top3 />}
      </section>
      {preview && (
        <div className="sh-switch" role="group" aria-label="Preview only: choose a top">
          <span>Preview: top</span>
          {[1, 2, 3].map((n) => <button key={n} type="button" aria-pressed={top === n} onClick={() => pick(n)}>{n}</button>)}
        </div>
      )}
    </>
  );
}
