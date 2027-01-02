"use client";
import { useEffect, useState, type ReactNode } from "react";
import { PENN_SITE } from "../offers";
import { App, at, Ex, Head, Penn, Room, Tabs, Tick, useLoop, Win } from "../kit";
import { Figure, Name } from "./heroes";
import { face, FIVE, type Id } from "./people";

/* eslint-disable @next/next/no-img-element */
/** False until the room has been on screen once, so a scene that draws itself starts in front of the visitor and not while nobody looks. */
function useSeen(on: boolean) { const [s, set] = useState(false); useEffect(() => { if (on) set(true); }, [on]); return s; }

/* ================================================================== 1. who does what: a name, a face, and what lands on your side */
const LANDS: Record<Id, ReactNode> = {
  taha: <Win app="gcal" title="First call with Taha" right="15 min"><ul className="at-ul"><li><Tick s={15} />What we found about your company</li><li><Tick s={15} />Five questions, at most</li><li><Tick s={15} />What we’d do first</li></ul></Win>,
  sophiya: <Win app="linkedin" title="Post for Thursday" right="waiting"><p className="at-big">“sure lets see it im not paying for anything” is a yes.</p><p className="at-btns"><i>Yes, post it</i><i>Not yet</i></p></Win>,
  shahwaiz: <Win title="Inboxes, this morning" right="all checked"><ul className="at-box">{Array.from({ length: 12 }, (_, k) => <li key={k} className={k === 7 ? "is-rest" : ""}><Tick s={14} /></li>)}</ul><p className="at-cap">Eleven sending, one resting</p></Win>,
  elara: <Win title="Brindlewood Pet Food" right="fits"><p className="at-big">11 night shift jobs in nine days</p><p className="at-cap">Who decides: Dana Whitlock, runs operations</p></Win>,
  penn: <Win app="gmail" title="Re: night shift, Grove City" right="2:04 AM"><p className="at-big">Here’s the plan for 20 people. Does Thursday at 2:30 work?</p></Win>,
};
export function Team() {
  const { ref, i, go, calm } = useLoop(FIVE.length, 4600, { rest: 0 });
  return (
    <Room id="team">
      <Head title="Here’s who works on yours." />
      <div className={`at-team ${calm ? "is-calm" : ""}`} ref={ref}>
        <div className="at-names" role="group" aria-label="The five of us">{FIVE.map((p, k) => <button key={p.id} type="button" aria-pressed={k === i} onClick={() => go(k)} aria-label={`${p.name}${p.agent ? " (agent)" : ""}`}><img src={face(p.id)} width={60} height={60} alt="" /><span><Name {...p} /></span></button>)}</div>
        <div className="at-cards">
          {FIVE.map((p, k) => (
            <article key={p.id} className={`at-card ${p.agent ? "is-agent" : ""} ${k === i ? "is-on" : ""}`}>
              <Figure id={p.id} />
              <div className="at-info"><h3><Name {...p} /></h3><p className="at-role">{p.role}</p><p className="at-line">{p.line}</p><div className={k === i && !calm ? "at-land k-up" : "at-land"}>{LANDS[p.id]}</div></div>
            </article>
          ))}
        </div>
      </div>
      <Ex>The windows show examples. Dana and Brindlewood are made up.</Ex>
    </Room>
  );
}

/* ================================================================== 2. Taha's story in four moments */
/* Sources: PROOF-AND-CREDIBILITY.md 1b (a million students); PROOF-COMMENT-FACTS.md academy-years (2018 to 2023) and one-marketplace; sales call 9 July 2026, 23:08
   ("I used to teach computer vision, then I created computer vision and natural language processing softwares for companies"); company founded 2021;
   posts 2026-12-22-journey-upwork and 2026-12-30-journey-losing-months (the article, the first paid month). */
