"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { CLIPS, Play, useWatch, type Clip } from "@/components/lab/proof/Watch";
import { HOLDS, START } from "../offers";
import { App, at, Cross, Ex, Face, Head, Penn, Quiet, Room, SlackMsg, Tick, useLoop, type AppName } from "../kit";
import { cls, Cover, Door, GptBit, Loop, MailBit, PostBit, ToolBit, You } from "./pieces";

/* ================================================================== right below: Sophiya's six living cards, in three groups */
const SIX: { g: string; say: string; tone: string; items: { href: string; name: string; line: string; node: ReactNode }[] }[] = [
  { g: "Outbound", say: "We go and find them", tone: "ink", items: [
    { href: "#outbound", name: "Email and LinkedIn", line: "To people you’d love to sell to.", node: <div className="h6-mail"><MailBit answer={false} /><p className="h6-acc"><App n="linkedin" s={26} /><span><b>Priya accepted</b>your invitation</span><Tick /></p></div> },
    { href: "#outbound", name: "Every email answered", line: "Until there’s a call.", node: <div className="h6-chat"><p>Can you do two sites?</p><p><Penn mood="happy" s={44} />We can. Thursday at 2:30?</p><p>Works!</p></div> } ] },
  { g: "Inbound", say: "They come to you", tone: "paper", items: [
    { href: "#inbound", name: "Articles AI reads", line: "So ChatGPT and Google bring you up.", node: <div className="h6-gpt"><GptBit /></div> },
    { href: "#inbound", name: "Small apps that collect leads", line: "They use it. You get the name.", node: <div className="h6-tool"><ToolBit /></div> } ] },
  { g: "Authority", say: "They know your name", tone: "red", items: [
    { href: "#authority", name: "Posts in your name", line: "From what you tell us, not from thin air.", node: <div className="h6-post"><PostBit /></div> },
    { href: "#authority", name: "Animated films", line: "The thing people send to each other.", node: <div className="h6-film"><Loop name="empty-hands" label="One of our films, playing" /></div> } ] },
];
export function Six() {
  const { ref, i, calm } = useLoop(6, 2300, { rest: -1 });
  return (
    <section className="h6" id="one-look"><div className="pp-in">
      <Head title="The marketing you never get to. Done." center />
      <div className="h6-g" ref={ref}>{SIX.map((g, a) => (
        <div key={g.g} className={`h6-col is-${g.tone}`}><div className="h6-h"><h3>{g.say}</h3><p>{g.g}</p></div>
          {g.items.map((x, b) => <a key={x.name} href={x.href} className={cls(!calm && i === b * 3 + a && "is-on")}><div className="h6-pic" aria-hidden="true">{x.node}</div><h4>{x.name}</h4><p>{x.line}</p></a>)}
        </div>))}</div>
    </div></section>
  );
}

/* ================================================================== outbound: your phone, while you are at a customer */
const PUSH: { app: AppName; from: string; t: string; say: string; min: string }[] = [
  { app: "gmail", from: "Priya Raman", t: "11:52", say: "Can you check two sites in one week?", min: "11:52" },
  { app: "slack", from: "Penn, in # your-leads", t: "11:54", say: "I said yes and offered Thursday.", min: "11:54" },
  { app: "gmail", from: "Priya Raman", t: "12:10", say: "Thursday at 2:30 is good.", min: "12:10" },
  { app: "gmail", from: "BleedAI, by email", t: "12:11", say: "Priya said yes. Thursday at 2:30, two sites.", min: "12:11" },
];
export function OutRoom() {
  const { ref, i, calm } = useLoop(5, [1500, 1700, 1700, 2000, 5400], { loop: false }), n = Math.min(i + 1, 4);
  return (
    <Room id="outbound" tone="ink" className="ho" flush>
      <div className="ho-g" ref={ref}>
        <div className="ho-t"><Head title="You’re with a customer. Penn books the call." sub="We find your buyers and write to them. When one writes back, Penn answers. He’s our agent: software that reads and answers email." />
          <p className="ho-yes">His answers wait for your yes, until you tell him he can answer alone. You hear it in Slack, or by email.</p>
          <Quiet href="/outbound/">See how outbound works</Quiet>
          <Ex>Example. Priya is made up.</Ex></div>
        <div className="ho-penn"><Penn mood={(["reading", "happy", "thinking", "celebrating", "proud"] as const)[i]} s={210} /></div>
        <div className="ho-phone"><div className="ho-scr"><p className="ho-date">Tuesday, January 12</p><p className="ho-clock" key={PUSH[n - 1].min}>{PUSH[n - 1].min}</p>
          <ul>{PUSH.map((p, k) => <li key={p.say} className={cls(k < n && "in", !calm && k === n - 1 && i < 4 && "is-new", k === 3 && "is-cal")}><App n={p.app} s={34} /><p><b>{p.from}</b><time>{p.t}</time><span>{p.say}</span></p></li>)}</ul></div></div>
      </div>
    </Room>
  );
}

