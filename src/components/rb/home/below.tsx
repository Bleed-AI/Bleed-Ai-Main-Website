"use client";
import type { ReactNode } from "react";
import { App, at, BelowSwitch, Face, Head, Penn, Tick, useBelow, useLoop } from "../kit";
import { ArticleBit, cls, Cover, Door, GptBit, Loop, MailBit, PostBit, ToolBit, You } from "./pieces";

/**
 * RIGHT BELOW THE OPENING: the whole team in one look. Three versions side by side on a preview (?below=1, 2, 3), the first is the page.
 *  1. Six cards: Sophiya's six living cards, in three groups.  2. Tour: a list of the six and one large picture.
 *  3. One week: everything three kinds of work do in one week, on one wall. It stands there complete from the start; the day walks over it.
 */
type Item = { href: string; name: string; line: string; node: ReactNode; big: ReactNode };
const SIX: { g: string; say: string; tone: string; items: Item[] }[] = [
  { g: "Outbound", say: "We go and find them", tone: "ink", items: [
    { href: "#outbound", name: "Email and LinkedIn", line: "To people you’d love to sell to.",
      node: <div className="h6-mail"><MailBit answer={false} /><p className="h6-acc"><App n="linkedin" s={26} /><span><b>Priya accepted</b>your invitation</span><Tick /></p></div>,
      big: <div className="hg-mail"><div className="hb"><p className="hb-top"><App n="gmail" s={24} /><b>fire doors, site two</b></p><p>Priya,</p><p>Your second site opens in March. Who signs off the fire doors?</p><p>We check them for warehouses in Ohio. Want the list we use?</p></div><p className="h6-acc"><App n="linkedin" s={38} /><span><b>Priya accepted</b>your invitation</span><Tick s={24} /></p></div> },
    { href: "#outbound", name: "Every email answered", line: "Until there’s a call.",
      node: <div className="h6-chat"><p>Can you do two sites?</p><p><Penn mood="happy" s={44} />We can. Thursday at 2:30?</p><p>Works!</p></div>,
      big: <div className="hg-chat"><p><Face name="Priya Raman" tone={3} s={44} />Can you do two sites in one week?</p><p className="is-penn"><Penn mood="happy" s={96} />We can. Thursday at 2:30?</p><p><Face name="Priya Raman" tone={3} s={44} />Works. Talk then!</p></div> } ] },
  { g: "Inbound", say: "They come to you", tone: "paper", items: [
    { href: "#inbound", name: "Articles AI reads", line: "So ChatGPT and Google bring you up.", node: <div className="h6-gpt"><GptBit /></div>, big: <div className="hg-art"><ArticleBit /><GptBit src /></div> },
    { href: "#inbound", name: "Small apps that collect leads", line: "They use it. You get the name.", node: <div className="h6-tool"><ToolBit /></div>,
      big: <div className="hg-tool"><ToolBit /><p className="hw-dark"><Face name="Ines Carvalho" tone={2} s={44} /><span><b>Ines left her email</b>She wants the list</span></p></div> } ] },
  { g: "Authority", say: "They know your name", tone: "red", items: [
    { href: "#authority", name: "Posts in your name", line: "From what you tell us, not from thin air.", node: <div className="h6-post"><PostBit /></div>, big: <div className="hg-post"><PostBit /></div> },
    { href: "#authority", name: "Animated films", line: "The thing people send to each other.", node: <div className="h6-film"><Loop name="empty-hands" label="One of our films, playing" /></div>, big: <div className="hg-film"><Loop big name="empty-hands" label="One of our films, playing" /></div> } ] },
];

function Cards() {
  const { ref, i, calm } = useLoop(6, 2300, { rest: -1 });
  return (
    <div className="h6-g" ref={ref}>{SIX.map((g, a) => (
      <div key={g.g} className={`h6-col is-${g.tone}`}><div className="h6-h"><h3>{g.say}</h3><p>{g.g}</p></div>
        {g.items.map((x, b) => <a key={x.name} href={x.href} className={cls(!calm && i === b * 3 + a && "is-on")}><div className="h6-pic" aria-hidden="true">{x.node}</div><h4>{x.name}</h4><p>{x.line}</p></a>)}
      </div>))}</div>
  );
}

