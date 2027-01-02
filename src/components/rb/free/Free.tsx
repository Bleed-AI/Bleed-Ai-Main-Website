"use client";
import { useState } from "react";
import TrustStrip from "@/components/home/TrustStrip";
import { Faq } from "@/components/paper";
import { App, Ex, Head, Quiet, Room, Tabs, Tick, Cross } from "../kit";
import { face } from "../about/people";
import FreeForm from "./FreeForm";
import Pic from "./pics";
import { STARTS, type StartId } from "./starts";
import "./free.css";

/* eslint-disable @next/next/no-img-element */
/** /free-build/, the rebuild of 2 January 2027. The form is the opening. The page before it: /before/free-build/. */
const QA = [
  { q: "Do you need my card?", text: "No. There’s nothing to cancel either." },
  { q: "When do I get it?", text: "We tell you when we write back, within one working day. A campaign takes longest, because new inboxes warm up for about two weeks before the first email goes out." },
  { q: "Who owns what you make?", text: "You do. It’s yours if we never speak again." },
  { q: "What do you want from me afterwards?", text: "A short, honest review if you liked it. If you want more, we talk about a plan." },
  { q: "Who do you say no to?", text: "Companies we can’t help with this. If you sell to consumers, for example, cold email is the wrong tool. Then we tell you, and say what we’d do instead." },
];
export default function Free() {
  const [pick, setPick] = useState<{ id: StartId; n: number } | null>(null), [k, setK] = useState(0), [sent, setSent] = useState(false);
  const s = STARTS[k], start = (id: StartId) => setPick((p) => ({ id, n: (p?.n ?? 0) + 1 }));
  return (
    <>
      <header><FreeForm pick={pick} onSent={() => setSent(true)} /></header>
      {!sent && <>
        <TrustStrip />
        <Room id="inside" tone="paper">
          <Head title={<>What you get.<br />And what you don’t.</>} />
          <Tabs label="The free starts" items={STARTS.map((x) => x.tag)} i={k} go={setK} />
          <div className="fs-inside">
            <div className={`fs-stage is-${s.id}`} key={s.id}><Pic id={s.id} a={{}} host="" /></div>
            <div className="fs-tell"><h3>{s.name}</h3><ul>{s.gets.map((x) => <li key={x}><Tick s={20} />{x}</li>)}</ul><p>Not in it</p><ul className="is-no">{s.not.map((x) => <li key={x}><Cross s={18} />{x}</li>)}</ul><button type="button" className="pp-btn" onClick={() => start(s.id)}>Start with this one</button></div>
          </div>
          <Ex>Dana, Brindlewood and the posts are made up. The film and the count are real.</Ex>
        </Room>
        <Room id="why" tone="red">
          <div className="fs-why"><h2>Why is it free?</h2><p className="fs-because">Because good work sells us better than a sales call does.</p><div><p>We hope you stay. If you don’t, you keep what we made, and we ask for a short, honest review.</p><p>In December we sent a company a finished article before any money. They paid for their first month.</p></div></div>
        </Room>
        <Room id="next" tone="ink">
          <Head title="One of these two lands in your inbox." sub="Within one working day." />
          <div className="fs-two-mails">
            {[{ y: true, h: "It fits", t: ["Hi Dana,", "I read your site. This fits.", "These are the first five companies we’d write to. Is there anybody you’d take off?"] }, { y: false, h: "It doesn’t", t: ["Hi Dana,", "I read your site. I wouldn’t do a campaign for you. Your buyers find you by searching, so cold email would waste your time.", "An article would help more. Want that instead?"] }].map((m) => (
              <figure key={m.h} className={m.y ? "is-yes" : "is-no"}><figcaption>{m.y ? <Tick s={22} /> : <Cross s={20} />}{m.h}</figcaption><div><p className="fs-bar"><App n="gmail" s={19} /><b>your free campaign</b></p><div>{m.t.map((x) => <p key={x}>{x}</p>)}<p className="fs-sig"><img src={face("taha")} width={40} height={40} alt="" loading="lazy" />Taha</p></div></div></figure>
            ))}
          </div>
          <Ex>Examples. Dana is made up.</Ex>
        </Room>
        <Room id="questions"><div className="fs-qa"><Head title="Before you press send."><p><Quiet href="/pricing/">See what it costs after</Quiet></p></Head><Faq schema items={QA} /></div></Room>
        <section className="k-room is-red fs-last"><div className="pp-in"><h2 className="pp-h2">Three short steps. Then it’s our turn.</h2><button type="button" className="pp-btn is-ink" onClick={() => start("outbound")}>Start my free campaign</button><button type="button" className="fs-other" onClick={() => start("any")}>or you choose for me</button></div></section>
      </>}
    </>
  );
}