/* ================================================================== inbound: the answer with the visitor's own name in it */
export function InRoom() {
  const { ref, i, calm } = useLoop(5, [500, 600, 1900, 2000, 7000], { loop: false }), [raw, setRaw] = useState(""), name = raw.trim() || "Your company", is = (k: number) => calm || i >= k || raw.trim() !== "";
  return (
    <Room id="inbound" tone="paper" className="hi">
      <Head title="They ask ChatGPT. Let’s get you in the answer." sub="We write the pages it reads, and check who it names." center />
      <div className="hi-g" ref={ref}>
        <div className="hi-win">
          <p className="hi-bar"><App n="chatgpt" s={24} /><b>ChatGPT</b><label><span>Try it with your name</span><input value={raw} onChange={(e) => setRaw(e.target.value)} maxLength={30} placeholder="Your company" autoComplete="organization" spellCheck={false} /></label></p>
          <p className="hi-q">Who helps Danish food brands sell in Germany?</p>
          <div className="hi-a">
            <p className={cls("hi-l", is(1) && "in")}>For a first year in Germany, I’d start here:</p>
            <p className={cls("hi-l is-me", is(2) && "in")}><b>{name}</b><span>Works with small food brands, and shows what the first year costs, month by month.</span><em className={cls(is(3) && "in")}><App n="google" s={16} />What a first year in Germany costs <i>yourcompany.com</i></em></p>
            <p className={cls("hi-l", is(2) && "in")}>There are also two bigger firms that mostly work with supermarkets.</p>
          </div>
        </div>
        <div className={cls("hi-lead", is(4) && "in")}><Face name="Ines Carvalho" tone={2} s={48} /><p><b>Ines came from ChatGPT</b>She read your article and left her email.</p><App n="slack" s={26} /></div>
      </div>
      <div className="hi-f"><Ex>Example: a consultancy in Copenhagen. Nobody can promise what ChatGPT says.</Ex><p><Quiet href="/get-recommended-by-ai/">See how AI gets your name</Quiet><Quiet href="/inbound-engine/">See how inbound works</Quiet></p></div>
    </Room>
  );
}

