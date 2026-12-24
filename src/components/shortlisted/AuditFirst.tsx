"use client";

// "What we do: audit first." Desktop: the left side stays put while the steps on the right open one by one as you scroll,
// and the intro words clear from a blur. Phone: no pinning, everything open, words clear when they scroll into view.
// Reduced motion: everything open and clear.

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./geo-journey.css";

gsap.registerPlugin(ScrollTrigger);

const LEAD = "We start from what ChatGPT, Claude, Gemini and Google's AI say about you today, so we only do the work that is missing.";
const WORDS = LEAD.split(" ");

const ITEMS = [
  {
    t: "Audit your presence",
    d: "We ask the five assistants 15 to 25 questions in your buyers' own words, and write down who gets named instead of you and which pages get cited.",
    chips: ["15 to 25 buyer questions", "Four assistants plus Google's AI", "Who is named instead", "Pages they cite", "A month 0 baseline"],
  },
  {
    t: "Check who else talks about you",
    d: "Review sites, community threads, comparison lists and partner pages carry much of what AI repeats. We see where you appear and where your competitors do.",
    chips: ["Review sites", "Community threads", "Comparison lists", "Partner and marketplace listings"],
  },
  {
    t: "Pages that answer",
    d: "We map each buyer question to one page that answers it in the first lines, with real numbers and their sources, quotes word for word, and links out.",
    chips: ["One question per page", "Answer first", "Numbers with sources", "No keyword stuffing"],
  },
  {
    t: "Technical",
    d: "We check that AI crawlers can read your site, starting from",
    redact: "yourcompany.com",
    dEnd: ", and that Google and Bing have your pages.",
    chips: ["OAI-SearchBot, ClaudeBot, PerplexityBot", "Googlebot and Bingbot", "Search Console", "Bing Webmaster Tools"],
  },
  {
    t: "Then track it monthly",
    d: "The same questions every month, from a clean session, logged with the date. You get a one-page readout and we decide the next move from it.",
    chips: ["Same questions monthly", "Logged with date", "One-page readout"],
  },
];
const N = ITEMS.length;

export default function AuditFirst() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const rows = Array.from(el.querySelectorAll<HTMLElement>(".af-row"));
      const left = el.querySelector<HTMLElement>(".af-left");
      el.dataset.js = "1";
      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        el.dataset.mode = "pin";
        // intro words clear as the section scrolls into place
        const lead = ScrollTrigger.create({
          trigger: el,
          start: "top 75%",
          end: "top 110px",
          onUpdate: (self) => el.style.setProperty("--lp", String(self.progress)),
          onRefresh: (self) => el.style.setProperty("--lp", String(self.progress)),
        });
        const steps = ScrollTrigger.create({
          trigger: track.current,
          start: "top 84px",
          end: "bottom bottom",
          onUpdate: (self) => {
            const a = Math.min(N - 1, Math.floor(self.progress * (N + 0.6)));
            rows.forEach((r, i) => r.toggleAttribute("data-active", i === a));
          },
        });
        rows.forEach((r, i) => r.toggleAttribute("data-active", i === 0));
        return () => {
          lead.kill();
          steps.kill();
          el.dataset.mode = "stack";
          el.style.removeProperty("--lp");
          rows.forEach((r) => r.removeAttribute("data-active"));
        };
      });

      mm.add("(max-width: 899px) and (prefers-reduced-motion: no-preference)", () => {
        el.dataset.mode = "stack";
        const io = new IntersectionObserver(
          (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-on"); io.unobserve(e.target); } }),
          { threshold: 0.25 }
        );
        if (left) io.observe(left);
        rows.forEach((r) => io.observe(r));
        return () => io.disconnect();
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        el.dataset.mode = "static";
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="af" data-mode="stack" aria-labelledby="af-title" style={{ ["--n" as string]: N }}>
      <div ref={track} className="af-track">
        <div className="af-stick">
          <div className="af-left">
            <h2 id="af-title" className="af-h2">What we do: <span>audit first.</span></h2>
            <p className="af-lead" style={{ ["--wn" as string]: WORDS.length + 6 }}>
              {WORDS.map((w, i) => (
                <span key={i}>
                  <span className="af-w" style={{ ["--w" as string]: i, ["--wn" as string]: WORDS.length + 6 }}>{w}</span>{" "}
                </span>
              ))}
            </p>
            <a href="/book-call/" className="af-btn">
              Book a call
              <svg viewBox="0 0 24 24" fill="none" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </a>
            <p className="af-honest">We promise the work and the monthly tracking. We do not promise a date for being the recommendation, because nobody can.</p>
          </div>
          <ol className="af-list">
            {ITEMS.map((it, i) => (
              <li className="af-row" key={it.t}>
                <h3><span className="af-arrow" aria-hidden="true">→</span>{it.t}<em>{String(i + 1).padStart(2, "0")}</em></h3>
                <div className="af-more">
                  <div>
                    <p>
                      {it.d}
                      {it.redact && <> <span className="af-redact">{it.redact}</span>{it.dEnd}</>}
                    </p>
                    <div className="af-chips">{it.chips.map((c) => <span key={c}>{c}</span>)}</div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
