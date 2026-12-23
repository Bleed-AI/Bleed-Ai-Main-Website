"use client";

import { useState, type CSSProperties } from "react";
import { Tag } from "@/components/paper";
import c from "./GuestList.module.css";

/**
 * Example: twelve made up people who liked a post, checked with a red pen. Say who you sell to and the pen goes over the list again.
 * The server renders the first answer with every line already drawn.
 */
type Buyer = "b2b" | "recruiters" | "solo";
const BUYERS: { id: Buyer; label: string }[] = [{ id: "b2b", label: "B2B companies" }, { id: "recruiters", label: "Recruiters" }, { id: "solo", label: "Freelancers and small agencies" }];
const GUESTS: { role: string; at: string; fits?: Buyer }[] = [
  { role: "Head of Sales", at: "80-person software company", fits: "b2b" },
  { role: "Student", at: "University" },
  { role: "Recruiter", at: "Staffing agency", fits: "recruiters" },
  { role: "VP Marketing", at: "150-person logistics company", fits: "b2b" },
  { role: "Freelance designer", at: "Self-employed", fits: "solo" },
  { role: "Agency owner", at: "Another marketing agency", fits: "solo" },
  { role: "Founder", at: "25-person IT services firm", fits: "b2b" },
  { role: "Sales rep", at: "20,000-person enterprise" },
  { role: "Job seeker", at: "Open to work" },
  { role: "Marketing intern", at: "Retail brand" },
  { role: "Consultant", at: "Solo practice", fits: "solo" },
  { role: "Former colleague", at: "Being nice" },
];
// Hand drawn: three ways to strike a line out, three ways to ring it. Drawn on a 440 by 48 row.
const STRIKE = ["M14 27C96 20 210 30 318 22 356 19 392 24 424 21", "M12 22C110 29 196 18 300 26 350 30 388 21 427 25", "M16 25C74 21 170 27 252 23 330 19 380 28 422 22"];
const RING = ["M52 6C170 -1 330 0 402 7 440 12 440 37 396 42 290 50 120 49 44 42 -2 36 -1 12 60 5 96 1 150 2 190 4", "M70 4C190 -2 346 1 408 9 442 15 434 39 388 43 270 50 110 48 40 41 -3 34 2 11 78 4 110 1 160 3 196 6", "M44 8C160 -2 322 -1 398 6 443 11 441 36 400 41 300 49 132 50 50 43 0 38 -4 13 50 6 88 1 140 1 176 3"];

export default function GuestList() {
  const [buyer, setBuyer] = useState<Buyer>("b2b");
  const kept = GUESTS.filter((g) => g.fits === buyer).length;
  const last = GUESTS.reduce((m, g, i) => (g.fits === buyer ? i : m), 0);
  return (
    <figure className={`${c.fig} rv`}>
      <div className={c.ask}>
        <fieldset className={c.pick}>
          <legend>Say you sell to</legend>
          {BUYERS.map((b) => (
            <label key={b.id}><input type="radio" name="buyer" value={b.id} checked={buyer === b.id} onChange={() => setBuyer(b.id)} /><span>{b.label}</span></label>
          ))}
        </fieldset>
        <p className={c.count} aria-live="polite"><b>{kept}</b><span>{kept === 1 ? "of the 12 gets a message" : "of the 12 get a message"}</span></p>
      </div>

      <div className={c.sheet} style={{ "--last": last } as CSSProperties}>
        <p className={c.head}>Who liked your post this week <Tag tone="white">Example</Tag></p>
        <ol className={c.list}>
          {GUESTS.map((g, i) => {
            const fit = g.fits === buyer;
            return (
              <li key={g.role} data-fit={fit} style={{ "--d": `${i * 70}ms` } as CSSProperties}>
                <b>{g.role}</b> <span>{g.at}</span><i className="sr-only">{fit ? ". Gets a message." : ". Left alone."}</i>
                <svg viewBox="0 0 440 48" preserveAspectRatio="none" aria-hidden="true"><path className={c.strike} d={STRIKE[i % 3]} pathLength={1} /><path className={c.ring} d={RING[i % 3]} pathLength={1} /></svg>
              </li>
            );
          })}
        </ol>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={c.hand} src="/images/paper/hand.webp" alt="" width={560} height={578} />
      </div>

      <div className={c.note}>
        <p className={c.to}>What one of them gets, on LinkedIn</p>
        <blockquote>hey [first name], saw you liked the post on cold email length. curious, is most of your list on Outlook or Google? that one answer changes how long your emails can be.</blockquote>
        <figcaption>An example. The twelve people are made up, and this is the kind of message we write.</figcaption>
      </div>
    </figure>
  );
}