const Dots = () => <div className="at-dots">{Array.from({ length: 20 }, (_, k) => <i key={k} style={{ animationDelay: `${k * 0.07}s` }} />)}<p><b>1,000,000</b> students. One dot is a thousand.</p></div>;
const SEEN: [string, number, number, number, number][] = [["person", 29, 4, 62, 88], ["laptop", 1, 61, 54, 38], ["plant", 17, 18, 25, 48], ["notebook", 56, 88, 28, 11]];
const Sees = () => <div className="at-sees"><img src="/images/rb/taha-desk.webp" width={1400} height={933} alt="Taha at his desk, with the boxes a computer draws around what it recognises" loading="lazy" />{SEEN.map(([n, x, y, w, h], k) => <i key={n} style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`, animationDelay: `${0.3 + k * 0.45}s` }}><b>{n}</b></i>)}</div>;
const Doors = () => <div className="at-doors"><div><p>Until May</p><img src="/images/upwork-icon.svg" width={74} height={74} alt="Upwork" loading="lazy" /><span>almost every client</span></div><svg viewBox="0 0 60 24" aria-hidden="true"><path d="M2 12h54M46 3l10 9-10 9" /></svg><div className="is-new"><p>Since June</p><App n="gmail" s={74} /><span>our own emails</span></div></div>;
const Gift = () => <div className="at-gift"><div className="k-up"><Win title="One finished article" right="sent before any money"><p className="at-h4">The answer their buyers kept asking for</p><p>Written for their own website. Ready to publish.</p></Win></div><p className="at-paid k-pop"><Tick s={22} /> They paid for their first month</p></div>;
const LIFE: { y: string; t: string; p: string; pic: ReactNode }[] = [
  { y: "2018", t: "I taught AI.", p: "I ran an academy for computer vision, the part of AI that sees. More than a million students learned from me.", pic: <Dots /> },
  { y: "2021", t: "Then I built it.", p: "I started BleedAI and made software for companies. It looked at pictures and read text.", pic: <Sees /> },
  { y: "May 2026", t: "Then I saw our weak spot.", p: "We found customers for other companies. Ours came from one marketplace. So we became our own first client.", pic: <Doors /> },
  { y: "Dec 2026", t: "Now we give first.", p: "A company had said yes and gone quiet. We made them something anyway. We’ve done it every week since.", pic: <Gift /> },
];
export function Story() {
  const { ref, i, go, calm, on } = useLoop(LIFE.length, [5200, 5200, 5200, 6800], { rest: 0 }), seen = useSeen(on);
  return (
    <Room id="story" tone="ink">
      <div ref={ref} className={`at-story ${calm ? "is-calm" : ""}`}>
        <Head title="I taught AI first. Then I put it to work." />
        <div className="at-life">
          {LIFE.map((m, k) => (calm || k === i) && (
            <article key={`${m.y}${seen}`} className={calm ? "" : "at-moment"}>
              <div><p className="at-year">{m.y}</p><h3>{m.t}</h3><p className="at-tell">{m.p}</p>{k === LIFE.length - 1 && <p className="at-sign"><img src={face("taha")} width={44} height={44} alt="" loading="lazy" />Taha</p>}</div>
              <div className="at-pic">{m.pic}</div>
            </article>
          ))}
        </div>
        {!calm && <div className="at-years" role="group" aria-label="Moments">{LIFE.map((m, k) => <button key={m.y} type="button" aria-pressed={k === i} className={at(k, i)} onClick={() => go(k)}><i />{m.y}</button>)}</div>}
      </div>
    </Room>
  );
}

/* ================================================================== 3. one piece of work, through three pairs of hands. Steps: about/howdata.ts, research D-service-truth 2b */
type Who = 0 | 1 | 2;
const HANDS: { n: string; l: string; f: Id[] }[] = [{ n: "Agents", l: "dig. They’re software.", f: ["elara", "penn"] }, { n: "We", l: "decide.", f: ["taha", "sophiya", "shahwaiz"] }, { n: "You", l: "say yes.", f: [] }];
type Step = { w: Who; t: string; doc: ReactNode };
const Mail = ({ yes }: { yes?: boolean }) => <div className="at-doc"><p className="at-doc-h"><App n="gmail" s={17} />night shift, Grove City</p><p>Dana, eleven night shift jobs went up for Grove City in nine days. Want the plan we used in Columbus?</p>{yes && <p className="at-btns k-pop"><i>Yes, send it</i></p>}</div>;
const Post = ({ yes }: { yes?: boolean }) => <div className="at-doc"><p className="at-doc-h"><App n="linkedin" s={17} />Your post for Tuesday</p><p>Every new client asks for a discount in week one. I stopped giving it. Here’s what happened.</p>{yes && <p className="at-btns k-pop"><i>Yes, post it</i></p>}</div>;
const WORK: { tab: string; steps: Step[] }[] = [
  { tab: "An email to a buyer", steps: [
    { w: 2, t: "say who you want to reach", doc: <div className="at-doc is-talk"><p>“Whoever runs operations at a food warehouse.”</p></div> },
    { w: 0, t: "find them and read up", doc: <div className="at-doc"><p className="at-doc-h"><Tick s={16} />Brindlewood Pet Food</p><p>11 night shift jobs in nine days. Dana Whitlock runs operations.</p></div> },
    { w: 1, t: "throw out who doesn’t fit", doc: <ul className="at-doc is-list"><li>Brindlewood Pet Food</li><li className="no">Gantry Street Logistics</li><li>Hollin Kitchens</li></ul> },
    { w: 0, t: "write the email", doc: <Mail /> },
    { w: 2, t: "read it: yes, or what’s off", doc: <Mail yes /> },
    { w: 0, t: "send it and answer the replies", doc: <div className="at-doc is-penn"><Penn mood="happy" s={62} /><p>Thursday at 2:30, Dana?</p></div> },
    { w: 2, t: "take the call", doc: <div className="at-doc is-penn"><App n="gcal" s={46} /><p>Dana Whitlock<br /><span>Thursday, 2:30 PM</span></p></div> },
  ] },
  { tab: "A LinkedIn post", steps: [
    { w: 1, t: "ask you questions for 30 minutes", doc: <div className="at-doc is-talk"><p>“What do new clients always get wrong?”</p></div> },
    { w: 2, t: "tell us what only you know", doc: <div className="at-doc is-talk"><p>“They all want a discount in week one. I stopped giving it.”</p></div> },
    { w: 0, t: "turn it into a post and a picture", doc: <Post /> },
    { w: 2, t: "say yes, or what to change", doc: <Post yes /> },
    { w: 0, t: "post it and count what worked", doc: <div className="at-doc is-penn"><App n="linkedin" s={46} /><p>It’s live<br /><span>Counted again on Friday</span></p></div> },
    { w: 1, t: "pick what to say next", doc: <div className="at-doc is-talk"><p>“Discounts got people talking. Next one: late payers.”</p></div> },
  ] },
];
export function Hands() {
  const [w, setW] = useState(0), steps = WORK[w].steps;
  const { ref, i, go, play, calm } = useLoop(steps.length, 2900, { rest: 0 });
  const k = Math.min(i, steps.length - 1), on = steps[k].w;
  const Who = ({ n }: { n: Who }) => <span className={`at-av w${n}`} aria-hidden="true">{HANDS[n].f.length ? HANDS[n].f.map((f) => <img key={f} src={face(f)} width={52} height={52} alt="" loading="lazy" />) : <b>You</b>}</span>;
  return (
    <Room id="how" tone="paper">
      <Head title={<>Agents dig. We decide.<br />You say yes.</>} />
      <div ref={ref}>
        <Tabs label="Pick a piece of work" items={WORK.map((x) => x.tab)} i={w} go={(x) => { setW(x); play(0); }} />
        <div className="at-hands">
          <div className={`at-hold w${on}`}>
            <p className="at-who"><Who n={on} /><span><strong>{HANDS[on].n}</strong> {HANDS[on].l}</span></p>
            <div key={`${w}-${k}`} className={calm ? "at-now" : "at-now k-pop"}>{steps[k].doc}</div>
          </div>
          <ol className="at-list">{steps.map((s, x) => <li key={s.t} className={at(x, k, calm)}><button type="button" aria-pressed={x === k} onClick={() => go(x)}><i className={`w${s.w}`} aria-hidden="true">{!calm && x < k ? <Tick s={14} /> : x + 1}</i><span><b>{["Agents", "We", "You"][s.w]}</b>{s.t}</span></button></li>)}</ol>
        </div>
      </div>
      <Ex>Example. Dana and the companies are made up.</Ex>
    </Room>
  );
}

/* ================================================================== 4. what we throw away. Sources: posts 2026-12-26-forty-held-emails (28 + 40 emails) and 2026-11-28-night-shift (20 drafts, 4 back) */
const CUT: { q: string; why: string }[] = [
  { q: "Nobody owns that answer yet.", why: "Mostly true. ChatGPT had named a big company in passing. 68 emails stayed home." },
  { q: "One free check that doubled our LinkedIn acceptance rate.", why: "We never measured that." },
  { q: "The lists got smaller. The replies didn’t.", why: "Sounds great. Nobody had counted the replies." },
];
const CUT_MS = [6200, 5000, 5000];
export function Bin() {
  const { ref, i, go, calm, on } = useLoop(CUT.length, CUT_MS, { rest: 0 }), seen = useSeen(on);
  return (
    <Room id="bin" tone="red">
      <Head title="We throw good lines away." />
      <div ref={ref} className={`at-bin ${calm ? "is-calm" : ""}`}>
        <div className="at-cut" key={calm ? "calm" : `${i}${seen}`}>{(calm ? CUT : [CUT[i]]).map((c) => <div key={c.q}><blockquote><div>“{c.q}”</div><div aria-hidden="true"><span>“{c.q}”</span></div></blockquote><p>{c.why}</p></div>)}</div>
        {!calm && <div className="at-dotnav" role="group" aria-label="Lines we cut">{CUT.map((c, k) => <button key={c.q} type="button" aria-pressed={k === i} aria-label={`Line ${k + 1}`} onClick={() => go(k)}><i /></button>)}</div>}
        <div className="at-counts">
          <figure><div aria-hidden="true">{Array.from({ length: 68 }, (_, k) => <svg key={k} viewBox="0 0 16 11"><path d="M0 0h16v11H0z" /><path d="M1 1l7 5 7-5" /></svg>)}</div><figcaption><b>68</b> emails held back for one line</figcaption></figure>
          <figure className="is-pages"><div aria-hidden="true">{Array.from({ length: 20 }, (_, k) => <i key={k} className={[3, 8, 14, 17].includes(k) ? "no" : ""} />)}</div><figcaption><b>4 of 20</b> post drafts sent back</figcaption></figure>
        </div>
      </div>
    </Room>
  );
}

/* ================================================================== 5. talk to one of us */
export function Talk() {
  return (
    <Room id="talk">
      <div className="at-talk">
        <div className="at-talk-pic"><Figure id="taha" /></div>
        <div>
          <Head title="Talk to one of us." />
          <ul>
            <li><a href="/book-call/"><img src={face("taha")} width={52} height={52} alt="" loading="lazy" /><b>15 minutes with Taha</b><span>He’ll have looked at your company first.</span></a></li>
            <li><a href="mailto:contact@bleedai.com"><App n="gmail" s={34} /><b>contact@bleedai.com</b><span>For everything that isn’t a call.</span></a></li>
            <li><a href="https://www.linkedin.com/in/taha-outbound" target="_blank" rel="noopener noreferrer"><App n="linkedin" s={36} /><b>Taha on LinkedIn</b><span>What we test, and what went wrong.</span></a></li>
            <li><a href={PENN_SITE}><img src={face("penn")} width={52} height={52} alt="" loading="lazy" /><b>Penn (agent)</b><span>See what he does all night.</span></a></li>
          </ul>
          <p className="at-legal">BleedAI is a Wyoming-registered LLC. We started in 2021 and the team works remotely. <a className="pp-link" href="https://clutch.co/profile/bleed-ai" target="_blank" rel="noopener noreferrer">5.0 on Clutch</a>, <a className="pp-link" href="https://www.upwork.com/freelancers/~01205b53aeda887582" target="_blank" rel="noopener noreferrer">4.9 on Upwork</a>, on Taha’s profile.</p>
        </div>
      </div>
    </Room>
  );
}
