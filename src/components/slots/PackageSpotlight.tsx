"use client";

import { useState } from "react";
import { PenArrow } from "@/components/home/Pen";
import {
  BOOK,
  customiseHref,
  FREE_EVERY,
  itemsPassThroughMonthly,
  itemsSlotCount,
  money,
  monthlyFor,
  OUTBOUND_SPECIALIST,
  outcomeById,
  packagesFor,
  priceFor,
  TRIAL,
  type OutcomeId,
  type Package,
} from "@/lib/slots";

/**
 * K-PACKAGES (2026-12-24): ONE card for the package (its featured plan), one button, the free 4th service as a visible gift,
 * max 4 bullets, and a "Compare all plans" toggle for everything else. Every number is read from src/lib/slots.ts.
 * Paper theme, tokens only (styles: components/outbound/paper-sub.css, .pc).
 */

/** First clause of the service's monthly line, so a bullet stays one line of about 14 words or fewer. */
function short(text: string): string {
  const parts = text.split(/([,:] )/);
  let out = parts[0];
  let i = 1;
  while (out.split(" ").length < 5 && i < parts.length) {
    out += parts[i] + parts[i + 1];
    i += 2;
  }
  const words = out.split(" ");
  return words.length > 16 ? words.slice(0, 16).join(" ") : out;
}

function bookHref(outcome: string, id: string) {
  return `${BOOK.href}?outcome=${outcome}&package=${id}`;
}

function Tick() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  );
}

export default function PackageSpotlight({ outcome, showTrial = true }: { outcome: OutcomeId; showTrial?: boolean }) {
  const [open, setOpen] = useState(false);
  const plans = packagesFor(outcome);
  const main: Package = plans.find((p) => p.featured) ?? plans[0];
  const others = plans.filter((p) => p.id !== main.id);
  const count = itemsSlotCount(main.items);
  const pass = itemsPassThroughMonthly(main.items);
  const free = Math.floor(count / FREE_EVERY);
  const o = outcomeById(outcome);

  return (
    <div>
      <div className="ps-sheet ps-taped pc">
        <div className="tag">{main.name}</div>
        <h3>{o.title}</h3>
        <p className="who">{main.pitch}</p>
        <div className="price">
          <b>{money(priceFor(count))}</b>
          <span>a month</span>
        </div>
        <p className="gift">
          {count} services. <em>The {FREE_EVERY}th is free.</em> (That&apos;s our gift to you)
        </p>
        <div className="boxes" aria-hidden="true">
          {Array.from({ length: count }, (_, i) => (i + 1) % FREE_EVERY === 0).map((f, i) => (
            <i key={i} className={f ? "free" : ""}>
              {f ? "Free" : ""}
            </i>
          ))}
        </div>
        <ul>
          {main.items.slice(0, 4).map((it) => (
            <li key={it.slot}>
              <Tick />
              <span>{short(monthlyFor(it.slot, it.qty ?? 1))}</span>
            </li>
          ))}
        </ul>
        {pass > 0 && <p className="soft">Plus {money(pass)} a month in software, at cost.</p>}
        <a href={bookHref(outcome, main.id)} data-penn-cta="" className="hl-btn">
          {BOOK.label}
          <PenArrow className="btn-arrow" />
        </a>
      </div>

      {showTrial && (
        <p className="pc-sub">
          Not sure yet? <a href={`${TRIAL.href}?outcome=${outcome}`}>Your first build is free.</a>
        </p>
      )}

      <button type="button" className="pc-toggle" aria-expanded={open} aria-controls={`more-${outcome}`} onClick={() => setOpen((v) => !v)}>
        {open ? "Hide the comparison" : "Compare all plans"}
        <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="var(--red)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 7.5 10 13.5 16 7.5" />
        </svg>
      </button>
      <div id={`more-${outcome}`} className={`pc-more ${open ? "open" : ""}`} aria-hidden={!open}>
        <div>
          <div className="ps-narrow" style={{ paddingTop: 12 }}>
            {others.map((p) => {
              const n = itemsSlotCount(p.items);
              return (
                <div key={p.id} className="pc-row">
                  <h4>
                    <span>{p.name}</span>
                    <span>{money(priceFor(n))} a month</span>
                  </h4>
                  <p>{p.pitch}</p>
                  <ul>
                    {p.items.map((it) => (
                      <li key={it.slot}>{short(monthlyFor(it.slot, it.qty ?? 1))}</li>
                    ))}
                  </ul>
                  <p>
                    <a href={bookHref(outcome, p.id)} tabIndex={open ? 0 : -1}>
                      {BOOK.label}
                    </a>
                    {"  "}
                    <a href={customiseHref(p.id)} tabIndex={open ? 0 : -1}>
                      Change a service
                    </a>
                  </p>
                </div>
              );
            })}
            {outcome === "outbound" && (
              <div id="specialist" className="pc-row scroll-mt-24">
                <h4>
                  <span>{OUTBOUND_SPECIALIST.name}</span>
                  <span>from {money(OUTBOUND_SPECIALIST.monthly[0].price)} a month</span>
                </h4>
                <p>{OUTBOUND_SPECIALIST.pitch}</p>
                <ul>
                  {OUTBOUND_SPECIALIST.monthly.map((m) => (
                    <li key={m.id}>
                      {m.label}: {money(m.price)} a month
                    </li>
                  ))}
                </ul>
                <p>
                  <a href={`/book-call/?package=specialist-${OUTBOUND_SPECIALIST.monthly[0].id}`} tabIndex={open ? 0 : -1}>
                    Book a call to get started
                  </a>
                </p>
              </div>
            )}
            <div className="pc-row">
              <h4>
                <span>Build your own</span>
              </h4>
              <p>Pick any services from the full menu and swap any service any month.</p>
              <p>
                <a href="/pricing/#builder" tabIndex={open ? 0 : -1}>
                  Open the builder
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
