"use client";

import { useRef, useState } from "react";
import { BottomSheet, NOTE_ID, type Note, type Pointed } from "./Explain";
import Ic from "./icons";
import { ALWAYS, type Always as Item } from "./math";

/** The tools we pay for. Logos are the makers' own. */
export const TOOLS: [string, string][] = [["instantly", "Instantly"], ["zapmail", "Zapmail"], ["prospeo", "Prospeo"], ["blitz-api", "Blitz"], ["trykitt", "TryKit"], ["apify", "Apify"], ["serper", "Serper"], ["aimfox", "Aimfox"], ["openai", "OpenAI"]];

/** Something every plan holds, standing in its bar beside the boxes a buyer changes: same size, black, no buttons. */
export function Included({ x, onPoint, onAway, noteKey }: { x: Item; onPoint: (p: Pointed, quick?: boolean) => void; onAway: () => void; noteKey: string }) {
  const finger = useRef(false), [open, setOpen] = useState(false), note: Note = { key: x.id, title: `${x.name}, ${x.pace}`, lines: [["", x.note]] };
  return (
    <div className="kd is-in" onPointerEnter={(e) => { if (e.pointerType === "mouse") onPoint({ note, el: e.currentTarget }); }} onPointerLeave={(e) => { if (e.pointerType === "mouse") onAway(); }}>
      <button type="button" className="kd-b" aria-describedby={noteKey === x.id ? NOTE_ID : undefined} onPointerDown={(e) => { finger.current = e.pointerType !== "mouse"; }} onKeyDown={() => { finger.current = false; }}
        onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) onPoint({ note, el: e.currentTarget.parentElement! }, true); }} onBlur={onAway} onClick={(e) => { if (finger.current) setOpen(true); else onPoint({ note, el: e.currentTarget.parentElement! }, true); }}>
        <Ic id={x.id} />
        <span className="kd-n">Unlimited</span>{" "}
        <span className="kd-u">{x.id === "posts" ? "LinkedIn posts" : "articles"}, {x.pace}</span>
      </button>
      <p className="kd-c"><span className="kd-full">In every plan</span></p>
      {open && <BottomSheet note={note} onClose={() => setOpen(false)} />}
    </div>
  );
}

const by = (id: string) => ALWAYS.find((x) => x.id === id)!;
const img = (src: string, w: number, h: number, cls = "") => <img src={src} alt="" width={w} height={h} loading="lazy" className={cls} />; // eslint-disable-line @next/next/no-img-element

/** What every plan holds, shown as the real thing: our own post, article and AI board, Penn, and the call. */
export default function Always({ once }: { /** the one-time domains are on top of this plan */ once: boolean }) {
  const text = (id: string, line: string) => <div className="al-x"><h3>{by(id).name}</h3><p>{line}</p></div>;
  return (
    <section id="in-every-plan" className="al" aria-labelledby="al-h">
      <h2 id="al-h" className="pp-h2">Every plan comes with all of this.</h2>
      <ul className="al-g">
        <li className="al-c is-big is-posts">{text("posts", "Up to 5 a week, for your founder and your company page. Written from a 30 minute interview.")}<div className="al-p">{img("/images/home/tile-linkedin.webp", 640, 592)}</div></li>
        <li className="al-c is-big is-articles">{text("articles", "Up to 1 new one a week, on your site, every source linked.")}<div className="al-p">{img("/images/free-build/article-crawler-check.webp", 1050, 860)}</div></li>
        <li className="al-c is-replies">{text("replies", "When we send email, Penn, our AI, answers and keeps following up.")}{img("/images/penn/cut-happy.webp", 120, 120, "al-penn")}<a className="pp-link" href={by("replies").link!.href} target="_blank" rel="noopener">{by("replies").link!.label}</a></li>
        <li className="al-c is-report">{text("check", "Who ChatGPT, Claude, Perplexity and Google name when your buyers ask. Where it is a rival and not you, and what we do about it.")}</li>
        <li className="al-c is-call">{text("call", "What came back, and what we push next.")}{img("/images/home/taha-face.webp", 64, 64, "al-face")}</li>
        <li className="al-c is-paid"><div className="al-x"><h3>{once ? "All other tools paid by us" : by("paid").name}</h3><p>{once ? "Only your sending domains are extra, once. You keep them." : "Inboxes, data, sending. Nothing on top."}</p></div><p className="al-t">{TOOLS.map(([f, n]) => <span key={f} title={n}>{img(`/images/plan/${f}.png`, 26, 26)}<i className="pb-sr">{n}</i></span>)}</p></li>
        <li className="al-c is-moves">{text("moves", "Take one thing out, put another in. Same price.")}<Ic id="moves" /></li>
      </ul>
    </section>
  );
}