/* ================================================================== authority: a real film, and press play */
const FILMS = [
  { id: "circle-back", name: "Let’s circle back", line: "Two nice people. Nobody can say no." },
  { id: "empty-hands", name: "If people followed up in real life", line: "Hi, just ringing this bell again." },
  { id: "just-say-ovens", name: "Just say ovens", line: "So, what do you do?" },
];
export function AuRoom() {
  const [k, setK] = useState(0), [loud, setLoud] = useState(false), f = FILMS[k];
  return (
    <Room id="authority" tone="red" className="hu">
      <div className="hu-g">
        <div className="hu-post"><p className="hu-by">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/rb/taha-face.webp" alt="" width={48} height={48} loading="lazy" /><span><b>Taha Anwar</b>Founder, BleedAI</span><App n="linkedin" s={26} /></p>
          <div className="hu-film" key={f.id + loud}>{loud ? <video src={`/images/lab-media/sound/${f.id}.mp4`} poster={`/images/lab-media/${f.id}.webp`} controls autoPlay playsInline aria-label={f.name} onEnded={() => setLoud(false)} /> : <><Loop big name={f.id} label={`${f.name}. ${f.line}`} /><button type="button" onClick={() => setLoud(true)}><Play />Play with sound</button></>}</div></div>
        <div className="hu-t"><Head title="Be the founder they’ve heard of." sub="Posts, animated films and comments in your name. You say yes, we put them out." />
          <p className="hu-pk">These films are ours. Pick one.</p>
          <div className="hu-pick" role="group" aria-label="Films">{FILMS.map((x, n) => <button key={x.id} type="button" aria-pressed={n === k} onClick={() => { setK(n); setLoud(false); }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/images/lab-media/wall/${x.id}.webp`} alt="" width={64} height={80} loading="lazy" /><span><b>{x.name}</b>{x.line}</span></button>)}</div>
          <Quiet href="/linkedin-authority/">See how authority works</Quiet></div>
      </div>
    </Room>
  );
}

/* ================================================================== a month: two hours of you, and everything else */
const MONTH: { you: string; us: [AppName, string][]; msg: ReactNode; when: string }[] = [
  { you: "You talk, we listen", us: [["linkedin", "Write your first posts"], ["gmail", "Find the people to write to"]], when: "Tue", msg: <>The story about the brick in the door is your <b>first post</b>.</> },
  { you: "You read and say yes", us: [["linkedin", "Posts go out"], ["google", "Your article goes live"]], when: "Wed", msg: <><b>Your article is live.</b> Three posts wait for your yes.</> },
  { you: "You say yes to the emails", us: [["gmail", "Emails start"], ["youtube", "Your film goes out"]], when: "Thu", msg: <><b>Priya wants a call.</b> She said Thursday at 2:30.</> },
  { you: "We talk about next month", us: [["gmail", "Drop what didn’t work"], ["gcal", "Plan the next month"]], when: "Fri", msg: <>The hiring emails did nothing. <b>We’re stopping them.</b></> },
];
export function Month() {
  const { ref, i, go, calm } = useLoop(4, 5200, { loop: false }), m = MONTH[i];
  return (
    <Room id="month" className="hq">
      <Head title="Your part: about two hours a month." sub="You talk, you say yes, you take the calls." />
      <div ref={ref} className="k-duo">
        <div className="k-long">
          <div className="k-steps" role="group" aria-label="A month">{MONTH.map((x, k) => <button key={x.you} type="button" aria-pressed={k === i} className={at(k, i)} onClick={() => go(k)}><i />Week {k + 1}</button>)}</div>
          <div className="k-stage hq-s">
            <div className="hq-you"><div className="hq-dial" style={{ "--p": (i + 1) / 4 } as CSSProperties}><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="86" /><circle className="on" cx="100" cy="100" r="86" pathLength={1} /></svg><p><b>{["30", "60", "90", "2"][i]}</b>{i === 3 ? "hours" : "minutes"}</p></div><h3 key={m.you} className={calm ? "" : "k-up"}>{m.you}</h3></div>
            <div className="hq-us"><h3>Meanwhile, we</h3><ul key={i}>{m.us.map(([a, t], k) => <li key={t} className={calm ? "" : "k-left"} style={{ animationDelay: `${0.2 + k * 0.35}s` }}><App n={a} s={34} />{t}</li>)}</ul></div>
          </div>
        </div>
        <div className="k-short hq-slack"><p className="hq-ch"><App n="slack" s={22} /># your-company</p><div key={i} className={calm ? "" : "k-up"}><SlackMsg when={m.when}>{m.msg}</SlackMsg></div><p className="hq-or">All three of us are in there. Don’t use Slack? You get it by email.</p></div>
      </div>
      <Ex>Example of a first month. New inboxes warm up for about two weeks, so emails start in week three.</Ex>
    </Room>
  );
}

/* ================================================================== you say yes: the client app */
const ASK = [
  { kind: "LinkedIn post", app: "linkedin" as AppName, when: "Goes out Tuesday at 9:00 AM", node: <><p className="hb-by"><You s={42} /><span><b>You</b>Founder</span></p><p>We found a fire door held open with a brick last week. Everybody knew. Nobody had told the boss.</p><p>Push two quarters into the gap of yours. If they fit, so does smoke.</p><Door /></> },
  { kind: "Article", app: "google" as AppName, when: "Goes live on your website Wednesday", node: <><Cover /><p>You need two coins and ten minutes. Start with the door people use the most.</p><p>Open it all the way and let go. If it doesn’t close by itself, you can stop here and call somebody.</p></> },
  { kind: "First email", app: "gmail" as AppName, when: "Starts Monday, to the 60 people you saw", node: <><p className="hb-top"><b>fire doors, site two</b></p><p>Priya,</p><p>Your second site opens in March. Who signs off the fire doors?</p><p>We check them for warehouses in Ohio. Want the list we use, so you can look first?</p></> },
];
export function Yes() {
  const { ref, i, go, calm } = useLoop(6, 3000, { rest: 0, loop: false }), k = Math.floor(i / 2), yes = i % 2 === 1, a = ASK[k], [chg, setChg] = useState(false), t = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(t.current), []);
  const say = () => { setChg(false); go(k * 2 + 1); clearTimeout(t.current); t.current = setTimeout(() => go(((k + 1) % 3) * 2), 1700); };
  return (
    <Room id="yes" tone="paper" className="hy">
      <div className="hy-g" ref={ref}>
        <div className="hy-t"><Head title="You say yes, or it doesn’t go out." sub="Every post, comment, article, film and first email waits for you. Go on, press it." />
          <div className="hy-do"><button type="button" className={cls("hy-yes", yes && "is-yes")} onClick={say}><Tick s={34} />{yes ? "Approved" : "Yes"}</button><button type="button" className="hy-no" aria-pressed={chg} onClick={() => { go(k * 2); setChg(true); }}>Change it</button></div>
          <p className="hy-when" aria-live="polite">{chg ? "Tell us in one line, like you’d tell a colleague. It comes back changed." : yes ? a.when : "Nothing happens until you press."}</p>
          <p className="hy-re">Replies to emails wait for you too, until you tell Penn he can answer alone.</p></div>
        <div className="hy-app"><p className="hy-bar"><span>app.bleedai.com</span><b>{3 - k} waiting for you</b></p>
          <div className="hy-pile"><i /><i /><div key={k} className={cls("hy-it", !calm && "k-up", yes && "is-yes")}><p className="hy-k"><App n={a.app} s={24} /><b>{a.kind}</b></p><div className="hy-b hb">{a.node}</div><strong aria-hidden="true">Yes</strong></div></div></div>
      </div>
    </Room>
  );
}

/* ================================================================== how we decide: the 68 emails that stayed here. THE SIGNATURE ROOM: the one loud headline of the page. The struck line is the real one (post of 26 December 2026) */
export function Held() {
  const { ref, i, calm } = useLoop(3, [2400, 3600, 7000], { loop: false }), is = (k: number) => calm || i >= k;
  return (
    <Room id="decide" tone="ink" className="hd">
      <h2 className="pp-h2 hd-h"><b>68</b><span>emails we wrote and didn’t send.</span></h2>
      <div className="hd-g" ref={ref}>
        <p className="hd-s">One line in them was only mostly true. A tool would have pressed send.</p>
        <div className={cls("hd-mail", is(2) && "is-held")}><p className="hb-top"><App n="gmail" s={20} /><b>one question</b><span>{is(2) ? "Held back" : "Ready to send"}</span></p>
          <p>We asked ChatGPT the question your buyers would ask.</p><p className={cls("hd-line", is(1) && "on")}>Nobody owns that answer yet.</p>
          <div className={cls("hd-why", is(1) && "in")}><Cross s={22} /><p><b>In some answers it did mention a big name, in passing.</b>So we read every answer again, and wrote 46 of them from what it really said.</p></div></div>
      </div>
      <Ex>Our own campaign, December 2026. The email is shortened.</Ex>
    </Room>
  );
}

/* ================================================================== proof */
const PEOPLE: { clip: Clip; photo: string; co: string; say: string }[] = [
  { clip: CLIPS.martijn, photo: "martijn", co: "Group Effort, runs a conference", say: "“1st confirmed ticket sale through you!”" },
  { clip: CLIPS.alberto, photo: "alberto", co: "Minute Call", say: "On the advice he got from us" },
  { clip: CLIPS.ahmad, photo: "ahmad", co: "TEDx speaker and coach", say: "On getting his spam rate down" },
];
export function Proof() {
  const { watch, dialog } = useWatch();
  return (
    <Room id="proof" className="hp">
      <div className="hp-n"><b>529</b><div><h2>people wanted a software company’s free trial.</h2><p>One campaign, 11,436 people emailed. It’s our best one. Across everything since April, about 1 in 200 are interested. Without our best campaign, 1 in 300.</p></div></div>
      <h3 className="hp-h">Or ask them yourself.</h3>
      <div className="hp-g">{PEOPLE.map((p) => <button key={p.photo} type="button" onClick={() => watch(p.clip)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/images/lab-media/people/${p.photo}.webp`} alt="" width={840} height={1050} loading="lazy" /><span className="hp-play"><Play />Hear {p.clip.name.split(" ")[0]}</span><span className="hp-who"><b>{p.say}</b>{p.clip.name}, {p.co}</span></button>)}</div>
      {dialog}
    </Room>
  );
}

