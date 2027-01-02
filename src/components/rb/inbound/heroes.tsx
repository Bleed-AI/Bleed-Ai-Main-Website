"use client";
import { CALL, START } from "../offers";
import { App, Face, Go, Quiet, Say, Tick, useLoop, type AppName } from "../kit";

/* Larkfield Refrigeration (Columbus, six people) and its visitors are made up. The name was checked in campaign-master sprint-2027-01/night/out/03. */
const Acts = () => <><Go href={START.inbound.href}>{START.inbound.label}</Go><Quiet href={CALL.href}>{CALL.label}</Quiet></>;
const cls = (...a: (string | false | undefined)[]) => a.filter(Boolean).join(" ");

/* ---------------------------------------------------------------- 1. three doors around the headline: a visitor comes in by one, uses the page, and the name lands */
const VISITS = [
  { who: "Priya Raman", co: "Norrland Foods", tone: 3, temp: "9°C", out: "Today, before 4 PM", from: "ChatGPT" },
  { who: "Ines Carvalho", co: "Hollin Kitchens", tone: 2, temp: "4°C", out: "This week is fine", from: "Google" },
  { who: "Tom Brandt", co: "Kestrel Parts", tone: 4, temp: "6°C", out: "Tomorrow morning", from: "LinkedIn" },
];
export function HeroDoors() {
  const { ref, i, go, calm } = useLoop(9, [2200, 2200, 2800, 2200, 2200, 2800, 2200, 2200, 3600], { rest: 8, loop: false });
  const k = Math.floor(i / 3), step = i % 3, v = VISITS[k];
  const door = (n: number) => cls("ri-door", !calm && step === 0 && k === n && "is-on", !calm && k === n && "is-mine");
  const tok = (n: number) => !calm && step === 0 && k === n && <span className="ri-tok k-pop"><Face name={v.who} tone={v.tone} s={40} /></span>;
  return (
    <div className="ri-doors" ref={ref}>
      <div className="ri-doors-say"><Say center title="Let buyers come to you." sub="Referrals are lovely, until they stop. We get you found on ChatGPT, Google and LinkedIn, and get you their name." note={START.inbound.note}><Acts /></Say><p className="ri-ex">Larkfield and its visitors are made up.</p></div>
      <div className="ri-dl">
        <p className={cls("ri-lab", !calm && step === 0 && "is-on")}><i>1</i>They find you</p>
        <button type="button" className={door(0)} onClick={() => go(0)}><span className="ri-dh"><App n="chatgpt" s={19} />ChatGPT</span><em>Who fixes cold rooms in Columbus?</em><span>Larkfield Refrigeration is one to call. They cover nights and weekends.</span>{tok(0)}</button>
        <button type="button" className={door(1)} onClick={() => go(3)}><span className="ri-dh"><App n="google" s={19} />cold room too warm</span><strong>Cold room too warm? Check these 3 things first</strong><span>larkfield.example</span>{tok(1)}</button>
        <button type="button" className={door(2)} onClick={() => go(6)}><span className="ri-dh"><App n="linkedin" s={19} />Joy, Larkfield</span><span>Half the night calls we get could wait until morning. I made a small check that tells you.</span>{tok(2)}</button>
      </div>
      <div className="ri-dr">
        <p className={cls("ri-lab", !calm && step === 1 && "is-on")}><i>2</i>They use your page</p>
        <div className={cls("ri-tool", !calm && step === 1 && "is-on")}>
          <p className="ri-url">larkfield.example</p><p className="h">How fast do you need us?</p>
          <div className="ri-dial"><span>Your cold room shows</span><b key={`t${k}`}>{calm || step > 0 ? v.temp : "?"}</b></div>
          <p className="ri-out">{calm || step > 0 ? v.out : "Pick what it shows"}</p>{!calm && step === 1 && <span className="ri-tok k-pop"><Face name={v.who} tone={v.tone} s={40} /></span>}
        </div>
        <p className={cls("ri-lab", !calm && step === 2 && "is-on")}><i>3</i>You get the name</p>
        <div className={cls("ri-slack", !calm && step === 2 && "is-on")}>
          <p><App n="gmail" s={18} /><b>New lead, in your inbox</b></p>
          <div key={calm ? "c" : `${k}${step === 2}`} className={calm || step === 2 ? "k-up" : "is-wait"}>{calm || step === 2 ? <><Face name={v.who} tone={v.tone} s={42} /><span><b>{v.who}</b>{v.co}, from {v.from}</span></> : <span>Somebody is on your page</span>}</div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 2. the night shift: a list that fills while you sleep, and the sun comes up */
const NIGHT: { t: string; app: AppName; who: string; co: string; did: string; tone: number }[] = [
  { t: "11:48 PM", app: "google", who: "Ines Carvalho", co: "Hollin Kitchens", did: "Read your article, used the check", tone: 2 },
  { t: "1:20 AM", app: "chatgpt", who: "Priya Raman", co: "Norrland Foods", did: "Asked ChatGPT, then asked you", tone: 3 },
  { t: "3:07 AM", app: "linkedin", who: "Tom Brandt", co: "Kestrel Parts", did: "Took the free app from your post", tone: 4 },
  { t: "5:41 AM", app: "google", who: "Marcus Oyelaran", co: "Quillan Outdoor", did: "Wants a call on Thursday", tone: 1 },
];
export function HeroNight() {
  const { ref, i, calm } = useLoop(5, [2600, 2300, 2300, 2300, 5600], { rest: 4, loop: false });
  const up = i === 4, n = Math.min(4, i + 1), clock = up ? "7:00 AM" : NIGHT[i].t;
  return (
    <div className={cls("ri-night", up && "is-up")} ref={ref}>
      <i className="ri-sun" aria-hidden="true" style={{ "--y": `${[50, 47, 43, 36, 0][i]}%` } as React.CSSProperties} />
      <div className="pp-in ri-night-in">
        <Say center title="Wake up to new leads." sub="Your evenings are for sleeping, not for marketing. We build the pages, articles and small apps that bring buyers in and get their name." note={START.inbound.note}><Acts /></Say>
        <div className="ri-bed">
          <div className="ri-clock"><b key={clock} className={calm ? "" : "k-up"}>{clock}</b><span>{up ? "Good morning. Four to call back." : "You’re asleep."}</span><small>The names are made up.</small></div>
          <div className="ri-list"><p className="ri-lh"><b>Your new leads</b><em><App n="slack" s={17} />Slack or<App n="gmail" s={17} />email</em><span>{n} new</span></p>
            <ul>{NIGHT.map((x, k) => <li key={x.who} className={cls(k < n && "in", !calm && !up && k === n - 1 && "is-new")}><Face name={x.who} tone={x.tone} s={40} /><p><b>{x.who}</b><span>{x.did}</span></p><App n={x.app} s={22} /><time>{x.t}</time></li>)}</ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 3. the visitor who used to leave: the same page before and after us */
const Arrow = () => <svg viewBox="0 0 24 28" aria-hidden="true"><path d="M3 2l17 12.5-7.6 1.2 4.3 8.2-3.6 1.9-4.2-8.4L3 22.8z" /></svg>;
export function HeroLeaver() {
  const { ref, i, go, calm } = useLoop(6, [2000, 2900, 1700, 2000, 2000, 4200], { rest: 5, loop: false });
  const after = i > 1;
  const rows: [string, React.ReactNode, boolean][] = after
    ? [["Stayed", i < 4 ? "counting" : "4 minutes", i > 3], ["Did", i < 3 ? "reading" : "Priced a second dock", i > 2], ["Name", i < 5 ? "" : "Tom Brandt, Kestrel Parts", i > 4]]
    : [["Stayed", i ? "14 seconds" : "counting", i > 0], ["Did", i ? "nothing" : "reading", i > 0], ["Name", "", false]];
  return (
    <div className="pp-in ri-leave" ref={ref}>
      <Say title="Visitors leave. Get their name first." sub="Nobody has touched yours since the last agency vanished. We turn it into a website that helps people and gets their name." note={START.inbound.note}><Acts /></Say>
      <div className="ri-lv">
        <div className="ri-lv-t" role="group" aria-label="Before and after"><button type="button" aria-pressed={!after} onClick={() => go(0)}>Your page today</button><button type="button" aria-pressed={after} onClick={() => go(2)}>After us</button></div>
        <div className={cls("ri-lv-w", `s${i}`, calm && "is-calm")}>
          <p className="ri-lv-bar"><i /><i /><i /><span>{after ? "slotwren.example/second-dock" : "slotwren.example"}</span></p>
          <div className="ri-lv-old" aria-hidden={after}><p>Home &nbsp; About &nbsp; Solutions &nbsp; News &nbsp; Contact</p><p className="h">Welcome to Slotwren</p><p>Innovative dock management solutions for businesses of every size.</p><em>Learn more</em><div>{["Quality", "Integrity", "Service"].map((x) => <span key={x}>{x}</span>)}</div></div>
          <div className="ri-lv-new" aria-hidden={!after}><p className="h">Trucks queue at 8. Do you need a second dock?</p><div className="ri-lv-app"><p>Trucks before 10 AM<b>{i > 2 ? "11" : "0"}</b></p><p>Minutes each<b>{i > 2 ? "35" : "0"}</b></p><strong className={i > 2 ? "in" : ""}>No. Move 4 trucks to the afternoon.</strong></div><p className={cls("ri-lv-mail", i > 3 && "in")}><span>tom@kestrelparts.example</span><em>Send me the plan</em></p></div>
          <span className="ri-cur" aria-hidden="true"><Arrow /><b>{i === 5 ? "Tom" : "Somebody"}</b></span>
        </div>
        <dl className={cls("ri-slip", after && i === 5 && "is-known")}>{rows.map(([a, b, on]) => <div key={a} className={on ? "in" : ""}><dt>{a}</dt><dd>{b || <i>?</i>}</dd></div>)}{i === 5 && <span className="k-pop"><Tick s={16} /> Sent to you</span>}</dl>
      </div>
    </div>
  );
}
