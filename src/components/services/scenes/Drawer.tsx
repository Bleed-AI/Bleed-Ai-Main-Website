"use client";

import { useState, type CSSProperties } from "react";
import { Mark } from "@/components/paper";
import c from "./Drawer.module.css";

/**
 * A desk drawer with one old lead in it: two emails from May nobody answered, four months of empty dividers, one more email in
 * October, and the answer to it lying on top. The front of the drawer opens and shuts it. It is open by default.
 */
const DIVIDERS = ["June", "July", "August", "Sept"];
const Env = ({ date, note, at, old }: { date: string; note: string; at: number; old?: boolean }) => (
  <li className={`${c.env} ${old ? c.old : ""}`} style={{ "--at": at } as CSSProperties}>
    <p><b>{date}</b><span>{note}</span></p>
    <svg viewBox="0 0 44 54" aria-hidden="true"><path d="M3 3h38v48H3z" fill="#fff" stroke="currentColor" strokeOpacity=".28" strokeWidth="3" strokeDasharray="0 5" strokeLinecap="round" /><path d="M22 13C25 21 32 26 31 34 30 40 26 43 22 43 17 43 13 40 13 34 13 26 19 21 22 13Z" fill="currentColor" /></svg>
  </li>
);

export default function Drawer() {
  const [open, setOpen] = useState(true);
  return (
    <figure className={`${c.fig} rv`} data-open={open}>
      <div className={c.drawer}>
        <div className={c.inside}>
          <ol className={c.files}>
            <Env date="13 May" note="First email. No answer" at={0} old />
            <Env date="15 May" note="Second email. No answer" at={1} old />
            {DIVIDERS.map((m, i) => <li key={m} className={c.tab} style={{ "--at": i } as CSSProperties}><span>{m}</span></li>)}
            <Env date="13 October" note="One more email" at={2} />
          </ol>
        </div>
        <button type="button" className={c.panel} aria-expanded={open} aria-label={open ? "Shut the drawer" : "Open the drawer"} onClick={() => setOpen((o) => !o)}>
          <span className={c.plate}>Old leads</span><span className={c.pull} aria-hidden="true" />
        </button>
      </div>
      <div className={c.reply}>
        <p className={c.when}>13 October, three hours later</p>
        <p>Hi Taha,</p>
        <p className={c.big}>Thank you for reaching out, and <Mark>I apologize for missing your emails back in May.</Mark></p>
      </div>
      <figcaption className="sv-src">A real thread of ours, 2026. Their own words, names left out.</figcaption>
    </figure>
  );
}
