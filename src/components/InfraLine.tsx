"use client";

import Reveal from "@/components/Reveal";

const points = [
  "Run on our own warmed domains",
  "Inbox health watched daily",
  "Your main domain stays clean",
];

/** Paper strip (2026-12-24): styles are .ps-infra in components/outbound/paper-sub.css, scoped under .bai.bai-light. */
export default function InfraLine() {
  return (
    <section id="infra-line" className="ps-sec">
      <Reveal className="ps-wrap ps-infra">
        <span className="lead">We handle the sending setup, so you never risk your domain.</span>
        <span className="pts">
          {points.map((p) => (
            <span className="pt" key={p}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7" />
              </svg>
              {p}
            </span>
          ))}
        </span>
      </Reveal>
    </section>
  );
}
