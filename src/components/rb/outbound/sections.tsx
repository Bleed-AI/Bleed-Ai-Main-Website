"use client";
import { useEffect, useState } from "react";
import { INFRA_SITE, PENN_SITE, START } from "../offers";
import { App, at, Cross, Duo, Ex, Face, Go, Head, Penn, Quiet, Room, SlackMsg, Tabs, Tick, useLoop, Win, type Mood } from "../kit";

/* ================================================================== 1. buyers from anywhere */
type Row = { n: string; w: string; out?: string };
const FROM: { tab: string; doc: React.ReactNode; rows: Row[]; who: string; role: string; why: string; found: string; tone: number }[] = [
  { tab: "Hiring", tone: 0, who: "Dana Whitlock", role: "Runs operations", why: "11 night shift jobs in nine days", found: "Her name was in the local paper. Two databases had nobody.",
    doc: <div className="os-doc"><p>Careers</p><b>11 open jobs</b>{["Night picker", "Night packer", "Shift lead", "Forklift driver"].map((x) => <span key={x}>{x}</span>)}</div>,
    rows: [{ n: "Brindlewood Pet Food", w: "11 jobs, new site" }, { n: "Gantry Street Logistics", w: "22 jobs", out: "Does its own staffing" }, { n: "Hollin Kitchens", w: "4 jobs, second shift" }, { n: "Parcelway", w: "9 jobs", out: "An agency posted them" }] },
  { tab: "Trade shows", tone: 2, who: "Ines Carvalho", role: "Plant manager", why: "Showing a new line in hall 4", found: "From the exhibitor list, before the show opens.",
    doc: <div className="os-doc is-hall"><p>Hall 4, exhibitors</p><div>{Array.from({ length: 15 }, (_, k) => <i key={k} className={[2, 7, 11].includes(k) ? "on" : ""}>{401 + k}</i>)}</div></div>,
    rows: [{ n: "Hollin Kitchens", w: "Stand 403" }, { n: "Brightside Media", w: "Stand 405", out: "Sells, doesn’t buy" }, { n: "Kestrel Parts", w: "Stand 408" }, { n: "Norrland Foods", w: "Stand 412" }] },
  { tab: "Your old leads", tone: 1, who: "Marcus Oyelaran", role: "Runs fulfilment", why: "Asked for a price in May, runs two buildings now", found: "He was in your inbox all along.",
    doc: <div className="os-doc"><p>leads-2026.csv</p><b>412 people</b>{["Asked once", "Went quiet", "Changed job", "Bought elsewhere"].map((x) => <span key={x}>{x}</span>)}</div>,
    rows: [{ n: "Quillan Outdoor", w: "Asked in May" }, { n: "Tarn & Vale", w: "Asked in March", out: "Closed last year" }, { n: "Lindqvist Foods", w: "New person in charge" }, { n: "Kestrel Parts", w: "Said: try me in January" }] },
  { tab: "Directories", tone: 3, who: "Priya Raman", role: "Owner", why: "Just added a second warehouse to her listing", found: "Listed by her trade association, on no database.",
    doc: <div className="os-doc is-map"><p>Member directory</p><div>{[[22, 30], [54, 22], [70, 58], [36, 66], [84, 34], [14, 76]].map(([x, y], k) => <i key={k} className={k === 2 ? "on" : ""} style={{ left: `${x}%`, top: `${y}%` }} />)}</div></div>,
    rows: [{ n: "Norrland Foods", w: "Two warehouses" }, { n: "Alder Supply", w: "One warehouse", out: "Too small for you" }, { n: "Brindlewood Pet Food", w: "Two warehouses", out: "Already writing to them" }, { n: "Hollin Kitchens", w: "Two warehouses" }] },
  { tab: "You name them", tone: 4, who: "Tom Brandt", role: "Head of operations", why: "New in the job since November", found: "You gave us the company. We found who decides.",
    doc: <div className="os-doc"><p>Your wish list</p><b>25 companies</b>{["Kestrel Parts", "Norrland Foods", "Lindqvist Foods", "Tarn & Vale"].map((x) => <span key={x}>{x}</span>)}</div>,
    rows: [{ n: "Kestrel Parts", w: "New head of operations" }, { n: "Lindqvist Foods", w: "Second site in spring" }, { n: "Norrland Foods", w: "Hiring for nights" }, { n: "Tarn & Vale", w: "Nothing new", out: "We wait for a reason" }] },
];
export function Buyers() {
  const { ref, i, go, calm } = useLoop(FROM.length, 4600, { rest: 0 }); const f = FROM[i];
  return (
    <Room id="buyers">
      <Head title="Your buyers are out there. We know where to look." sub="A name is not enough. We look for the one reason to write today." />
      <div ref={ref}>
        <Tabs label="Where we look" items={FROM.map((x) => x.tab)} i={i} go={go} />
        <div className="os-find" key={i}>
          <div className={calm ? "" : "k-left"}>{f.doc}</div>
          <ul className="os-rows">{f.rows.map((r, k) => <li key={r.n} className={`${r.out ? "is-out" : ""} ${calm ? "" : "k-up"}`} style={{ animationDelay: `${0.2 + k * 0.16}s` }}>{r.out ? <Cross /> : <Tick />}<b>{r.n}</b><span>{r.out ?? r.w}</span></li>)}</ul>
          <div className={`os-person ${calm ? "" : "k-pop"}`} style={{ animationDelay: ".9s" }}><Face name={f.who} s={64} tone={f.tone} /><h3>{f.who}</h3><p>{f.role}</p><p className="os-why">{f.why}</p><small>{f.found}</small></div>
        </div>
      </div>
      <Ex>Example. The companies and people are made up, the sources are the ones we use.</Ex>
    </Room>
  );
}

