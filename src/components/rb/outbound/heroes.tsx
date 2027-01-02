"use client";
import { CALL, START } from "../offers";
import { App, at, Face, FloatHero, Go, Penn, Quiet, Say, Tick, useLoop, Win } from "../kit";

/* The buyer in the story is made up, and every opening says so. */
const Acts = () => <><Go href={START.outbound.href}>{START.outbound.label}</Go><Quiet href={CALL.href}>{CALL.label}</Quiet></>;

/* ---------------------------------------------------------------- 1. the headline in the middle, the whole service around it */
export function HeroAround() {
  return (
    <FloatHero
      say={<Say center title="From stranger to booked call." sub="You’ve no salesperson and no evenings left. We find your buyers, write to them and answer until there’s a call." note={START.outbound.note}><Acts /></Say>}
      bubbles={[
        { label: "We find them", node: <div className="ho-find"><p><Tick s={15} /><b>Brindlewood Pet Food</b></p><p>11 night shift jobs open</p><div className="ho-who"><Face name="Dana Whitlock" s={38} /><span><b>Dana Whitlock</b>Runs operations</span></div></div> },
        { label: "We email them", node: <div className="ho-mail"><p><App n="gmail" s={17} /><b>night shift, Grove City</b></p><p>Dana, eleven night shift jobs went up for Grove City in nine days.</p></div> },
        { label: "We connect on LinkedIn", node: <div className="ho-li"><App n="linkedin" s={26} /><span><b>Dana accepted</b>your invitation</span><Tick /></div> },
        { label: "They ask the hard question", node: <div className="ho-ask"><Face name="Dana Whitlock" s={28} /><p>What would 20 people on nights cost us?</p></div> },
        { label: "Penn answers", node: <div className="ho-penn"><Penn mood="happy" s={46} /><p>Here’s the plan for 20, with the price per shift. Thursday at 2:30?</p></div> },
        { label: "The call is booked", node: <div className="ho-cal"><App n="gcal" s={30} /><span><b>Call with Dana</b>Thursday, 2:30 PM</span><Tick /></div> },
      ]}
    />
  );
}

