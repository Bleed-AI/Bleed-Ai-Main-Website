"use client";

import { useState, type CSSProperties } from "react";
import { Example } from "@/components/paper";
import c from "./VisitorBook.module.css";

/**
 * An open visitor book with five invented companies that "signed in" by looking at pages. Pick a line and the slip on the other
 * page says what we would do about it. The two that came back to the pricing page are circled.
 */
type Visit = { who: string; at: string; pages: string; visits: number; hot?: boolean; say: string; why: string };
const VISITS: Visit[] = [
  { who: "Freight software company", at: "120 people, Texas", pages: "Pricing, Case studies", visits: 3, hot: true, say: "Write to them.", why: "They came back to the pricing page, and they read the case studies in between. Start with the case that looks most like them. Don't open with \u201cI saw you on our site\u201d." },
  { who: "Regional accounting firm", at: "45 people, Ohio", pages: "Services", visits: 1, say: "Leave them.", why: "One page, one time. That could be anyone, for any reason." },
  { who: "Medical device maker", at: "300 people, Minnesota", pages: "Pricing, Book a call", visits: 4, hot: true, say: "Write to them first.", why: "Four visits. They opened the booking page and left without a booking. Something held them back, so ask one easy question and offer to answer it by email." },
  { who: "IT managed services firm", at: "60 people, Florida", pages: "Home, Blog article", visits: 2, say: "Let them read.", why: "They came for an article. If they open the pricing page one day, that changes." },
  { who: "Construction software co.", at: "90 people, Colorado", pages: "Case studies, Pricing", visits: 2, say: "Wait for the next visit.", why: "They looked at the price once and didn't come back to it. Close, but not yet." },
];

export default function VisitorBook() {
  const [on, setOn] = useState(2);
  const v = VISITS[on];
  return (
    <figure className={c.fig}>
      <div className={`${c.book} rv`}>
        <div className={c.left}>
          <p className={c.title}>Who came by this week <Example /></p>
          <ol className={c.lines}>
            {VISITS.map((x, i) => (
              <li key={x.who} style={{ "--k": i } as CSSProperties}>
                <button type="button" aria-pressed={i === on} aria-controls="vb-slip" onClick={() => setOn(i)} className={x.hot ? c.hot : undefined}>
                  <span className={c.sign}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/images/services/website-visitors/sign-${i + 1}.svg`} alt={x.who} width={290} height={36} />
                    <small>{x.at}</small>
                  </span>
                  <span className={c.pages}>{x.pages}</span>
                  <span className={c.count}><b>{x.visits}</b> {x.visits === 1 ? "visit" : "visits"}</span>
                  {x.hot && <svg className={c.loop} viewBox="0 0 90 64" preserveAspectRatio="none" aria-hidden="true"><path d="M60 7C34 1 8 12 6 31 4 52 30 60 52 57 74 54 87 42 84 26 81 12 62 5 40 8" /></svg>}
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className={c.right}>
          <div className={c.slip} id="vb-slip" aria-live="polite">
            <p className={c.about}>{v.who}</p>
            <p className={c.say}>{v.say}</p>
            <p>{v.why}</p>
          </div>
          <p className={c.hint}>Pick another line in the book.</p>
        </div>
      </div>
      <figcaption className="sv-src">All five are invented. The service isn&apos;t open yet, so there is no real page to show you.</figcaption>
    </figure>
  );
}

/** The badge at the front desk: what a visit gives away, and the one line that stays empty. */
export function Badge() {
  return (
    <div className={`${c.badge} rv`}>
      <span className={c.clip} aria-hidden="true" />
      <p className={c.vis}>Visitor <Example /></p>
      <dl>
        <div><dt>Company</dt><dd>Medical device maker</dd></div>
        <div><dt>Where</dt><dd>Minnesota</dd></div>
        <div><dt>Looked at</dt><dd>Pricing, Book a call</dd></div>
        <div className={c.blank}><dt>Name</dt><dd><span className="sr-only">Left empty</span></dd></div>
      </dl>
    </div>
  );
}
