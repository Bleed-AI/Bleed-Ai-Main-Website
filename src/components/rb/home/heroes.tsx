"use client";
import type { CSSProperties, ReactNode } from "react";
import { CALL, START } from "../offers";
import { App, at, Face, Go, Penn, Quiet, Say, Tick, useLoop, type AppName } from "../kit";
import { ArticleBit, cls, FilmBit, GptBit, Loop, MailBit, PostBit, ToolBit, You } from "./pieces";

const Acts = () => <><Go href={START.any.href}>{START.any.label}</Go><Quiet href={CALL.href}>{CALL.label}</Quiet></>;

/* ---------------------------------------------------------------- 1. Sophiya's opening. Her line, her red word, her app marks. New: every mark now stands on the finished work, and the word lifts it */
const WORK: { word: string; app: AppName; node: (on: boolean) => ReactNode }[] = [
  { word: "outbound", app: "gmail", node: () => <MailBit booked /> },
  { word: "LinkedIn", app: "linkedin", node: () => <PostBit /> },
  { word: "content", app: "claude", node: () => <ArticleBit /> },
  { word: "AI search", app: "chatgpt", node: () => <GptBit src /> },
  { word: "video", app: "youtube", node: () => <FilmBit /> },
  { word: "website", app: "google", node: () => <ToolBit /> },
];
const WORDS = ["marketing", ...WORK.map((w) => w.word)];
export function HeroLast() {
  const { ref, i, go, calm } = useLoop(WORDS.length, [2800, 2500, 2500, 2500, 2500, 2500, 2500], { rest: 0 });
  const c = i === 0 ? 2 : i - 1;
  return (
    <div className="hm-last" ref={ref}>
      {WORK.map((w, k) => <span key={w.word} className={cls("hm-mark", `m${k}`, !calm && i - 1 === k && "is-on")} style={{ "--k": k } as CSSProperties} aria-hidden="true"><App n={w.app} s={40} /></span>)}
      <div className="k-say is-center">
        <h1 className="pp-h1"><span className="sr-only">The last marketing team you’ll ever hire.</span><span aria-hidden="true">The last <span className="hm-word">{WORDS.map((w, k) => <span key={w} className={at(k, i)}>{w}</span>)}</span> team <br />you’ll ever hire.</span></h1>
        <p className="pp-sub">One team for companies of 2 to 25 people, where nobody has time for marketing.</p>
        <div className="k-acts"><Acts /></div>
      </div>
      <div className="hm-dock">
        {WORK.map((w, k) => { let o = k - c; if (o > 3) o -= 6; if (o < -2) o += 6; return (
          <button key={w.word} type="button" aria-label={`Show ${w.word}`} className={cls("hm-card", !calm && i - 1 === k && "is-on")} style={{ "--o": o, "--a": Math.abs(o) } as CSSProperties} onClick={() => go(k + 1)}>{w.node(i - 1 === k)}</button>); })}
      </div>
      <p className="hm-ex">Example work for a made-up company. The film is a real one of ours.</p>
    </div>
  );
}