/* ================================================================== 2. two channels, one conversation */
const DAYS = ["Day 1", "Day 2", "Day 4", "Day 7", "They answer"];
const SIDE = [
  <Win key="1" app="gmail" title="night shift, Grove City"><p>Dana,</p><p>Eleven night shift jobs went up for Grove City in nine days.</p></Win>,
  <Win key="2" app="linkedin" title="Invitation from you"><p>Hi Dana, I wrote to you about the Grove City night shift. Good to connect here too.</p></Win>,
  <Win key="3" app="linkedin" title="Dana accepted"><p>Thanks, Dana. This is the plan we used in Columbus, two pages. Useful for Grove City?</p></Win>,
  <Win key="4" app="gmail" title="Re: night shift, Grove City"><p>One thing I left out: the first crew can start on a Monday.</p></Win>,
  <Win key="5" app="gmail" title="Dana answered"><p>Sure, send it. Thursday after 2 works.</p></Win>,
];
export function Channels() {
  return (
    <Room id="channels" tone="ink">
      <Head title="Email and LinkedIn, acting like one person." sub="They see your name in two places. When they answer in one, we stop the other." />
      <Duo label="The days" steps={DAYS} ms={[3000, 3000, 3000, 3000, 4600]}
        stage={(i) => (
          <div className={`os-lanes ${i === 4 ? "is-stop" : ""}`}>
            {([["gmail", "Email", [0, 3, 4]], ["linkedin", "LinkedIn", [1, 2]]] as const).map(([a, n, on]) => <div key={n} className="os-lane"><span><App n={a} s={34} />{n}</span><div>{DAYS.slice(0, 5).map((d, k) => <i key={d} className={`${(on as readonly number[]).includes(k) ? "has" : ""} ${at(k, i)} ${k === 4 ? "is-yes" : ""}`}>{(on as readonly number[]).includes(k) && (k === 4 ? "Yes" : ["Email", "Invite", "Message", "Follow-up"][k])}</i>)}</div></div>)}
            <p className="os-quiet">{i === 4 ? "She answered by email. LinkedIn stops." : ["First an email.", "Then a hello from your own profile.", "She accepts, and gets the plan.", "One follow-up. Then we leave her alone."][i]}</p>
          </div>)}
        side={(i) => <div className="os-side"><p className="os-sees"><Face name="Dana Whitlock" s={44} />What Dana sees</p><div key={i} className="k-up">{SIDE[i]}</div><p className="os-when">{["Tuesday, 9:04", "Wednesday, 8:40", "Friday, 11:15", "Monday, 9:30", "Monday, 11:20"][i]}</p></div>} />
      <Ex>Example. LinkedIn runs from your own profile, in words you approved. There you answer, and we tell you who wrote.</Ex>
    </Room>
  );
}

