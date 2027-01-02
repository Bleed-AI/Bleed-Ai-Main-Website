"use client";
import type { CSSProperties, ReactNode } from "react";
import { CALL, START } from "../offers";
import { App, at, Face, Go, Penn, Quiet, Say, Tick, useLoop } from "../kit";
import { ArticleBit, cls, FilmBit, GptBit, Loop, MailBit, PostBit, You } from "./pieces";

const Acts = () => <><Go href={START.any.href}>{START.any.label}</Go><Quiet href={CALL.href}>{CALL.label}</Quiet></>;
const PAY = "See finished work before you pay. Then month to month, stop any time.";

/* ---------------------------------------------------------------- 1. the list on a Sunday night: every marketing job is picked up and comes back as the real thing. Plays once and rests full.
   On a phone the list shrinks to the job being done and the next one, so the returned work stands in the first screen. */
const LIST: { t: string; week: string; say: string; node: ReactNode }[] = [
  { t: "Post on LinkedIn", week: "Week 1", say: "Posted in your name", node: <PostBit /> },
  { t: "Write that article", week: "Week 1", say: "Live on your website", node: <ArticleBit /> },
  { t: "Make a short film", week: "Week 2", say: "Finished, and ready to post", node: <FilmBit name="sunday-homepage" /> },
  { t: "Email 50 companies", week: "Week 3", say: "Sent, and Priya wrote back", node: <MailBit /> },
  { t: "Answer the replies", week: "Week 3", say: "Penn, our agent, answered her", node: <div className="hb hb-penn"><Penn mood="happy" s={84} /><p>We can, Priya. Thursday at 2:30?</p></div> },
];
export function HeroList() {
  const { ref, i, go, calm } = useLoop(7, [2400, 2800, 2800, 3000, 3000, 3000, 6000], { rest: 6, loop: false });
  const end = i === 6, x = LIST[i - 1], near = (k: number) => !end && (i === 0 ? k < 2 : k === i - 1 || k === i);
  return (
    <div className="hm-list" ref={ref}>
      <div className="hm-ls"><Say title="Hand us your marketing. Get your evenings back." sub={<>We email your buyers, write your posts and articles, make the films and answer the replies. For companies of 2 to 25 people.</>} note={PAY}><Acts /></Say></div>
      <div className="hm-lp">
        <div className="hm-note">
          <p className="hm-nt"><b>{i === 0 ? "Sunday, 11:08 PM" : end ? "Sunday, four weeks later" : x.week}</b><span>To do</span></p>
          <ul>
            {LIST.map((l, k) => <li key={l.t} className={cls(k < i && "is-done", !calm && !end && k === i - 1 && "is-new", near(k) && "is-near")}><button type="button" onClick={() => go(k + 1)}><i>{k < i && <Tick s={15} />}</i><span>{l.t}</span>{k < i && <em className={!calm && k === i - 1 ? "k-pop" : ""}>BleedAI</em>}</button></li>)}
            <li className={cls("is-you", (end || i === 5) && "is-near")}><i /><span>Payroll</span><em>You</em></li>
            <li className={cls("is-you", end && "is-done is-near")}><i>{end && <Tick s={15} />}</i><span>Sleep</span><em>You</em></li>
          </ul>
        </div>
        <div className="hm-thing"><div key={i} className={calm ? "" : "hm-in"}>
          {i === 0 ? <><p className="hm-cap">Draft, saved three weeks ago</p><div className="hb hb-draft"><p>Hi,</p><p>I just wanted to reach out to<u /></p></div></>
            : end ? <><p className="hm-cap"><Tick s={17} />And one thing for you</p><div className="hb hb-big"><p>Thursday, a call with Priya</p><b>2:30</b><div><Face name="Priya Raman" tone={3} s={40} /><span>Two warehouses. She asked what a check looks like.</span></div></div></>
            : <><p className="hm-cap"><Tick s={17} />{x.say}</p>{x.node}</>}
        </div></div>
        <p className="hm-ex">Example. The company and Priya are made up, the film is ours.</p>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 2. Sophiya's opening: her line and her red word. Each word belongs to one finished piece, and they change together. One round, then it rests */
const WORK: { word: string; node: ReactNode }[] = [
  { word: "outbound", node: <MailBit booked /> },
  { word: "LinkedIn", node: <PostBit /> },
  { word: "AI search", node: <GptBit src /> },
  { word: "video", node: <FilmBit /> },
];
const WORDS = ["marketing", ...WORK.map((w) => w.word), "marketing"];
export function HeroLast() {
  const { ref, i, go, calm } = useLoop(WORDS.length, [3000, 3400, 3400, 3400, 3400, 3000], { loop: false });
  const c = i === 0 || i === 5 ? 1 : i - 1;
  return (
    <div className="hm-last" ref={ref}>
      <div className="k-say is-center">
        <h1 className="pp-h1"><span className="sr-only">The last marketing team you’ll ever hire.</span><span aria-hidden="true">The last <span className="hm-word">{WORDS.map((w, k) => <span key={k} className={at(k, i)}>{w}</span>)}</span> team <br />you’ll ever hire.</span></h1>
        <p className="pp-sub">We email your buyers, write your posts and articles, and make the films. For companies of 2 to 25 people.</p>
        <div className="k-acts"><Acts /></div>
      </div>
      <div className="hm-dock">
        {WORK.map((w, k) => { let o = k - c; if (o > 2) o -= 4; if (o < -1) o += 4; return (
          <button key={w.word} type="button" aria-label={`Show ${w.word}`} className={cls("hm-card", !calm && i - 1 === k && "is-on")} style={{ "--o": o, "--a": Math.abs(o) } as CSSProperties} onClick={() => go(k + 1)}><span aria-hidden="true">{w.node}</span></button>); })}
      </div>
      <p className="hm-ex">Example work for a made-up company. The film is a real one of ours.</p>
    </div>
  );
}

/* ---------------------------------------------------------------- 3. five people and a red seat: a whole department hangs under it, and works through the week */
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const FOUNDER = ["At a customer", "Checking doors", "At the bank", "At a customer", "On the phone with Priya"];
const CREW = [["Lena", "Runs the crew", 3], ["Omar", "Plans the jobs", 1], ["Kit", "Checks doors", 0], ["Jo", "Sends invoices", 2]] as const;
export function HeroSeat() {
  const { ref, i, go, calm } = useLoop(5, [3000, 3000, 3000, 3000, 4200], { rest: 4, loop: false });
  const on = (k: number) => !calm && k === i, is = (k: number) => calm || i >= k;
  return (
    <div className="hm-seat" ref={ref}>
      <div className="pp-in">
        <div className="hm-sh"><h1 className="pp-h1">The marketing team you don’t have to hire.</h1><div><p className="pp-sub">For companies of 2 to 25 people. You run the company, the marketing still gets done every week.</p><div className="k-acts"><Acts /></div></div></div>
        <div className="hm-org">
          <div className="hm-days" role="group" aria-label="Days of the week"><b>Your company <span>example</span></b>{DAYS.map((d, k) => <button key={d} type="button" aria-pressed={k === i} className={at(k, i, calm)} onClick={() => go(k)}>{d}</button>)}</div>
          <div className="hm-crew">
            <div className="is-you"><You s={46} /><p><b>You</b><span key={i} className={calm ? "" : "k-up"}>{FOUNDER[i]}</span></p></div>
            {CREW.map(([n, r, t]) => <div key={n}><Face name={n} tone={t} s={46} /><p><b>{n}</b><span>{r}</span></p></div>)}
            <div className="is-us"><svg viewBox="0 0 20 26" aria-hidden="true"><path d="M10 1C14 8 18.5 12 18.5 17a8.5 8.5 0 0 1-17 0C1.5 12 6 8 10 1z" /></svg><p><b>Marketing</b><span>BleedAI</span></p></div>
          </div>
          <svg className="hm-wire" viewBox="0 0 1088 34" preserveAspectRatio="none" aria-hidden="true"><path d="M998 0V17M176 34V17H998M544 34V17M912 34V17" /></svg>
          <div className="hm-dept">
            <section className={cls("d-out", (on(0) || on(4)) && "is-on")}><h2>We go and find them<small>Outbound</small></h2>
              <p className="hm-row"><App n="gmail" s={24} /><span><b>Priya, who signs off the fire doors?</b>Sent Monday, one of 60</span></p>
              <p className={cls("hm-row", !is(4) && "is-wait")}>{is(4) ? <><Penn mood="happy" s={30} /><span><b>Call with Priya at 2:30</b>Penn, our agent, agreed the time</span></> : <><Penn mood="reading" s={30} /><span><b>Penn, our agent, waits</b>He’s read her website</span></>}</p></section>
            <section className={cls("d-in", (on(2) || on(3)) && "is-on")}><h2>They come to you<small>Inbound</small></h2>
              <p className={cls("hm-row", !is(2) && "is-wait")}><App n="chatgpt" s={24} /><span><b>{is(2) ? "ChatGPT brings you up" : "This week’s article is being written"}</b>{is(2) ? "With your new article as the source" : "About fire doors in warehouses"}</span></p>
              <p className={cls("hm-row", !is(3) && "is-wait")}>{is(3) ? <><Face name="Ines Carvalho" tone={2} s={30} /><span><b>Ines left her email</b>She used your door check</span></> : <><App n="google" s={24} /><span><b>Your door check is live</b>A small app on your website</span></>}</p></section>
            <section className={cls("d-au", on(1) && "is-on")}><h2>They know your name<small>Authority</small></h2>
              <div className="hm-fl"><Loop name="just-say-ovens" label="One of our films, playing" /><p className="hm-row"><App n="linkedin" s={24} /><span><b>{is(1) ? "Your film is out" : "A film goes out Tuesday"}</b>{is(1) ? "Posted in your name" : "You said yes on Friday"}</span></p></div></section>
          </div>
        </div>
      </div>
    </div>
  );
}