/* ================================================================== who you work with */
const US = [["taha", "Taha", "Founder", "Plans it with you and is on your calls."], ["sophiya", "Sophiya", "Strategy and content", "Turns what you tell us into words people read."], ["shahwaiz", "Shahwaiz", "Systems", "Keeps it all running and your emails arriving."]];
export function People() {
  return (
    <Room id="people" tone="paper" className="hw"><div className="hw-h"><Head title="Three people. You’ll know all of us." /><Quiet href="/about/">Meet the team</Quiet></div>
      <ul className="hw-g">{US.map(([p, n, r, l]) => <li key={p}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/images/rb/${p}.webp`} alt={`${n}, ${r}`} width={720} height={720} loading="lazy" /><h3>{n}</h3><b>{r}</b><p>{l}</p></li>)}</ul>
    </Room>
  );
}

/* ================================================================== the end: pick one of the three free starts */
const FREE: { id: "outbound" | "inbound" | "authority"; name: string; line: string; button: string; say: string; node: ReactNode }[] = [
  { id: "outbound", name: "An email campaign", line: "To up to 1,500 people, if you fit", button: "Start my free campaign", say: `${HOLDS.outbound.usual} Penn answers them, and you say yes to the emails first.`, node: <div className="he-a"><b>1,500</b><p><App n="gmail" s={28} /> by email</p></div> },
  { id: "inbound", name: "An app that collects leads", line: "Or a landing page. Yours to keep", button: "Build my free app", say: "It answers what your buyers ask, asks for their email, and sends you every name.", node: <div className="he-b"><ToolBit /></div> },
  { id: "authority", name: "A week of LinkedIn", line: "Three posts, five comments. Or one film", button: "Get my free week", say: "Written and designed by us. You say yes before anything goes out.", node: <div className="he-c"><Loop name="just-say-ovens" label="One of our films" /></div> },
];
export function End() {
  const [k, setK] = useState(0), [v, setV] = useState(""), f = FREE[k];
  const send = (e: React.FormEvent) => { e.preventDefault(); try { if (v.trim()) sessionStorage.setItem("fb-site", v.trim().slice(0, 200)); } catch { /* private window */ } window.location.href = START[f.id].href; };
  return (
    <Room id="start" tone="red" className="k-end he">
      <Head title="Pick what we make first. It’s free." center />
      <form onSubmit={send}>
        <fieldset className="he-g"><legend className="sr-only">Your free start</legend>{FREE.map((x, n) => <label key={x.id} className={cls(n === k && "is-on")}><input type="radio" name="free" value={x.id} checked={n === k} onChange={() => setK(n)} /><div aria-hidden="true">{x.node}</div><b>{x.name}</b><span>{x.line}</span><i>{n === k && <Tick s={17} />}</i></label>)}</fieldset>
        <div className="k-ask he-ask"><label><span>Your website</span><input value={v} onChange={(e) => setV(e.target.value)} placeholder="yourcompany.com" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} maxLength={200} /></label><button type="submit" className="pp-btn is-ink">{f.button}</button></div>
        <p className="he-say" aria-live="polite">{f.say}</p>
        <p className="k-note">No card. We look at every company first, and tell you honestly if it won’t work. <a href="/book-call/">Or talk to Taha first</a></p>
      </form>
    </Room>
  );
}