/* ---------------------------------------------------------------- 2. the list on a Sunday night: every marketing job is picked up and comes back as the real thing */
const LIST: { t: string; week: string; say: string; node: ReactNode }[] = [
  { t: "Post on LinkedIn again", week: "Week 1", say: "Written and posted in your name", node: <PostBit /> },
  { t: "Write that article", week: "Week 1", say: "Live on your website", node: <ArticleBit /> },
  { t: "Make a short film", week: "Week 2", say: "Finished, and ready to post", node: <FilmBit name="sunday-homepage" /> },
  { t: "Email 50 companies", week: "Week 3", say: "Sent, and Priya wrote back", node: <MailBit /> },
  { t: "Answer the replies", week: "Week 3", say: "Penn answered her", node: <div className="hb hb-penn"><Penn mood="happy" s={84} /><p>We can. Here’s how a check goes, in four steps. Thursday at 2:30?</p></div> },
];
export function HeroList() {
  const { ref, i, go, calm } = useLoop(7, [2400, 2500, 2500, 2700, 2600, 2700, 5200], { rest: 6 });
  const end = i === 6, x = LIST[i - 1];
  return (
    <div className="hm-list" ref={ref}>
      <div className="hm-ls"><Say title="Hand us the marketing. All of it." sub="We email your buyers, write your posts and articles, make the films and answer the replies. You run the company." note={START.any.note}><Acts /></Say></div>
      <div className="hm-lp">
        <div className="hm-note">
          <p className="hm-nt"><b>{i === 0 ? "Sunday, 11:08 PM" : end ? "Sunday, four weeks later" : x.week}</b><span>To do</span></p>
          <ul>
            {LIST.map((l, k) => <li key={l.t} className={cls(k < i && "is-done", !calm && k === i - 1 && "is-new")}><button type="button" onClick={() => go(k + 1)}><i>{k < i && <Tick s={15} />}</i><span>{l.t}</span>{k < i && <em className={!calm && k === i - 1 ? "k-pop" : ""}>BleedAI</em>}</button></li>)}
            <li className="is-you"><i /><span>Payroll</span><em>You</em></li>
            <li className={cls("is-you", end && "is-done")}><i>{end && <Tick s={15} />}</i><span>Sleep</span><em>You</em></li>
          </ul>
        </div>
        <div className="hm-thing"><div key={i} className={calm ? "" : "hm-in"}>
          {i === 0 ? <><p className="hm-cap">Draft, saved three weeks ago</p><div className="hb hb-draft"><p>Hi,</p><p>I just wanted to reach out to<u /></p></div></>
            : end ? <><p className="hm-cap"><Tick s={17} />And one thing for you</p><div className="hb hb-big"><p className="hb-top"><App n="gcal" s={24} /><b>Your calendar</b></p><b>2:30</b><p>Thursday, call with Priya</p><div><Face name="Priya Raman" tone={3} s={40} /><span>Two warehouses. She asked what a check looks like.</span></div></div></>
            : <><p className="hm-cap"><Tick s={17} />{x.say}</p>{x.node}</>}
        </div></div>
        <p className="hm-ex">Example. The company and Priya are made up, the film is ours.</p>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 3. five people and a red seat: a whole department hangs under it, and works through the week */
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"], FULL = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const FOUNDER = ["At a customer", "Checking doors", "At the bank", "At a customer", "On the phone with Priya"];
const CREW = [["Lena", "Runs the crew", 3], ["Omar", "Plans the jobs", 1], ["Kit", "Checks doors", 0], ["Jo", "Sends invoices", 2]] as const;
export function HeroSeat() {
  const { ref, i, go, calm } = useLoop(5, [3000, 2800, 2800, 2800, 4200], { rest: 4 });
  const on = (k: number) => !calm && k === i, is = (k: number) => calm || i >= k;
  return (
    <div className="hm-seat" ref={ref}>
      <div className="pp-in">
        <div className="hm-sh"><h1 className="pp-h1">The marketing team you don’t have to hire.</h1><div><p className="pp-sub">Five people in the company. Outbound, inbound and authority still get done, every week.</p><div className="k-acts"><Acts /></div></div></div>
        <div className="hm-org">
          <div className="hm-days" role="group" aria-label="Days of the week"><b>Your company <span>example</span></b>{DAYS.map((d, k) => <button key={d} type="button" aria-label={FULL[k]} aria-pressed={k === i} className={at(k, i, calm)} onClick={() => go(k)}>{d}</button>)}</div>
          <div className="hm-crew">
            <div className="is-you"><You s={46} /><p><b>You</b><span key={i} className={calm ? "" : "k-up"}>{FOUNDER[i]}</span></p></div>
            {CREW.map(([n, r, t]) => <div key={n}><Face name={n} tone={t} s={46} /><p><b>{n}</b><span>{r}</span></p></div>)}
            <div className="is-us"><svg viewBox="0 0 20 26" aria-hidden="true"><path d="M10 1C14 8 18.5 12 18.5 17a8.5 8.5 0 0 1-17 0C1.5 12 6 8 10 1z" /></svg><p><b>Marketing</b><span>BleedAI</span></p></div>
          </div>
          <svg className="hm-wire" viewBox="0 0 1088 34" preserveAspectRatio="none" aria-hidden="true"><path d="M998 0V17M176 34V17H998M544 34V17M912 34V17" /></svg>
          <div className="hm-dept">
            <section className={cls("d-out", (on(0) || on(4)) && "is-on")}><h2>Outbound</h2>
              <p className="hm-row"><App n="gmail" s={24} /><span><b>Priya, who signs off the fire doors?</b>Sent Monday, one of 60</span></p>
              <p className={cls("hm-row", !is(4) && "is-wait")}>{is(4) ? <><App n="gcal" s={24} /><span><b>Call with Priya, 2:30</b>Penn answered her and booked it</span></> : <><Penn mood="reading" s={30} /><span><b>Penn waits for her answer</b>He’s read her website</span></>}</p></section>
            <section className={cls("d-in", (on(2) || on(3)) && "is-on")}><h2>Inbound</h2>
              <p className={cls("hm-row", !is(2) && "is-wait")}><App n="chatgpt" s={24} /><span><b>{is(2) ? "ChatGPT brings you up" : "This week’s article is being written"}</b>{is(2) ? "With your new article as the source" : "About fire doors in warehouses"}</span></p>
              <p className={cls("hm-row", !is(3) && "is-wait")}>{is(3) ? <><Face name="Ines Carvalho" tone={2} s={30} /><span><b>Ines left her email</b>She used your door check</span></> : <><App n="google" s={24} /><span><b>Your door check is live</b>A small app on your website</span></>}</p></section>
            <section className={cls("d-au", on(1) && "is-on")}><h2>Authority</h2>
              <div className="hm-fl"><Loop name="just-say-ovens" label="One of our films, playing" eager /><p className="hm-row"><App n="linkedin" s={24} /><span><b>{is(1) ? "Your film is out" : "A film goes out Tuesday"}</b>{is(1) ? "Posted in your name" : "You said yes on Friday"}</span></p></div></section>
          </div>
        </div>
      </div>
    </div>
  );
}
