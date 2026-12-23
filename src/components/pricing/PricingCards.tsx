"use client";

import { useEffect, useRef, useState } from "react";
import {
  BOOK,
  FREE_EVERY,
  HYBRID_PACKAGE,
  itemsPassThroughMonthly,
  itemsSlotCount,
  money,
  outcomeById,
  packageById,
  PROCESSING_FEE_PCT,
  priceFor,
  TRIAL,
  unitLabel,
} from "@/lib/slots";

/** Gift row: paid services as ink paper, every 4th as a red "Free" piece. */
export function GiftBoxes({ count, label }: { count: number; label?: string }) {
  return (
    <div className="pr-boxes" role="img" aria-label={label ?? unitLabel(count)}>
      {Array.from({ length: count }, (_, i) => {
        const free = (i + 1) % FREE_EVERY === 0;
        return (
          <span key={i} className={`pr-box${free ? " is-free" : ""}`}>
            {free ? "Free" : ""}
          </span>
        );
      })}
    </div>
  );
}

/** The one card per package (K-PACKAGES.md 4.2). Prices, counts and the software line come from slots.ts; the bullets are the
 *  live monthly lines of each service, cut to one line. */
const CARDS = [
  {
    pkg: "shortlisted",
    who: "For companies whose buyers ask ChatGPT, Claude or Perplexity who to hire.",
    bullets: [
      "4 in-depth articles on your site, built on keyword research",
      "8 LinkedIn posts, each with an image, carousel or GIF",
      "Outreach to up to about 40 outlets that AI tools quote",
      "20 of your buyers' questions checked across ChatGPT, Claude, Perplexity and Google AI, with a fix list",
    ],
  },
  {
    pkg: "linkedin-authority",
    who: "For companies that want buyers to know their name on LinkedIn.",
    bullets: [
      "8 LinkedIn posts, each with an image, carousel or GIF",
      "Connection requests to 150 to 200 of your buyers a week",
      "The people who like and comment, followed up every week",
      "One 10 to 12 minute video; you read the script, about 10 minutes",
    ],
  },
  {
    pkg: "outbound-steady",
    who: "For companies that want meetings with the buyers they pick.",
    bullets: [
      "2 email campaigns: 3,000 emails, every reply handled",
      "LinkedIn outreach to 500 to 800 target contacts",
      "New hires and job posts that signal a need, reached every week",
    ],
    extra: { href: "/outbound/#packages", text: "Outbound already working? See Outbound Specialist" },
  },
  {
    pkg: "inbound",
    who: "For companies whose site gets visits but few leads.",
    bullets: [
      "Homepage or landing page rebuilt, with technical SEO",
      "2 in-depth articles on your site",
      "A calculator, report or app live on your site, collecting leads",
      "8 LinkedIn posts that send people to it",
    ],
  },
];

export default function PricingCards() {
  const [hit, setHit] = useState<string | null>(null);
  const grid = useRef<HTMLDivElement | null>(null);

  // Old links (?outcome=, ?package=) still land: highlight and scroll to that card, unless the link is meant for the builder.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (window.location.hash === "#builder") return;
    const o = q.get("outcome");
    const p = q.get("package");
    const outcome = o ?? (p ? packageById(p)?.outcome : null);
    const card = CARDS.find((c) => packageById(c.pkg)?.outcome === outcome);
    if (!card) return;
    setHit(card.pkg);
    window.setTimeout(() => {
      grid.current?.querySelector<HTMLElement>(`[data-pkg="${card.pkg}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  }, []);

  const hybridCount = itemsSlotCount(HYBRID_PACKAGE.items);

  return (
    <section id="packages" className="sec">
      <div className="sec-inner">
        <h2 className="sec-h2">Pick a package</h2>
        <p className="sec-sub">One plan for each goal. Every one is month to month, and you can swap any service later.</p>

        <div className="pr-cards" ref={grid}>
          {CARDS.map((c) => {
            const pkg = packageById(c.pkg)!;
            const out = outcomeById(pkg.outcome);
            const count = itemsSlotCount(pkg.items);
            const sw = itemsPassThroughMonthly(pkg.items);
            return (
              <article key={c.pkg} data-pkg={c.pkg} className={`pr-card${hit === c.pkg ? " is-hit" : ""}`}>
                <h3 className="pr-card-title">{out.title}</h3>
                <p className="pr-card-tag">{pkg.name}</p>
                <p className="pr-card-who">{c.who}</p>
                <p className="pr-card-price">
                  <span>{money(priceFor(count))}</span> a month
                </p>
                <GiftBoxes count={count} />
                <p className="pr-gift">
                  {unitLabel(count)}. The {FREE_EVERY}th is free. (That&apos;s our gift to you)
                </p>
                <p className="pr-card-sub">Every month:</p>
                <ul className="pr-bullets">
                  {c.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {sw > 0 && <p className="pr-card-note">Plus {money(sw)} a month in software, at cost.</p>}
                <div className="pr-card-foot">
                  <a className="hl-btn" href={`${BOOK.href}?package=${c.pkg}`}>
                    {BOOK.label}
                  </a>
                  {c.extra && (
                    <a className="pr-link" href={c.extra.href}>
                      {c.extra.text}
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <p className="pr-sizes">
          {[4, 6, 8].map((n) => `${unitLabel(n)} ${money(priceFor(n))}`).join(" \u00b7 ")}
        </p>

        <div className="pr-strip">
          <div>
            <h3 className="pr-strip-title">Want more than one package?</h3>
            <p className="pr-strip-line">
              {HYBRID_PACKAGE.name}: LinkedIn posts, articles, one email campaign and follow-up with the people who engage. {unitLabel(hybridCount)},{" "}
              {money(priceFor(hybridCount))} a month. (That&apos;s our gift to you)
            </p>
          </div>
          <a className="hl-btn" href={`${BOOK.href}?package=${HYBRID_PACKAGE.id}`}>
            {BOOK.label}
          </a>
        </div>

        <p className="pr-trial">
          Not sure yet? <a href={TRIAL.href}>Your first build is free.</a>
        </p>

        <ul className="pr-fineprint">
          <li>Month to month on a card subscription. Paying another way (bank transfer or invoice) adds a {PROCESSING_FEE_PCT}% processing fee.</li>
          <li>A few services need outside software or postage. You pay what it costs us, no markup, and you see it before you start.</li>
          <li>Changes start with your next month.</li>
        </ul>
      </div>
    </section>
  );
}
