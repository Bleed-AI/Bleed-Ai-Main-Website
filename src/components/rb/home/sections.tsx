"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { CLIPS, Play, useWatch, type Clip } from "@/components/lab/proof/Watch";
import { START } from "../offers";
import { App, at, Cross, Duo, Ex, Face, Head, Penn, Quiet, Room, SlackMsg, Tick, useLoop, type AppName } from "../kit";
import { cls, Cover, Door, GptBit, Loop, MailBit, PostBit, ToolBit, You } from "./pieces";

/* ================================================================== right below: Sophiya's six living cards, in three groups */
const SIX: { g: string; say: string; tone: string; items: { href: string; name: string; line: string; node: ReactNode }[] }[] = [
  { g: "Outbound", say: "We go and find them.", tone: "ink", items: [
    { href: "#outbound", name: "Email and LinkedIn", line: "To people you’d love to sell to.", node: <div className="h6-mail"><MailBit answer={false} /><p className="h6-acc"><App n="linkedin" s={26} /><span><b>Priya accepted</b>your invitation</span><Tick /></p></div> },
    { href: "#outbound", name: "Every email answered", line: "Until there’s a call in your calendar.", node: <div className="h6-chat"><p>Can you do two sites?</p><p><Penn mood="happy" s={44} />We can. Thursday at 2:30?</p><p>Works!</p></div> } ] },
  { g: "Inbound", say: "They come to you.", tone: "paper", items: [
    { href: "#inbound", name: "Articles AI reads", line: "So ChatGPT and Google bring you up.", node: <div className="h6-gpt"><GptBit /></div> },
    { href: "#inbound", name: "Small apps that collect leads", line: "They use it. You get the name.", node: <div className="h6-tool"><ToolBit /></div> } ] },
  { g: "Authority", say: "They already know your name.", tone: "red", items: [
    { href: "#authority", name: "Posts in your name", line: "From what you tell us, not from thin air.", node: <div className="h6-post"><PostBit /></div> },
    { href: "#authority", name: "Animated films", line: "The thing people send to each other.", node: <div className="h6-film"><Loop name="empty-hands" label="One of our films, playing" /></div> } ] },
];
export function Six() {
  const { ref, i, calm } = useLoop(6, 2300, { rest: -1 });
  return (
    <section className="h6" id="one-look"><div className="pp-in">
      <Head title="All of your marketing. One team." center />
      <div className="h6-g" ref={ref}>{SIX.map((g, a) => (
        <div key={g.g} className={`h6-col is-${g.tone}`}><div className="h6-h"><h3>{g.g}</h3><p>{g.say}</p></div>
          {g.items.map((x, b) => <a key={x.name} href={x.href} className={cls(!calm && i === b * 3 + a && "is-on")}><div className="h6-pic" aria-hidden="true">{x.node}</div><h4>{x.name}</h4><p>{x.line}</p></a>)}
        </div>))}</div>
    </div></section>
  );
}

/* ================================================================== outbound: your phone, while you are at a customer */
const PUSH: { app: AppName; from: string; t: string; say: string; min: string }[] = [
  { app: "gmail", from: "Priya Raman", t: "11:52", say: "Can you check two sites in one week?", min: "11:52" },
  { app: "slack", from: "Penn, in # your-leads", t: "11:54", say: "I told her yes, sent how a check goes, and offered Thursday.", min: "11:54" },
  { app: "gmail", from: "Priya Raman", t: "12:10", say: "Thursday at 2:30 is good.", min: "12:10" },
  { app: "gcal", from: "New in your calendar", t: "12:11", say: "Call with Priya Raman, Thursday 2:30 PM", min: "12:11" },
];
export function OutRoom() {
  const { ref, i, calm } = useLoop(5, [1500, 1700, 1700, 2000, 5400]), n = Math.min(i + 1, 4);
  return (
    <Room id="outbound" tone="ink" className="ho" flush>
      <div className="ho-g" ref={ref}>
        <div className="ho-t"><Head title="You’re with a customer. Penn books the call." sub="We find your buyers and write to them. When one writes back, Penn, our agent, answers." />
          <Quiet href="/outbound/">See how outbound works</Quiet>
          <Ex>Example. Penn answers by himself or waits for your yes, you choose.</Ex></div>
        <div className="ho-penn"><Penn mood={(["reading", "happy", "thinking", "celebrating", "proud"] as const)[i]} s={210} /></div>
        <div className="ho-phone"><div className="ho-scr"><p className="ho-date">Tuesday, January 12</p><p className="ho-clock" key={PUSH[n - 1].min}>{PUSH[n - 1].min}</p>
          <ul>{PUSH.map((p, k) => <li key={p.say} className={cls(k < n && "in", !calm && k === n - 1 && i < 4 && "is-new", k === 3 && "is-cal")}><App n={p.app} s={34} /><p><b>{p.from}</b><time>{p.t}</time><span>{p.say}</span></p></li>)}</ul></div></div>
      </div>
    </Room>
  );
}

