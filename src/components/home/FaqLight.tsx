"use client";

import { useState } from "react";

// Ten questions: five always visible, five behind a small "More questions" toggle (K-FAQ.md, 2026-12-22). All ten are in the
// HTML so crawlers read them. "2 to 60 people" per the coordinator. Facts: pricing-structure and the live site.
const FAQS: { q: string; a: string; more?: boolean }[] = [
  { q: "What counts as one service?", a: "One full marketing service with a fixed amount of work every month. Say 8 LinkedIn posts, 2 articles or a 1,500 email campaign." },
  { q: "Can I really swap a service?", a: "Yep. Any service, any month, starting the next month. Your monthly report shows what each one did. Same price." },
  { q: "Is there a contract?", a: "Nope. Month to month, cancel whenever." },
  { q: "What is the free first build?", a: "One finished piece made for your company, on us. An article, a LinkedIn post, an AI search check or a first buyer list. No card. Then you decide." },
  { q: "Who is this for?", a: "B2B companies that already sell, from 2 to 60 people, with no time to run every channel well." },
  { q: "What does it cost?", a: "$495 a service a month, and every 4th one is free. Minimum is 4 services, so $1,485. We recommend 6 ($2,475) or 8 ($2,970). Bank transfer adds 5%.", more: true },
  { q: "What is BleedAI?", a: "A done-for-you marketing team for B2B companies. LinkedIn, AI search, outbound and more. We check what is working each month and move the effort there.", more: true },
  { q: "Who does the work?", a: "AI agents do most of the production. You approve every piece of content before it goes live.", more: true },
  { q: "Some services say \u201cSoon\u201d. What does that mean?", a: "We are still finishing them, so you cannot run them yet. Tell us which one you want and we will let you know when it opens.", more: true },
  { q: "Do you still do cold email?", a: "Yep, it is where we started. It is one package now, next to LinkedIn, articles and AI search.", more: true },
];

export default function FaqLight() {
  const [open, setOpen] = useState(false);
  return (
    <section id="faq" className="faq-sec border-t border-[var(--p-line)] bg-[var(--p-table)] pb-[72px] pt-[72px] lg:pb-[120px] lg:pt-[96px]">
      <div className="sec"><div className="sec-inner"><div className="mx-auto max-w-[760px]">
        <h2 className="rv text-center text-[30px] font-semibold leading-[36px] tracking-[-0.02em] text-[color:var(--p-ink)] lg:text-[40px] lg:leading-[48px]">Common questions.</h2>
        <div className="faq-l rv mt-8 border-t border-[var(--p-line)]">
          {FAQS.filter((f) => !f.more).map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
          <div id="faq-more" className={`faq-more ${open ? "is-open" : ""}`} aria-hidden={!open}>
            <div className="faq-more-in">
              {FAQS.filter((f) => f.more).map((f) => (
                <details key={f.q}>
                  <summary tabIndex={open ? 0 : -1}>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
        <button type="button" className="faq-toggle" aria-expanded={open} aria-controls="faq-more" onClick={() => setOpen((o) => !o)}>
          {open ? "Fewer questions" : "More questions"}
          <svg viewBox="0 0 20 20" width="14" height="14" fill="none" style={{ stroke: "var(--p-red-text)" }} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 7.5 10 13.5 16 7.5" />
          </svg>
        </button>
      </div>
      </div></div>
    </section>
  );
}
