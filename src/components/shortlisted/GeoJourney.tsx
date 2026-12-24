"use client";

// Start-to-finish picture of the Shortlisted work: before (AI names someone else), the five steps, after (AI names you).
// Desktop: pinned and scrubbed with GSAP ScrollTrigger. Phone: no pinning, each step plays when it scrolls into view.
// Reduced motion: every step shown in its final state. Names of companies are made up.

import { useRef, type CSSProperties, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./geo-journey.css";

gsap.registerPlugin(ScrollTrigger);

const IMG = "/images/shortlisted/journey";
const s = (i: number) => ({ "--i": i }) as CSSProperties;

function Logo({ name }: { name: "chatgpt" | "claude" | "gemini" | "perplexity" | "google" }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="gj-logo" src={`${IMG}/${name}.${name === "gemini" ? "svg" : "png"}`} alt="" width={22} height={22} loading="lazy" />;
}

const Q = "Who are the best bookkeeping firms for a 30-person online store?";

function SceneChat({ after }: { after: boolean }) {
  return (
    <div className="gj-win">
      <div className="gj-bar"><Logo name="chatgpt" />ChatGPT</div>
      <div className="gj-body">
        <div className="gj-q gj-it" style={s(0)}>{Q}</div>
        <p className="gj-ans gj-it" style={s(1)}>Here are firms buyers often look at:</p>
        {after ? (
          <>
            <div className="gj-row is-you gj-it" style={s(2)}><span className="gj-n">1</span><span>Your company<small>Works with online stores your size</small></span><span className="gj-ok">Named first</span></div>
            <div className="gj-row gj-it" style={s(3)}><span className="gj-n">2</span>Northwind Books</div>
            <div className="gj-row gj-it" style={s(4)}><span className="gj-n">3</span>Harbor &amp; Pine Accounting</div>
            <div className="gj-src gj-it" style={s(5)}><span className="gj-chip is-red">Linked: your answer page</span><span className="gj-chip">Cited: a review site</span></div>
          </>
        ) : (
          <>
            <div className="gj-row gj-it" style={s(2)}><span className="gj-n">1</span>Northwind Books</div>
            <div className="gj-row gj-it" style={s(3)}><span className="gj-n">2</span>Harbor &amp; Pine Accounting</div>
            <div className="gj-row gj-it" style={s(4)}><span className="gj-n">3</span>Lumen Ledger</div>
            <div className="gj-row is-miss gj-it" style={s(5)}><span className="gj-n">?</span>Your company<span className="gj-x">Not named</span></div>
          </>
        )}
      </div>
    </div>
  );
}

const ASSISTANTS = [
  { n: "chatgpt", t: "ChatGPT" },
  { n: "claude", t: "Claude" },
  { n: "gemini", t: "Gemini" },
  { n: "perplexity", t: "Perplexity" },
  { n: "google", t: "Google AI" },
] as const;

function SceneAudit() {
  return (
    <div className="gj-win">
      <div className="gj-bar">Same buyer questions, five places</div>
      <div className="gj-body">
        <div className="gj-tbl">
          {ASSISTANTS.map((a, i) => (
            <div className="gj-tr gj-it" style={s(i)} key={a.n}>
              <Logo name={a.n} />
              <div><b>{a.t}</b><span>Named instead: Northwind Books</span></div>
              <em>You: not named</em>
            </div>
          ))}
        </div>
        <div className="gj-row is-you gj-it" style={s(5)}><span className="gj-n">0</span><span>Baseline saved<small>Month 0, before anything goes live</small></span></div>
      </div>
    </div>
  );
}

function ScenePages() {
  return (
    <div className="gj-win gj-page">
      <div className="gj-bar">Your site<span className="gj-url">yourcompany.com/bookkeeping-for-online-stores</span></div>
      <div className="gj-body">
        <h4 className="gj-it" style={s(0)}>What does bookkeeping cost a 30-person online store?</h4>
        <div className="gj-it" style={s(1)}>
          <div className="gj-tag"><b>Answer first</b></div>
          <div className="gj-bar-line" style={{ width: "96%", marginTop: 8 }} /><div className="gj-bar-line" style={{ width: "88%", marginTop: 6 }} />
        </div>
        <div className="gj-tag gj-it" style={s(2)}><b>Real number</b><span>With its source, linked</span></div>
        <div className="gj-quote gj-it" style={s(3)}>
          <div className="gj-tag"><b>Quote</b><span>Word for word, from the primary source</span></div>
          <div className="gj-bar-line" style={{ width: "80%" }} />
        </div>
        <div className="gj-chips gj-it" style={s(4)}><span className="gj-chip">One question per page</span><span className="gj-chip">Links to sources</span><span className="gj-chip">No keyword stuffing</span></div>
      </div>
    </div>
  );
}

const SATS = [
  { x: 18, y: 18, t: "Review site", d: "Real customer reviews" },
  { x: 82, y: 18, t: "Community thread", d: "A useful answer, in your name" },
  { x: 18, y: 84, t: "Comparison list", d: "An honest side-by-side" },
  { x: 82, y: 84, t: "Partner page", d: "Listed by people you work with" },
];
function SceneMentions() {
  return (
    <div className="gj-win">
      <div className="gj-bar">Who else says it</div>
      <div className="gj-hub">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {SATS.map((p, i) => (
            <path key={p.t} className="gj-it" style={s(i)} pathLength={1} d={`M50 50 L${p.x} ${p.y}`} />
          ))}
        </svg>
        {SATS.map((p, i) => (
          <div className="gj-node gj-it" style={{ ...s(i + 1), left: `${p.x}%`, top: `${p.y}%` }} key={p.t}>{p.t}<small>{p.d}</small></div>
        ))}
        <div className="gj-node is-core" style={{ left: "50%", top: "51%" }}>Your answer page<small>Linked from each</small></div>
      </div>
    </div>
  );
}

const CRAWLERS = [
  { n: "OAI-SearchBot", d: "ChatGPT search" },
  { n: "ClaudeBot", d: "Claude" },
  { n: "PerplexityBot", d: "Perplexity" },
  { n: "Bingbot", d: "Bing, which feeds part of ChatGPT" },
  { n: "Googlebot", d: "Google, Gemini and AI Overviews" },
];
function SceneTech() {
  return (
    <div className="gj-win">
      <div className="gj-bar">Can AI read your site?</div>
      <div className="gj-body">
        {CRAWLERS.map((c, i) => (
          <div className="gj-cr gj-it" style={s(i)} key={c.n}>
            <span>{c.n}<small>{c.d}</small></span>
            <span className="gj-st">
              <span className="gj-fl gj-flA" style={s(i + 1)}>Checking</span>
              <span className="gj-fl gj-flB" style={s(i + 1)}>Can read ✓</span>
            </span>
          </div>
        ))}
        <div className="gj-chips gj-it" style={s(5)}><span className="gj-chip">Pages sent to Google Search Console</span><span className="gj-chip">and Bing Webmaster Tools</span></div>
      </div>
    </div>
  );
}

const MONTHS = ["Start", "Mo 1", "Mo 2", "Mo 3"];
const TRACK: [string, "chatgpt" | "claude" | "gemini" | "perplexity", number[]][] = [
  ["ChatGPT", "chatgpt", [0, 0, 0, 1]],
  ["Claude", "claude", [0, 0, 1, 1]],
  ["Gemini", "gemini", [0, 0, 0, 1]],
  ["Perplexity", "perplexity", [0, 0, 0, 0]],
];
function SceneTrack() {
  return (
    <div className="gj-win">
      <div className="gj-bar">Same 20 questions, every month</div>
      <div className="gj-body">
        <div className="gj-grid">
          <span />
          {MONTHS.map((m, c) => <span className="gj-h gj-it" style={s(c)} key={m}>{m}</span>)}
          {TRACK.map(([name, logo, vals]) => (
            <div style={{ display: "contents" }} key={name}>
              <span className="gj-who"><Logo name={logo} /><span className="gj-wn">{name}</span></span>
              {vals.map((v, c) => (
                <span className="gj-cell" key={c}>
                  {v ? (
                    <><i className="gj-fl gj-flA" style={s(c + 1)} /><i className="gj-fl gj-flB" style={s(c + 1)} /></>
                  ) : (
                    <i className="gj-flA" style={{ opacity: 1 }} />
                  )}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="gj-chips gj-it" style={s(5)}><span className="gj-chip">Hollow = not named</span><span className="gj-chip is-red">Filled = named</span><span className="gj-chip">One-page readout</span></div>
      </div>
    </div>
  );
}

type Step = { rail: string; badge: string; title: string; text: string; scene: ReactNode };
const STEPS: Step[] = [
  { rail: "Before", badge: "Now", title: "A buyer asks. AI names someone else.", text: "Someone asks ChatGPT who to hire. The answer lists three of your competitors. You are not in it.", scene: <SceneChat after={false} /> },
  { rail: "Audit", badge: "1", title: "We audit where you stand", text: "We ask the questions your buyers ask in ChatGPT, Claude, Gemini, Perplexity and Google's AI, and write down who gets named and which pages get cited.", scene: <SceneAudit /> },
  { rail: "Pages", badge: "2", title: "Pages that answer the question", text: "One page for each buyer question. The answer comes first, with real numbers, their sources and word-for-word quotes.", scene: <ScenePages /> },
  { rail: "Mentions", badge: "3", title: "Mentions on other trusted sites", text: "AI leans on what others say about you: review sites, community threads, comparison lists, partner pages. We work on those one honest step at a time.", scene: <SceneMentions /> },
  { rail: "Technical", badge: "4", title: "Fix what keeps AI from reading you", text: "We check that AI crawlers can get in and that Google and Bing have your pages.", scene: <SceneTech /> },
  { rail: "Tracking", badge: "5", title: "Track it every month", text: "The same questions, every month, from a clean session. You get a one-page readout of what moved.", scene: <SceneTrack /> },
  { rail: "After", badge: "Then", title: "A buyer asks. AI names you.", text: "Named and linked on the questions we worked on. It builds over months, and we promise the work and the tracking, not a date.", scene: <SceneChat after /> },
];
const N = STEPS.length;

export default function GeoJourney() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const lis = Array.from(el.querySelectorAll<HTMLElement>(".gj-step"));
      const dots = Array.from(el.querySelectorAll<HTMLElement>(".gj-rail li"));
      el.dataset.js = "1";
      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        el.dataset.mode = "pin";
        const clamp = (v: number) => Math.min(1, Math.max(0, v));
        const st = ScrollTrigger.create({
          trigger: stage.current,
          start: "top 84px",
          end: () => `+=${Math.round(window.innerHeight * 0.75 * N)}`,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            el.style.setProperty("--p", String(p));
            const active = Math.min(N - 1, Math.floor(p * N));
            lis.forEach((li, i) => {
              li.style.setProperty("--sp", String(clamp(p * N - i)));
              if (i === active) li.setAttribute("data-active", "");
              else li.removeAttribute("data-active");
            });
            dots.forEach((d, i) => {
              d.toggleAttribute("data-now", i === active);
              d.toggleAttribute("data-done", i < active);
            });
          },
        });
        st.vars.onUpdate?.(st);
        return () => {
          el.dataset.mode = "stack";
          el.style.removeProperty("--p");
          lis.forEach((li) => { li.removeAttribute("data-active"); li.style.removeProperty("--sp"); });
        };
      });

      mm.add("(max-width: 899px) and (prefers-reduced-motion: no-preference)", () => {
        el.dataset.mode = "stack";
        const io = new IntersectionObserver(
          (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-on"); io.unobserve(e.target); } }),
          { threshold: 0.3 }
        );
        lis.forEach((li) => io.observe(li));
        return () => io.disconnect();
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        el.dataset.mode = "static";
      });
      // wide screens that want motion are handled above; this also covers reduced motion on any width
    },
    { scope: root }
  );

  return (
    <section ref={root} className="gj" data-mode="stack" aria-labelledby="gj-title">
      <div className="gj-in">
        <div className="gj-head">
          <h2 id="gj-title" className="gj-h2">From <span className="gj-red">not named</span> to named.</h2>
          <p className="gj-lead">Where you are today, what we do, and how a buyer ends up hearing your name from AI.</p>
        </div>
        <div ref={stage} className="gj-stage" style={{ marginTop: 40 }}>
          <div className="gj-rail" aria-hidden="true">
            <div className="gj-rail-line"><i /></div>
            <ol>{STEPS.map((st) => <li key={st.rail}><span>{st.rail}</span></li>)}</ol>
          </div>
          <ol className="gj-steps">
            {STEPS.map((st, i) => (
              <li className="gj-step" key={st.rail} style={{ "--sp": 0 } as CSSProperties}>
                <div className="gj-cap">
                  <span className="gj-badge">{st.badge}</span>
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                </div>
                <div className="gj-scene" aria-label={`Step ${i + 1} of ${N}: ${st.rail}`}>{st.scene}</div>
              </li>
            ))}
          </ol>
          <p className="gj-hint">Keep scrolling</p>
        </div>
      </div>
    </section>
  );
}