function Tour() {
  const all = SIX.flatMap((g) => g.items.map((x) => ({ ...x, g: g.g, tone: g.tone }))), { ref, i, go, calm } = useLoop(6, 3600, { rest: 0, loop: false }), x = all[i];
  return (
    <div className="k-tour hg" ref={ref}>
      <ol>{all.map((t, k) => <li key={t.name}>{k % 2 === 0 && <p className={`hg-g is-${t.tone}`}>{SIX[k / 2].say}<small>{t.g}</small></p>}<button type="button" aria-pressed={k === i} onClick={() => go(k)}><i>{k + 1}</i><span><b>{t.name}</b>{t.line}</span></button></li>)}</ol>
      <a href={x.href} className={`k-tstage is-${x.tone}`} aria-label={`${x.name}: see how it works`}><div key={i} className={cls("k-tbig", !calm && "k-pop")} aria-hidden="true">{x.big}</div><span>See how it works</span></a>
    </div>
  );
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"], FOUNDER = ["At a customer", "Checking doors", "At a customer", "On a call with Priya", "Home by six"];
/** c = the day it starts on, w = how many days wide */
const WEEK: { g: string; say: string; tone: string; href: string; /** on a phone, for the one day without an item */ quiet: string; items: { c: number; w?: number; node: ReactNode }[] }[] = [
  { g: "Outbound", say: "We go and find them", tone: "ink", href: "#outbound", quiet: "Next week’s 60 are picked", items: [
    { c: 0, w: 2, node: <div className="hb hw-mail"><p className="hb-top"><App n="gmail" s={19} /><b>60 emails go out</b></p><p>Priya, your second site opens in March. Who signs off the fire doors?</p></div> },
    { c: 2, node: <div className="hb hw-re"><Face name="Priya Raman" tone={3} s={38} /><p>Nobody yet! Can you?</p></div> },
    { c: 3, node: <div className="hw-dark is-penn"><Penn mood="happy" s={62} /><span><b>2:30, call with Priya</b>Penn agreed the time</span></div> } ] },
  { g: "Inbound", say: "They come to you", tone: "paper", href: "#inbound", quiet: "Your article is being written", items: [
    { c: 1, node: <div className="hb hw-art"><Cover /><p>Live on your website</p></div> },
    { c: 2, w: 2, node: <div className="hb hw-gpt"><App n="chatgpt" s={34} /><p>“<mark>Your company</mark> checks fire doors in warehouses, and shows each step.”</p></div> },
    { c: 4, node: <div className="hw-dark"><Face name="Ines Carvalho" tone={2} s={38} /><span><b>Ines left her email</b>She used your door check</span></div> } ] },
  { g: "Authority", say: "They know your name", tone: "red", href: "#authority", quiet: "Tomorrow’s film is ready", items: [
    { c: 0, node: <div className="hb hw-post"><p className="hb-by"><You s={28} /><span><b>You</b>Founder</span><App n="linkedin" s={18} /></p><Door /></div> },
    { c: 2, w: 2, node: <div className="hw-film"><Loop name="empty-hands" label="One of our films, playing" /><p>Your film is out</p></div> },
    { c: 4, node: <div className="hb hw-re"><Face name="Tom Brandt" tone={4} s={38} /><p>Saw your film. Do you do docks too?</p></div> } ] },
];
function Week() {
  const { ref, i, go, calm } = useLoop(5, 3000, { rest: 4, loop: false });
  return (
    <div className={cls("hw7", calm && "is-calm")} ref={ref}>
      <div className="hw7-top"><p>Five people. An example week.</p>{DAYS.map((d, k) => <button key={d} type="button" aria-pressed={k === i} className={at(k, i, calm)} onClick={() => go(k)}>{d}</button>)}</div>
      <div className="hw7-you"><p><You s={34} /><b>You</b></p>{FOUNDER.map((f, k) => <span key={k} className={cls(k === i && "is-day")}>{f}</span>)}</div>
      {WEEK.map((l) => (
        <div key={l.g} className={`hw7-lane is-${l.tone}`}>
          <a href={l.href}><b>{l.say}</b>{l.g}</a>
          {l.items.map((x, k) => { const w = x.w ?? 1, on = i >= x.c && i < x.c + w; return <div key={k} className={cls("hw7-it", on && "is-day")} style={{ gridColumn: `${x.c + 2} / span ${w}` }}>{x.node}</div>; })}
          <p className={cls("hw7-none", !l.items.some((x) => i >= x.c && i < x.c + (x.w ?? 1)) && "is-day")}>{l.quiet}</p>
        </div>))}
    </div>
  );
}

const NAMES = ["Six cards", "Tour", "One week"], TITLES = ["The marketing you never get to. Done.", "The marketing you never get to. Done.", "Your week stays yours. Look what else gets done."];
export function Below() {
  const { v, show, pick } = useBelow(3);
  return (
    <section className={cls("h6", v === 2 && "is-week")} id="one-look"><div className="pp-in">
      {show && <BelowSwitch names={NAMES} v={v} pick={pick} />}
      <Head title={TITLES[v]} center />
      {v === 0 ? <Cards /> : v === 1 ? <Tour /> : <Week />}
    </div></section>
  );
}