/* ================================================================== inbound: the answer with the visitor's own name in it */
export function InRoom() {
  const { ref, i, calm } = useLoop(5, [500, 600, 1900, 2000, 7000]), [raw, setRaw] = useState(""), name = raw.trim() || "Your company", is = (k: number) => calm || i >= k || raw.trim() !== "";
  return (
    <Room id="inbound" tone="paper" className="hi">
      <Head title="They ask ChatGPT. You’re in the answer." sub="We write the pages it reads and check who it names. Nobody can promise what it says." center />
      <div className="hi-g" ref={ref}>
        <div className="hi-win">
          <p className="hi-bar"><App n="chatgpt" s={24} /><b>ChatGPT</b><label><span>Try it with your name</span><input value={raw} onChange={(e) => setRaw(e.target.value)} maxLength={30} placeholder="Your company" autoComplete="organization" spellCheck={false} /></label></p>
          <p className="hi-q">Who checks fire doors for warehouses in Ohio? We have two sites.</p>
          <div className="hi-a">
            <p className={cls("hi-l", is(1) && "in")}>For two warehouses, I’d start here:</p>
            <p className={cls("hi-l is-me", is(2) && "in")}><b>{name}</b><span>Checks fire doors in warehouses, and shows how you can test your own in ten minutes first.</span><em className={cls(is(3) && "in")}><App n="google" s={16} />Will your fire doors pass? <i>yourcompany.com</i></em></p>
            <p className={cls("hi-l", is(2) && "in")}>There are also two bigger firms that mostly work for hospitals.</p>
          </div>
        </div>
        <div className={cls("hi-lead", is(4) && "in")}><Face name="Ines Carvalho" tone={2} s={48} /><p><b>Ines came from ChatGPT</b>She tested her doors on your page and left her email.</p><App n="slack" s={26} /></div>
      </div>
      <div className="hi-f"><Ex>Example. The companies and the answer are made up.</Ex><Quiet href="/inbound-engine/">See how inbound works</Quiet></div>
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
          <div className="hu-film" key={f.id + loud}>{loud ? <video src={`/images/lab-media/sound/${f.id}.mp4`} poster={`/images/lab-media/${f.id}.webp`} controls autoPlay playsInline aria-label={f.name} onEnded={() => setLoud(false)} /> : <><Loop name={f.id} label={`${f.name}. ${f.line}`} /><button type="button" onClick={() => setLoud(true)}><Play />Play with sound</button></>}</div></div>
        <div className="hu-t"><Head title="Be the founder they’ve heard of." sub="Posts, animated films and comments in your name. You say yes, we put them out." />
          <p className="hu-pk">These films are ours. Pick one.</p>
          <div className="hu-pick" role="group" aria-label="Films">{FILMS.map((x, n) => <button key={x.id} type="button" aria-pressed={n === k} onClick={() => { setK(n); setLoud(false); }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/images/lab-media/${x.id}.webp`} alt="" width={64} height={80} loading="lazy" /><span><b>{x.name}</b>{x.line}</span></button>)}</div>
          <Quiet href="/linkedin-authority/">See how authority works</Quiet></div>
      </div>
    </Room>
  );
}

/* ================================================================== a month: two hours of you, and everything else */
const MONTH: { you: string; how: string; us: [AppName, string][]; msg: ReactNode; when: string }[] = [
  { you: "You talk, we listen", how: "One call. We ask, you tell us stories.", us: [["gmail", "Find the people to write to"], ["linkedin", "Write your first posts"], ["chatgpt", "Check who ChatGPT names"]], when: "Tue", msg: <>Thanks for the call. The story about the door held open with a brick is your <b>first post</b>.</> },
  { you: "You read and say yes", how: "Posts, an article, a film script.", us: [["linkedin", "Posts go out"], ["google", "Your first article goes live"], ["youtube", "The film gets made"]], when: "Wed", msg: <><b>Your article is live.</b> Three posts are waiting for your yes.</> },
  { you: "You say yes to the emails", how: "You see who gets one, and the words.", us: [["gmail", "Emails start"], ["slack", "Penn answers replies"], ["youtube", "Your film goes out"]], when: "Thu", msg: <><b>Priya Raman wants a call.</b> Two sites, fire doors. It’s in your calendar for Thursday.</> },
  { you: "We talk about next month", how: "One call. What worked, what didn’t.", us: [["slack", "Count what came back"], ["gmail", "Drop what didn’t work"], ["gcal", "Plan the next month"]], when: "Fri", msg: <><b>Your month in one page.</b> The hiring emails did nothing, so we’re stopping them.</> },
];
export function Month() {
  return (
    <Room id="month" className="hq">
      <Head title="Your part is two hours a month." sub="You talk, you say yes, you take the calls. Everything lands in one Slack channel, with us in it." />
      <Duo label="A month" steps={["Week 1", "Week 2", "Week 3", "Week 4"]} ms={4200}
        stage={(i) => { const m = MONTH[i]; return (
          <div className="hq-s">
            <div className="hq-you"><div className="hq-dial" style={{ "--p": (i + 1) / 4 } as CSSProperties}><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="86" /><circle className="on" cx="100" cy="100" r="86" pathLength={1} /></svg><p><b>{["30", "60", "90", "2"][i]}</b>{i === 3 ? "hours" : "minutes"}</p></div><h3 key={m.you} className="k-up">{m.you}</h3><p>{m.how}</p></div>
            <div className="hq-us"><h3>Meanwhile, we</h3><ul key={i}>{m.us.map(([a, t], k) => <li key={t} className="k-left" style={{ animationDelay: `${0.2 + k * 0.35}s` }}><App n={a} s={32} />{t}</li>)}</ul></div>
          </div>); }}
        side={(i) => <div className="hq-slack"><p className="hq-ch"><App n="slack" s={20} /># your-company</p>{i < 2 && <SlackMsg when="Mon">Hi! All three of us are in here. Ask anything, any time.</SlackMsg>}{MONTH.slice(0, i + 1).slice(-3).map((m) => <div key={m.when} className="k-up"><SlackMsg when={m.when}>{m.msg}</SlackMsg></div>)}</div>} />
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
  const { ref, i, go, calm } = useLoop(6, [3400, 1900, 3200, 1900, 3200, 2600], { rest: 0 }), k = Math.floor(i / 2), yes = i % 2 === 1, a = ASK[k], [chg, setChg] = useState(false), t = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(t.current), []);
  const say = () => { setChg(false); go(k * 2 + 1); clearTimeout(t.current); t.current = setTimeout(() => go(((k + 1) % 3) * 2), 1700); };
  return (
    <Room id="yes" tone="paper" className="hy">
      <div className="hy-g" ref={ref}>
        <div className="hy-t"><Head title="You say yes, or it doesn’t go out." sub="Every post, article, film and first email waits for you here. Go on, press it." />
          <div className="hy-do"><button type="button" className={cls("hy-yes", yes && "is-yes")} onClick={say}><Tick s={34} />{yes ? "Approved" : "Yes"}</button><button type="button" className="hy-no" aria-pressed={chg} onClick={() => { go(k * 2); setChg(true); }}>Change it</button></div>
          <p className="hy-when" aria-live="polite">{chg ? "Tell us in one line, like you’d tell a colleague. It comes back changed." : yes ? a.when : "Nothing happens until you press."}</p></div>
        <div className="hy-app"><p className="hy-bar"><span>app.bleedai.com</span><b>{3 - k} waiting for you</b></p>
          <div className="hy-pile"><i /><i /><div key={k} className={cls("hy-it", !calm && "k-up", yes && "is-yes")}><p className="hy-k"><App n={a.app} s={24} /><b>{a.kind}</b></p><div className="hy-b hb">{a.node}</div><strong aria-hidden="true">Yes</strong></div></div></div>
      </div>
      <Ex>Example. Replies to emails are the one exception: Penn can wait for your yes, or answer by himself.</Ex>
    </Room>
  );
}

/* ================================================================== how we decide: the 68 emails that stayed here */
export function Held() {
  const { ref, i, calm } = useLoop(3, [2600, 3000, 7000]), is = (k: number) => calm || i >= k;
  return (
    <Room id="decide" tone="ink" className="hd">
      <div className="hd-g" ref={ref}>
        <div className="hd-l"><p className="hd-n">68</p><Head title="emails we wrote and didn’t send." sub="One line in them was only mostly true. A tool would have pressed send." /></div>
        <div className={cls("hd-mail", is(2) && "is-held")}><p className="hb-top"><App n="gmail" s={20} /><b>your buyers’ question</b><span>{is(2) ? "Held back" : "Ready to send"}</span></p>
          <p>We asked ChatGPT the question your buyers would ask.</p><p className={cls("hd-line", is(1) && "on")}>It named nobody. That answer is still open.</p>
          <div className={cls("hd-why", is(1) && "in")}><Cross s={22} /><p><b>In some answers it did mention a big name, in passing.</b>So we read every answer again, and wrote 46 of them from what it really said.</p></div></div>
      </div>
      <div className="hd-penn"><Penn mood="sleeping" s={76} /><p><b>Penn does it too.</b> 51 times, he read the whole conversation and decided that one more email would only annoy them.</p></div>
      <Ex>Our own campaigns, November and December 2026. The email is shortened.</Ex>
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
      <Head title="Ask them, not us." />
      <div className="hp-g">{PEOPLE.map((p) => <button key={p.photo} type="button" onClick={() => watch(p.clip)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/images/lab-media/people/${p.photo}.webp`} alt="" width={840} height={1050} loading="lazy" /><span className="hp-play"><Play />Hear {p.clip.name.split(" ")[0]}</span><span className="hp-who"><b>{p.say}</b>{p.clip.name}, {p.co}</span></button>)}</div>
      <div className="hp-n"><b>529</b><div><p>people wrote back interested, from one campaign. We emailed 11,436.</p><small>That’s our best one. Our usual is about 1 interested person for every 200 we write to.</small></div>
        <figure><blockquote>“I have a letter of intent coming from a big player!”</blockquote><figcaption>John Speights, JAMS Media</figcaption></figure></div>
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
const FREE: { id: "outbound" | "inbound" | "authority"; name: string; line: string; button: string; node: ReactNode }[] = [
  { id: "outbound", name: "An outbound campaign", line: "Up to 1,500 people, if you fit", button: "Start my free campaign", node: <div className="he-a"><b>1,500</b><p><App n="gmail" s={28} /><App n="linkedin" s={28} /></p></div> },
  { id: "inbound", name: "A lead magnet app", line: "Or a landing page. Yours to keep", button: "Build my free app", node: <div className="he-b"><ToolBit /></div> },
  { id: "authority", name: "A week of LinkedIn", line: "Or one animated film", button: "Get my free week", node: <div className="he-c"><Loop name="just-say-ovens" label="One of our films" /></div> },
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
        <p className="k-note">No card. We look at every company first, and tell you honestly if it won’t work. <a href="/book-call/">Or talk to Taha first</a></p>
      </form>
    </Room>
  );
}
