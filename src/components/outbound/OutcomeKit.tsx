"use client";

import { useState, type ReactNode } from "react";
import Reveal from "@/components/Reveal";
import { PenArrow } from "@/components/home/Pen";
import { MIN_SLOTS, money, priceFor, TRIAL } from "@/lib/slots";

/**
 * Shared building blocks for the outcome pages /outbound/ and /linkedin-authority/ (2026-10-30).
 * Paper cut-out theme 2026-12-24: styles live in ./paper-sub.css (scoped under .bai.bai-light).
 * Prices, slot names and the trial link all come from src/lib/slots.ts.
 */

export function trialHref(outcome: string) {
  return `${TRIAL.href}?outcome=${outcome}`;
}

export function TrialButton({ outcome, label = TRIAL.label, className = "" }: { outcome: string; label?: string; className?: string }) {
  return (
    <a href={trialHref(outcome)} data-penn-cta="" className={`hl-btn ${className}`}>
      {label}
      <PenArrow className="btn-arrow" />
    </a>
  );
}

export function GhostButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="hl-link">
      {children}
    </a>
  );
}

export function SectionHead({
  label,
  title,
  sub,
  center = true,
}: {
  label?: string;
  title: ReactNode;
  sub?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={`ps-head ${center ? "" : "!mx-0 !text-left"}`}>
      {label && (
        <Reveal as="p" className="ps-label">
          {label}
        </Reveal>
      )}
      <Reveal as="h2" className="ps-h2">
        {title}
      </Reveal>
      {sub && (
        <Reveal as="p" delay={80} className="ps-sub">
          {sub}
        </Reveal>
      )}
    </div>
  );
}

export function OutcomeHero({
  outcome,
  title,
  sub,
  buttonLabel,
  hint,
}: {
  outcome: string;
  title: ReactNode;
  sub: ReactNode;
  /** Overrides the hero button label (outbound while it is waitlist only, ruling #32 2026-11-30). */
  buttonLabel?: string;
  /** Replaces the trial line under the hero button (outbound while it is waitlist only, ruling #38 2026-12-01). */
  hint?: string;
}) {
  return (
    <section className="ps-hero">
      <div className="mx-auto max-w-6xl">
        <Reveal as="h1">{title}</Reveal>
        <Reveal as="p" delay={80} className="ps-lead">
          {sub}
        </Reveal>
        <Reveal delay={160} className="ps-actions">
          <TrialButton outcome={outcome} label={buttonLabel} />
          <a href="#packages" className="hl-link">
            See the plans
          </a>
        </Reveal>
        <Reveal as="p" delay={200} className="ps-hint">
          {hint ?? TRIAL.sub}
        </Reveal>
      </div>
    </section>
  );
}

/** Five questions up front, the rest behind a small toggle. All of them are in the HTML. */
export function PageFaq({ items }: { items: { q: string; a: ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const [more, setMore] = useState(false);
  const row = (f: { q: string; a: ReactNode }, i: number, hidden = false) => {
    const isOpen = open === i;
    return (
      <div key={f.q} className={`row ${isOpen ? "open" : ""}`}>
        <button type="button" aria-expanded={isOpen} tabIndex={hidden ? -1 : 0} onClick={() => setOpen(isOpen ? null : i)} className="q">
          <span>{f.q}</span>
          <svg className="plus" viewBox="0 0 20 20" fill="none" stroke="var(--red)" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M10.2 2.6 C 9.6 7, 10.4 12.6, 9.8 17.4 M2.4 10.4 C 7 9.6, 13 10.6, 17.6 9.8" />
          </svg>
        </button>
        <div className="ans">
          <div>
            <p>{f.a}</p>
          </div>
        </div>
      </div>
    );
  };
  const first = items.slice(0, 5);
  const rest = items.slice(5);
  return (
    <section className="ps-sec">
      <div className="ps-narrow">
        <SectionHead title={<>Common questions.</>} />
        <div className="ps-faq">
          {first.map((f, i) => row(f, i))}
          {rest.length > 0 && (
            <div id="faq-more" className={`ps-faq-more ${more ? "open" : ""}`} aria-hidden={!more}>
              <div>{rest.map((f, i) => row(f, i + 5, !more))}</div>
            </div>
          )}
        </div>
        {rest.length > 0 && (
          <button type="button" className="pc-toggle" aria-expanded={more} aria-controls="faq-more" onClick={() => setMore((v) => !v)}>
            {more ? "Fewer questions" : "More questions"}
            <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="var(--red)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 7.5 10 13.5 16 7.5" />
            </svg>
          </button>
        )}
      </div>
    </section>
  );
}

/** buttonLabel and footnote={false}: outbound while it is waitlist only (ruling #32 2026-11-30); defaults unchanged. */
export function PageCta({
  outcome,
  title,
  sub,
  buttonLabel,
  footnote = true,
}: {
  outcome: string;
  title: ReactNode;
  sub: ReactNode;
  buttonLabel?: string;
  footnote?: boolean;
}) {
  return (
    <section className="ps-final">
      <Reveal className="in">
        <h2 className="ps-h2">{title}</h2>
        <p className="sub">{sub}</p>
        <div className="btns">
          <TrialButton outcome={outcome} label={buttonLabel} />
          <GhostButton href="/pricing/">See pricing</GhostButton>
        </div>
        {footnote && <p className="foot">Your first build is free. Then month to month, from {money(priceFor(MIN_SLOTS))}.</p>}
      </Reveal>
    </section>
  );
}

/** Watches an element and fires once when it scrolls into view. Respects reduced motion. */
export { useOnceInView } from "./useOnceInView";
