"use client";
import { useCallback, useState } from "react";
import TrustStrip from "@/components/home/TrustStrip";
import { Faq } from "@/components/paper";
import { App, Cross, Ex, Head, Quiet, Room, Still, Tabs, Tick } from "../kit";
import { face } from "../about/people";
import FreeForm from "./FreeForm";
import Pic from "./pics";
import { startById, STARTS, type StartId } from "./starts";
import "./free.css";

/* eslint-disable @next/next/no-img-element */
/** /free-build/, the rebuild of 2 January 2027. The form is the opening. The page before it: /before/free-build/. */
const QA = [
  { q: "What does a campaign usually bring?", text: "About 1 in 200 people are interested across everything we’ve sent since April, about 1 in 300 if you leave out our best campaign. So 1,500 people usually means 5 to 8 who want to know more, and some of them become calls. Nobody can promise you a number." },
  { q: "Do you need my card? What happens when it ends?", text: "No card. When the free one ends, it ends. Nothing starts by itself." },
  { q: "When do I get it?", text: "We tell you when we write back, within one working day. A campaign takes longest: emails start in about two weeks, once the new inboxes are warm." },
  { q: "Who owns what you make?", text: "You do: the app, the page, the posts, the film. From a campaign you keep the list, the emails and every reply." },
  { q: "What do you want from me afterwards?", text: "A short, honest review if you liked it. If you want more, we talk about a plan." },
  { q: "Who do you say no to?", text: "Companies we can’t help with this. If you sell to families, for example, cold email is the wrong tool. Then we tell you, and say what we’d do instead." },
];
export default function Free() {
  const [pick, setPick] = useState<{ id: StartId | null; n: number } | null>(null), [id, setId] = useState<StartId | null>(null), [look, setLook] = useState<StartId | null>(null), [sent, setSent] = useState(false);
  // What they chose leads every room. Looking at another start under "What you get" changes nothing in the form until they press its button.
  const chose = useCallback((x: StartId) => { setId(x); setLook(null); }, []);
  const s = startById(look ?? id ?? "outbound"), mine = id ? startById(id) : null, m = (mine ?? startById("outbound")).mail;
  const back = (x: StartId | null) => setPick((p) => ({ id: x, n: (p?.n ?? 0) + 1 }));
  return (
    <>
      <header><FreeForm pick={pick} onPick={chose} onSent={() => setSent(true)} /></header>
      <Still />
      {!sent && <>
        <TrustStrip />
        <Room id="inside" tone="paper">
          <Head title={<>What you get.<br />And what you don’t.</>} />
          <Tabs label="The free starts" items={STARTS.map((x) => x.tag)} i={STARTS.indexOf(s)} go={(k) => setLook(STARTS[k].id)} />
          <div className="fs-inside">
            <div className={`fs-stage is-${s.id}`} key={s.id}><Pic id={s.id} a={{}} host="" /></div>
            <div className="fs-tell"><h3>{s.name}</h3><ul>{s.gets.map((x) => <li key={x}><Tick s={20} />{x}</li>)}</ul>{s.plus && <p className="is-plus">{s.plus}</p>}<p>Not in it</p><ul className="is-no">{s.not.map((x) => <li key={x}><Cross s={18} />{x}</li>)}</ul><button type="button" className="pp-btn" onClick={() => back(s.id === id ? null : s.id)}>{s.id === id ? s.go : `Take this one: ${s.tag.toLowerCase().replace("linkedin", "LinkedIn").replace("ai ", "AI ")}`}</button></div>
          </div>
          <Ex>The people and companies in the samples are made up. The film and the count are real.</Ex>
        </Room>
        <Room id="why" tone="red">
          <div className="fs-why"><h2>Why is it free?</h2><p className="fs-because">Because good work sells us better than a sales call does.</p><div><p>We hope you stay. If you don’t, you keep what we made, and we ask for a short, honest review.</p><p>In December a company had said yes and gone quiet. We sent them a finished article, before any money. They paid for their first month.</p></div></div>
        </Room>
        <Room id="next" tone="ink">
          <Head title="One of these two lands in your inbox." sub="Within one working day." />
          <div className="fs-two-mails" key={m.subject}>
            {([[true, "It fits", m.yes], [false, "It doesn’t", m.no]] as [boolean, string, string[]][]).map(([y, h, t]) => (
              <figure key={h} className={y ? "is-yes" : "is-no"}><figcaption>{y ? <Tick s={22} /> : <Cross s={20} />}{h}</figcaption><div><p className="fs-bar"><App n="gmail" s={19} /><b>{m.subject}</b></p><div><p>Hi {m.to},</p>{t.map((x) => <p key={x}>{x}</p>)}<p className="fs-sig"><img src={face("taha")} width={40} height={40} alt="" loading="lazy" />Taha</p></div></div></figure>
            ))}
          </div>
          <Ex>Two examples. {m.to} is made up.</Ex>
        </Room>
        <Room id="questions"><div className="fs-qa"><Head title="A few questions. Then it’s our turn."><button type="button" className="pp-btn" onClick={() => back(null)}>{mine ? mine.go : "Pick my free start"}</button><p><Quiet href="/pricing/">See what it costs after</Quiet></p></Head><Faq schema items={QA} /></div></Room>
      </>}
    </>
  );
}