/* ---------------------------------------------------------------- 2. one buyer after another, in real windows */
type Beat = { way: string; node: React.ReactNode };
const DANA: Beat[] = [
  { way: "Email", node: <Win app="gmail" title="night shift, Grove City" right="Tue 9:04"><p>Dana,</p><p>Eleven night shift jobs went up for Grove City in nine days. Your first site took about four months to fill.</p><p>We staffed two pet food warehouses in Ohio last year. Want the plan we used?</p></Win> },
  { way: "LinkedIn", node: <Win app="linkedin" title="Invitation" right="Wed 8:40"><div className="ho-inv"><Face name="Dana Whitlock" s={58} /><div><b>Dana Whitlock</b><span>Head of Operations, Brindlewood Pet Food</span><em className="k-pop"><Tick s={16} /> Accepted</em></div></div></Win> },
  { way: "The question", node: <Win app="gmail" title="Re: night shift, Grove City" right="Wed 11:20"><div className="ho-big"><Face name="Dana Whitlock" s={40} /><p>What would 20 people on nights cost us?</p></div></Win> },
  { way: "Penn answers", node: <Win app="gmail" title="Re: night shift, Grove City" right="Wed 11:22"><div className="ho-big"><Penn mood="happy" s={70} /><p>Here’s the plan for 20 people, with the price per shift. Does Thursday at 2:30 work?</p></div></Win> },
  { way: "Call", node: <Win app="gcal" title="Call with Dana" right="Thu 14 Jan"><div className="ho-booked"><b>2:30 PM</b><span>Dana Whitlock, Brindlewood Pet Food</span><em className="k-pop"><Tick s={16} /> Dana said yes</em></div></Win> },
];
const MARCUS: Beat[] = [
  { way: "Your old lead", node: <Win title="Your old leads" right="from last spring"><ul className="ho-old"><li>Ines Carvalho<span>asked once, went quiet</span></li><li className="on">Marcus Oyelaran<span>asked for a price in May</span></li><li>Tom Brandt<span>asked once, went quiet</span></li></ul></Win> },
  { way: "He’s away", node: <Win app="outlook" title="Automatic reply" right="Mon 7:31"><div className="ho-big"><Face name="Marcus Oyelaran" s={40} tone={1} /><p>I’m away until Tuesday 19 January.</p></div><p className="ho-did k-up"><Tick s={16} /> We wait, and write on the 20th</p></Win> },
  { way: "He pushes back", node: <Win app="outlook" title="Re: two buildings, one peak season" right="Wed 10:02"><div className="ho-big"><Face name="Marcus Oyelaran" s={40} tone={1} /><p>We pay $3 an hour less today. Can you match it?</p></div></Win> },
  { way: "Penn asks you", node: <Win app="slack" title="# your-leads" right="Wed 10:03"><div className="ho-big"><Penn mood="thinking" s={70} /><p>Marcus wants $3 less. It’s your price, so it’s your answer. My draft is ready.</p></div><div className="ho-btns"><i>Send</i><i>Change</i><i>Don’t send</i></div></Win> },
  { way: "Call", node: <Win app="gcal" title="Call with Marcus" right="Fri 22 Jan"><div className="ho-booked"><b>10:00 AM</b><span>Marcus Oyelaran, Quillan Outdoor</span><em className="k-pop"><Tick s={16} /> Marcus said yes</em></div></Win> },
];
export function HeroOneBuyer() {
  const { ref, i, go, calm } = useLoop(10, [3600, 2600, 2400, 3000, 3200, 2600, 3000, 2600, 3200, 3600], { rest: 4 });
  const second = i > 4, set = second ? MARCUS : DANA, k = i % 5;
  return (
    <div className="pp-in ho-two" ref={ref}>
      <Say title="Book calls with buyers you picked." sub="You sell, you deliver, and nobody has time to find the next customer. We find them, write to them and answer until there’s a call." note={START.outbound.note}><Acts /></Say>
      <div className="ho-story">
        <div className="ho-person" key={second ? "m" : "d"}><Face name={second ? "Marcus Oyelaran" : "Dana Whitlock"} s={44} tone={second ? 1 : 0} /><p><b>{second ? "Marcus" : "Dana"}</b>{second ? "The complicated one" : "The easy one"}</p><div>{["Dana", "Marcus"].map((x, n) => <button key={x} type="button" aria-pressed={second === !!n} onClick={() => go(n * 5)}>{x}</button>)}</div></div>
        <div className="ho-win"><div key={i} className={calm ? "" : "ho-swap"}>{set[k].node}</div></div>
        <p className="ho-made">Example. Dana, Marcus and their companies are made up.</p>
        <ol className="ho-way">{set.map((b, n) => <li key={b.way} className={at(n, k)}><button type="button" onClick={() => go((second ? 5 : 0) + n)}><i>{n < k || calm ? <Tick s={14} /> : n + 1}</i>{b.way}</button></li>)}</ol>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 3. the result first: a week that fills up */
const WEEK: { d: number; t: string; who: string; from: string; app: "gmail" | "linkedin" | "outlook"; row: number; h: number; what: string }[] = [
  { d: 3, t: "2:30", who: "Dana, Brindlewood", from: "11 jobs open", app: "gmail", row: 5, h: 2, what: "Two emails, one question, answered by Penn" },
  { d: 0, t: "11:00", who: "Ines, Hollin Kitchens", from: "Met at a trade show", app: "linkedin", row: 2, h: 2, what: "One LinkedIn message" },
  { d: 4, t: "10:00", who: "Marcus, Quillan", from: "Your old lead", app: "outlook", row: 1, h: 2, what: "Back from holiday, asked for a better price" },
  { d: 1, t: "3:00", who: "Priya, Norrland", from: "From a directory", app: "gmail", row: 6, h: 2, what: "Asked for an example first, Penn sent one" },
  { d: 2, t: "9:30", who: "Tom, Kestrel Parts", from: "You named them", app: "gmail", row: 0, h: 2, what: "Went quiet, Penn wrote again" },
];
export function HeroWeek() {
  const { ref, i, calm } = useLoop(WEEK.length + 1, [900, 2300, 2300, 2300, 2300, 4200], { rest: WEEK.length });
  const last = WEEK[Math.max(0, i - 1)];
  return (
    <div className="ho-week" ref={ref}>
      <div className="pp-in"><Say center title="You take the calls. We do the rest." sub="No salesperson? No problem. We find your buyers, write to them and answer until they say yes to a call." note={START.outbound.note}><Acts /></Say></div>
      <div className="ho-calwrap"><div className="ho-calbox">
        <div className="ho-calbar"><App n="gcal" s={26} /><b>Your week</b><small>example</small><span className="ho-why" key={i}>{i > 0 && <><App n={last.app} s={18} /><b>{last.who.split(",")[0]}:</b> {last.what}</>}</span></div>
        <div className="ho-grid">
          {["Mon 11", "Tue 12", "Wed 13", "Thu 14", "Fri 15"].map((d, n) => <div key={d} className="ho-day"><b>{d}</b>
            <i className="ho-busy" style={{ top: `${[58, 20, 52, 24, 66][n]}%`, height: `${[18, 16, 22, 12, 14][n]}%` }}>{["Team", "Payroll", "Site visit", "Lunch", "Invoices"][n]}</i>
            {WEEK.map((w, k) => w.d === n && (calm || k < i) ? <div key={w.who} className={`ho-ev ${!calm && k === i - 1 ? "is-new" : ""}`} style={{ top: `${w.row * 11.5 + 9}%` }}><App n={w.app} s={20} /><p><b>{w.who}</b><span>{w.t}, {w.from}</span></p></div> : null)}
          </div>)}
        </div>
      </div></div>
    </div>
  );
}

/** The windows of Dana's story, stacked, for the larger pictures of the tour. */
export const Windows = ({ from, to }: { from: number; to: number }) => <div className="ob-stack">{DANA.slice(from, to).map((b) => <div key={b.way}>{b.node}</div>)}</div>;