/* ================================================================== 3. copy with a reason behind each line, in three tactics we really use */
type Line = { t: string; why: string; from: string };
const TACTICS: { tab: string; subject: string; to: string; sign: string; lines: Line[] }[] = [
  { tab: "A fresh reason", subject: "night shift, Grove City", to: "Dana Whitlock", sign: "Sam", lines: [
    { t: "Dana,", why: "The right person", from: "Quoted in the local paper" },
    { t: "Eleven night shift jobs went up for Grove City in nine days.", why: "It just happened", from: "Their careers page" },
    { t: "Your first site took about four months to fill, and peak season is closer than that.", why: "What it costs them", from: "Old copies of the same page" },
    { t: "We staffed two pet food warehouses in Ohio last year, nights included.", why: "Why you", from: "Your own client list" },
    { t: "Want the plan we used there?", why: "An easy yes", from: "Your own files" } ] },
  { tab: "Something for them", subject: "a shift plan for two buildings", to: "Ines Carvalho", sign: "Sam", lines: [
    { t: "Ines,", why: "The right person", from: "On your stand list for the show" },
    { t: "You added a second shift in May and still run one rota for both.", why: "We looked closely", from: "Their job ads, two of them" },
    { t: "So I drew one that covers both with the 46 people you have.", why: "Work, before they ask", from: "Made by us for this one email" },
    { t: "Shall I send it over?", why: "An easy yes", from: "No call, no form" } ] },
  { tab: "What AI says about them", subject: "who ChatGPT names in Copenhagen", to: "Astrid, a consultancy", sign: "Sam", lines: [
    { t: "Astrid,", why: "The right person", from: "She owns the firm and signs the reports" },
    { t: "I asked ChatGPT who helps Danish factories choose new planning software.", why: "She’ll want to know", from: "We ask it for every person" },
    { t: "It named three firms. Yours wasn’t one.", why: "True, and it stings", from: "The answer, saved with its date" },
    { t: "Want to see what it said, and why it picked those three?", why: "An easy yes", from: "It’s two pages, ready" } ] },
];
export function Copy() {
  const [t, setT] = useState(0), T = TACTICS[t];
  const { ref, i, go, play, calm, touched } = useLoop(5, 2700, { rest: 1 }); const k = Math.min(i, T.lines.length - 1);
  useEffect(() => { if (calm || touched || i !== 4) return; const x = setTimeout(() => setT((v) => (v + 1) % TACTICS.length), 2600); return () => clearTimeout(x); }, [i, calm, touched]);
  return (
    <Room id="copy" tone="paper">
      <Head title="Every line in the email has a reason." sub="We research the person first. Then we pick the way in." />
      <div ref={ref}>
        <Tabs label="Ways in" items={TACTICS.map((x) => x.tab)} i={t} go={(x) => { setT(x); play(0); }} />
        <div className="os-copy">
          <div className="os-letter" key={t}><p className="os-to"><App n="gmail" s={20} /><b>{T.subject}</b><span>to {T.to}</span></p>{T.lines.map((l, n) => <button type="button" key={l.t} className={n === k ? "on" : ""} onClick={() => go(n)}>{l.t}</button>)}<p className="os-sign">{T.sign}</p></div>
          <div className="os-reason" key={`${t}${k}`}><span>Line {k + 1}</span><h3 className={calm ? "" : "k-up"}>{T.lines[k].why}</h3><p>{T.lines[k].from}</p></div>
        </div>
      </div>
      <div className="os-test">
        <h3>And we keep it short, because we tested it.</h3>
        <div>{[{ w: 54, v: 85.2, s: "85%" }, { w: 84, v: 9.5, s: "9.5%" }].map((x) => <p key={x.w}><b>{x.w} words</b><span><i style={{ width: `${x.v}%` }} /></span><em>{x.s}</em></p>)}</div>
        <small>Reached a Microsoft inbox. Same pitch, same senders, our own test, September 2026.</small>
      </div>
      <Ex>The emails are examples for made up companies. The three ways in are ones we use.</Ex>
    </Room>
  );
}

