"use client";

import Reveal from "@/components/Reveal";


/**
 * Proof rule (2026-12-30): only counts the proof sheet allows (campaign-master PROOF-AND-CREDIBILITY.md section 1a).
 * Taken out that day: "45 qualified leads" from 43 replies (cannot be true: 48 of 423 wrote back), the marketing agency card
 * (its own picture disagrees with it), and the pipeline dollars (a typed in deal value, not money anyone made).
 */
type Camp = {
  icon: string;
  title: string;
  sub: string;
  stats: { v: string; l: string; green?: boolean }[];
  /** The campaign's own dashboard. Without one the card draws the count, one dot a person. */
  img?: string;
  dots?: { all: number; on: number; label: string };
};

const campaigns: Camp[] = [
  {
    icon: "💻",
    title: "SaaS signup trial offer",
    sub: "529 people interested",
    stats: [
      { v: "11,436", l: "People emailed" },
      { v: "8.32%", l: "Reply rate" },
      { v: "529", l: "Interested", green: true },
    ],
    img: "/images/saas-signup-trial-offer.png",
  },
  {
    icon: "🎟️",
    title: "Paid events tickets offer",
    sub: "102 people interested in one month",
    stats: [
      { v: "17,181", l: "People emailed" },
      { v: "1 month", l: "December 2025" },
      { v: "102", l: "Interested", green: true },
    ],
    img: "/images/onezerotwo-oppurtunity-snaps.png",
  },
  {
    icon: "🎥",
    title: "Video production for software companies",
    sub: "48 of 423 founders wrote back",
    stats: [
      { v: "423", l: "Founders emailed" },
      { v: "11.3%", l: "Wrote back" },
      { v: "48", l: "Replies", green: true },
    ],
    dots: { all: 423, on: 48, label: "423 dots, one for each founder we emailed. The 48 red ones wrote back." },
  },
];

/** One dot a person, the ones who answered in red, spread evenly so nobody reads a pattern into it. */
function Dots({ all, on, label }: { all: number; on: number; label: string }) {
  const cols = 33, gap = 9;
  return (
    <svg viewBox={`0 0 ${cols * gap} ${Math.ceil(all / cols) * gap}`} role="img" aria-label={label} style={{ display: "block", width: "100%", height: "auto" }}>
      {Array.from({ length: all }, (_, i) => {
        const hit = Math.floor(((i + 1) * on) / all) > Math.floor((i * on) / all);
        return <circle key={i} cx={(i % cols) * gap + gap / 2} cy={Math.floor(i / cols) * gap + gap / 2} r={hit ? 3.4 : 2.1} fill={hit ? "#C4161C" : "#CFC8B8"} />;
      })}
    </svg>
  );
}

function Card({ c, compact }: { c: Camp; compact?: boolean }) {
  return (
    <div className="camp-card" style={{ width: "auto" }}>
      <div className="camp-head">
        {!compact && <div className="camp-icon">{c.icon}</div>}
        <div>
          <div className="camp-title">{c.title}</div>
          <div className="camp-sub">{c.sub}</div>
        </div>
      </div>
      <div className="camp-stats" style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
        {c.stats.map((s, i) => (
          <div key={i}>
            <div className="camp-stat-v" style={s.green ? { color: "var(--green)" } : undefined}>
              {s.v}
            </div>
            <div className="camp-stat-l">{s.l}</div>
          </div>
        ))}
      </div>
      <div className="camp-shot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {c.img && <img src={c.img} alt={`${c.title} campaign dashboard`} loading="lazy" />}
        {c.dots && <Dots {...c.dots} />}
      </div>
    </div>
  );
}

export default function ResultsMarqueeTest({ compact = false }: { compact?: boolean } = {}) {
  return (
    <section id="results-section">
      <div className="sec dark">
        <div className="sec-inner">
          {!compact && (
            <Reveal className="tpill">
              <div className="tpill-stars">★★★★★</div>
              <div className="tpill-quote">
                &ldquo;Generated a lot of great leads with a very targeted list. Excellent work.&rdquo;
              </div>
              <div className="tpill-author">Verified Upwork review</div>
            </Reveal>
          )}
          {!compact && <Reveal className="sec-label">Campaign Snapshots</Reveal>}
          <Reveal as="h2" className="sec-h2">
            {compact ? (
              <>
                We don&apos;t hope for replies.
                <br />
                <em>We engineer them.</em>
              </>
            ) : (
              <>
                We Don&apos;t Hope for Replies.
                <br />
                <em>We Engineer Them.</em>
              </>
            )}
          </Reveal>
          {!compact && (
            <Reveal as="p" className="sec-sub" delay={80}>
              Three campaigns we ran for clients, counted in the sending tool.
            </Reveal>
          )}

          <Reveal className="mt-8 grid gap-5 md:grid-cols-3">
            {campaigns.map((c) => (
              <Card key={c.title} c={c} compact={compact} />
            ))}
          </Reveal>

          <div style={{ textAlign: "center", marginTop: 32 }}>
            <a href="/outbound/" className="btn-red" style={{ fontSize: 13, padding: "11px 24px" }}>
              See how outbound works →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
