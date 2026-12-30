"use client";

import { useRef, useState, type ReactNode } from "react";
import { BottomSheet, NOTE_ID, type Note, type Pointed } from "./Explain";
import Ic from "./icons";
import { ALWAYS, type Always as Item } from "./math";

/** The tools we pay for. Logos are the makers' own. */
export const TOOLS: [string, string][] = [["instantly", "Instantly"], ["zapmail", "Zapmail"], ["prospeo", "Prospeo"], ["blitz-api", "Blitz"], ["trykitt", "TryKit"], ["apify", "Apify"], ["serper", "Serper"], ["aimfox", "Aimfox"], ["openai", "OpenAI"]];

/** Something every plan holds, as one black line over the boxes a buyer changes. */
export function Included({ x, onPoint, onAway, noteKey }: { x: Item; onPoint: (p: Pointed, quick?: boolean) => void; onAway: () => void; noteKey: string }) {
  const finger = useRef(false), [open, setOpen] = useState(false), penn = x.id === "replies", note: Note = { key: x.id, title: penn ? x.name : `${x.name}, ${x.pace}`, lines: [["", x.note]] };
  return (
    <div className="kd-g is-line" onPointerEnter={(e) => { if (e.pointerType === "mouse") onPoint({ note, el: e.currentTarget }); }} onPointerLeave={(e) => { if (e.pointerType === "mouse") onAway(); }}>
      <button type="button" className="inc" aria-describedby={noteKey === x.id ? NOTE_ID : undefined} onPointerDown={(e) => { finger.current = e.pointerType !== "mouse"; }} onKeyDown={() => { finger.current = false; }}
        onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) onPoint({ note, el: e.currentTarget.parentElement! }, true); }} onBlur={onAway} onClick={(e) => { if (finger.current) setOpen(true); else onPoint({ note, el: e.currentTarget.parentElement! }, true); }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {penn ? <img src="/images/penn/cut-happy.webp" alt="" width={48} height={48} loading="lazy" /> : <Ic id={x.id} />}
        <span>{penn ? <><b>Penn, our AI, answers every email reply.</b> Approve each answer first, or let him run.</> : <><b>{x.name},</b> {x.pace}</>}</span><i className="kd-i" aria-hidden="true">i</i>
      </button>
      {open && <BottomSheet note={note} onClose={() => setOpen(false)} />}
    </div>
  );
}

const by = (id: string) => ALWAYS.find((x) => x.id === id)!;
const img = (src: string, w: number, h: number, cls = "") => <img src={src} alt="" width={w} height={h} loading="lazy" className={cls} />; // eslint-disable-line @next/next/no-img-element

/** What every plan holds, shown as the real thing: our own post and article big, the rest one short line each.
 *  The post is Taha's of 8 December 2026 (campaign-master posts/2026-12-07-penn-follow-ups). It holds no number, so nothing in it can go out of date.
 *  Never the "agency shortlist is wide open" card: that study was corrected on 23 December 2026 (PROOF-AND-CREDIBILITY.md). */
export default function Always({ once, calls }: { /** the one-time domains are on top of this plan */ once: boolean; calls: number }) {
  const row = (id: string, mark: ReactNode, title: string, line: ReactNode) => <li className={`al-r r-${id}`}><span className="al-m">{mark}</span><div><h3>{title}</h3>{line && <p>{line}</p>}</div></li>;
  return (
    <section id="in-every-plan" className="al" aria-labelledby="al-h">
      <h2 id="al-h" className="pp-h2">In every plan</h2>
      <div className="al-g">
        <div className="al-c"><h3>{by("posts").name}</h3><p>Up to 5 a week</p><div className="al-p">{img("/images/free-build/post-bring-something.webp", 1000, 1250)}</div></div>
        <div className="al-c"><h3>{by("articles").name}</h3><p>A new one every week</p><div className="al-p">{img("/images/free-build/article-crawler-check.webp", 1050, 860)}</div></div>
      </div>
      <ul className="al-l">
        {row("check", <Ic id="check" />, by("check").name, "")}
        {row("call", img("/images/home/taha-face.webp", 64, 64), `${calls} strategy call${calls > 1 ? "s" : ""} a month`, "What came back, what we push next")}
        {row("replies", img("/images/penn/cut-happy.webp", 64, 64), by("replies").name, <>When we send email. <a className="pp-link" href={by("replies").link!.href} target="_blank" rel="noopener">{by("replies").link!.label}</a></>)}
        {row("moves", <Ic id="moves" />, by("moves").name, "")}
        <li className="al-r r-paid"><div><h3>{once ? "All other tools paid by us" : by("paid").name}</h3><p className="al-t">{TOOLS.map(([f, n]) => <span key={f} title={n}>{img(`/images/plan/${f}.png`, 26, 26)}<i className="pb-sr">{n}</i></span>)}</p></div></li>
      </ul>
    </section>
  );
}