/* ================================================================== 4. Penn */
type Msg = { by: "them" | "penn" | "you" | "sys"; t: React.ReactNode };
const SCENES: { tab: string; mood: Mood[]; does: string[]; talk: Msg[] }[] = [
  { tab: "He reads up first", mood: ["reading", "reading", "thinking", "happy"], does: ["Reads Dana’s website and profile", "Reads every email you two sent", "Checks when you’re free"],
    talk: [{ by: "them", t: "Sure, send it. What would you do differently for Grove City?" }, { by: "sys", t: "Read: her site, 2 emails, your notes from Columbus, your calendar" }, { by: "penn", t: "In Columbus we trained on day shift first. Grove City opens at night, so we’d start with four people who’ve done it before. Two pages attached. Thursday at 2:30?" }] },
  { tab: "The hard question", mood: ["thinking", "thinking", "neutral", "proud"], does: ["Sees it’s about your price", "Holds it and asks you on Slack", "Sends it in your words"],
    talk: [{ by: "them", t: "We pay $3 an hour less today. Can you match it?" }, { by: "sys", t: <>Penn to you: <b>Marcus wants $3 less. Yes, no, or your words?</b></> }, { by: "you", t: "Yes, for three months" }, { by: "penn", t: "We can, for your first three months. After that it’s the normal rate. Does that work?" }] },
  { tab: "“Show me something”", mood: ["reading", "thinking", "reading", "celebrating"], does: ["Picks the example that fits", "Puts their numbers in", "Sends it in the thread"],
    talk: [{ by: "them", t: "Do you have anything for a site our size?" }, { by: "sys", t: <span className="os-made"><i /><span><b>Night shift plan, 120 people</b>Made for Hollin Kitchens</span></span> }, { by: "penn", t: "I put your numbers in: 120 people, two shifts, first crew in three weeks." }] },
  { tab: "They go quiet", mood: ["sleeping", "thinking", "reading", "waving"], does: ["Waits, doesn’t nag", "Comes back with something new", "Stops when it would annoy them"],
    talk: [{ by: "sys", t: "Day 3. Nothing. Penn waits." }, { by: "sys", t: "Day 8. Their second site made the news." }, { by: "penn", t: "Saw Grove City opens in March. The plan still fits, I moved the dates. Worth 15 minutes?" }, { by: "them", t: "Good timing. Tuesday?" }] },
];
export function PennRoom() {
  const [s, setS] = useState(0); const sc = SCENES[s]; const n = 4;
  const { ref, i, play, calm, touched } = useLoop(n, [2200, 2600, 2800, 6000]);
  useEffect(() => { if (!calm && !touched && i === n - 1) { const t = setTimeout(() => { setS((x) => (x + 1) % SCENES.length); }, 8000); return () => clearTimeout(t); } }, [i, calm, touched]);
  const seen = calm ? sc.talk.length : Math.min(sc.talk.length, i + (sc.talk.length > 3 ? 1 : 0) + 1);
  return (
    <Room id="penn" tone="red" className="os-penn">
      <div ref={ref} className="os-pgrid">
        <div>
          <Head title="Penn gets them from a reply to a call." sub="Penn is our agent: software that reads every reply, day and night. Pick a situation." />
          <Tabs label="Situations" items={SCENES.map((x) => x.tab)} i={s} go={(k) => { setS(k); play(0); }} />
          <div className="os-pdoes"><Penn mood={sc.mood[i]} s={148} /><ul>{sc.does.map((d, k) => <li key={d} className={at(k, i, calm)}><i>{(calm || k < i) && <Tick s={14} />}</i>{d}</li>)}</ul></div>
          <p className="os-pgo"><Go href={START.outbound.href} light>{START.outbound.label}</Go><Quiet href={PENN_SITE}>Meet Penn</Quiet></p>
        </div>
        <div className="os-talk" key={s}><p className="os-th"><App n="gmail" s={19} />The conversation</p>{sc.talk.map((m, k) => <div key={k} className={`m is-${m.by} ${k < seen ? "in" : ""}`}>{m.t}</div>)}</div>
      </div>
      <Ex>Examples. Replies wait for your yes too, until you tell Penn he can answer alone. You agree first what he may send.</Ex>
    </Room>
  );
}

