"use client";

import { useRef, useState } from "react";
import { BottomSheet, NOTE_ID, type Note, type Pointed } from "./Explain";
import Ic from "./icons";
import { ALWAYS } from "./math";

/** The tools we pay for, in one quiet row. Logos are the makers' own. */
export const TOOLS: [string, string][] = [["instantly", "Instantly"], ["zapmail", "Zapmail"], ["prospeo", "Prospeo"], ["blitz-api", "Blitz"], ["trykitt", "TryKit"], ["apify", "Apify"], ["serper", "Serper"], ["aimfox", "Aimfox"], ["openai", "OpenAI"]];

/** What every plan holds: six tiles that explain themselves, no bar and no price. */
export default function Always({ once, onPoint, onAway, noteKey }: { /** the one-time domains are on top of this plan */ once: boolean; onPoint: (p: Pointed, quick?: boolean) => void; onAway: () => void; noteKey: string }) {
  const finger = useRef(false), [open, setOpen] = useState<Note | null>(null), [link, setLink] = useState<{ href: string; label: string } | undefined>();
  return (
    <section id="in-every-plan" className="al" aria-labelledby="al-h">
      <h2 id="al-h">In every plan</h2>
      <ul className="tr al-g">{ALWAYS.map((x) => {
        const note: Note = { key: x.id, title: x.name, lines: [["", x.note]] };
        return (
          <li key={x.id}>
            <button type="button" aria-describedby={noteKey === x.id ? NOTE_ID : undefined} onPointerDown={(e) => { finger.current = e.pointerType !== "mouse"; }} onKeyDown={() => { finger.current = false; }}
              onPointerEnter={(e) => { if (e.pointerType === "mouse") onPoint({ note, el: e.currentTarget }); }} onPointerLeave={(e) => { if (e.pointerType === "mouse") onAway(); }}
              onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) onPoint({ note, el: e.currentTarget }, true); }} onBlur={onAway} onClick={(e) => { if (finger.current) { setLink(x.link); setOpen(note); } else onPoint({ note, el: e.currentTarget }, true); }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {x.id === "replies" ? <img src="/images/paper/penn-flat.webp" alt="" width={30} height={30} loading="lazy" /> : <Ic id={x.id} />}
              <b>{x.id === "paid" && once ? "All tools, except your domains" : x.short}</b>
            </button>
            {x.link && <a className="pp-link" href={x.link.href} target="_blank" rel="noopener">{x.link.label}</a>}
          </li>
        );
      })}</ul>
      <div className="al-t"><p>Tools we pay for</p><ul>{TOOLS.map(([f, n]) => <li key={f}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/images/plan/${f}.png`} alt="" width={26} height={26} loading="lazy" /><span>{n}</span></li>)}</ul></div>
      {open && <BottomSheet note={open} onClose={() => setOpen(null)}>{link && <a className="pp-link" href={link.href} target="_blank" rel="noopener">{link.label}</a>}</BottomSheet>}
    </section>
  );
}