/* ================================================================== 5. delivery: a field of inboxes */
const ST = ["New domains", "Warm-up", "30 a day", "Daily check", "Spares"];
const LINE = [
  ["Twelve new domains", "We send from domains made for it. Yours never sends one cold email."],
  ["98 out of 100", "An inbox waits until its warm-up score is there. Until then it sends nothing."],
  ["Many inboxes, few emails each", "Many small senders look like people. One big one looks like spam."],
  ["Every inbox, every morning", "We check where our emails really land. This one started to slip, so it’s out the same morning."],
  ["A warm spare is waiting", "One gets tired, it rests. A warm spare takes its place."],
];
export function Delivery() {
  return (
    <Room id="delivery">
      <Head title="Thousands of emails. Built to arrive." sub="From new domains, never from yours. This runs under every campaign, so you don’t have to think about it." />
      <Duo flip label="How delivery works" steps={ST} ms={4200}
        stage={(i) => (
          <div className={`os-field s${i}`}>
            <div className="os-own"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 10V8a6 6 0 0 1 12 0v2m-13 0h14v10H5z" /></svg><b>yourcompany.com</b><span>Never used</span></div>
            <div className="os-iso" aria-hidden="true">{Array.from({ length: 24 }, (_, k) => <i key={k} className={k === 9 ? "is-tired" : k === 23 ? "is-spare" : ""} style={{ "--h": `${[20, 34, 26, 40, 30, 22, 38, 28, 36, 30, 24, 40, 32, 26, 36, 22, 30, 38, 26, 34, 28, 40, 24, 32][k]}px`, "--d": `${(k % 6) * 60 + Math.floor(k / 6) * 90}ms` } as React.CSSProperties}><u /><s /><b /></i>)}</div>
          </div>)}
        side={(i) => <div className="os-dside k-up" key={i}><b>{LINE[i][0]}</b><p>{LINE[i][1]}</p>{i >= 2 && <ul className="os-check">{[["Warm-up score", "98 or more"], ["Bounces", "under 3%"], ["Our test emails", i === 3 ? "one fell in spam" : "in the inbox"]].map(([a, b], k) => <li key={a} className={i === 3 && k === 2 ? "bad" : ""}>{i === 3 && k === 2 ? <Cross s={16} /> : <Tick s={16} />}{a}<b>{b}</b></li>)}</ul>}{i === 3 && <SlackMsg channel="inbox-check" when="6:00 AM">Inbox 10 is out. It rests from today.</SlackMsg>}{i === 4 && <SlackMsg channel="inbox-check" when="6:02 AM">Spare 24 is in. Nobody noticed a thing.</SlackMsg>}</div>} />
      <Ex>The setup for 15,000 emails a month. A smaller campaign needs fewer inboxes.</Ex>
      <p className="os-more"><Quiet href={INFRA_SITE}>Walk through the whole setup</Quiet></p>
    </Room>
  );
}

/* ================================================================== 6. how we decide */
const SAW = [
  { n: "0 of 1,457", saw: "were interested. Companies that had just raised money.", did: "We dropped it.", why: "Our guess: everybody writes to them that week." },
  { n: "686", saw: "“I left the company” replies named somebody else.", did: "We write to that person.", why: "It looks like a dead end. It’s a new name." },
  { n: "1 in 22", saw: "were interested in trying something free. Across everything it’s about 1 in 200.", did: "We start with an easy yes.", why: "The call comes after they’ve seen it." },
];
export function Decide() {
  return (
    <Room id="decide" tone="ink">
      <Head title="A tool sends. We change our minds." sub="Three things our own campaigns taught us." />
      <div className="os-saw">{SAW.map((x) => <article key={x.n}><b>{x.n}</b><p>{x.saw}</p><h3>{x.did}</h3><span>{x.why}</span></article>)}</div>
    </Room>
  );
}
