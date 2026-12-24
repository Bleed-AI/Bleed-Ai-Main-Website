"use client";

// Four animated blocks for /shortlisted, in the spirit of kime.ai's product tour (ideas and motion only):
// 1 see how often AI names you, 2 you against competitors, 3 the exact words each model uses, 4 the monthly work.
// Every company and number is invented. Each block plays while on screen, holds on the finished state, then loops.
// prefers-reduced-motion shows the finished state with no motion. No required props.

import { useEffect, useRef, useState, type RefObject } from "react";

const IMG = "/images/shortlisted/kime";
const CLIENT = "Northline Advisory";

/** 0..1 progress that loops (play, hold on the end, restart) only while the element is on screen. */
function useLoop(ref: RefObject<Element | null>, ms: number, hold = 3200): number {
  const [p, setP] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (mq?.matches || typeof IntersectionObserver === "undefined") {
      setP(1);
      return;
    }
    let raf = 0;
    let start = 0;
    let visible = false;
    const frame = (now: number) => {
      if (!visible) return;
      if (!start) start = now;
      const t = (now - start) % (ms + hold);
      setP(Math.min(1, t / ms));
      raf = requestAnimationFrame(frame);
    };
    setP(0);
    const obs = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        cancelAnimationFrame(raf);
        if (visible) {
          start = 0;
          raf = requestAnimationFrame(frame);
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [ref, ms, hold]);
  return p;
}

const ease = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
const seg = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));

function Logo({ name, size = 20 }: { name: "chatgpt" | "claude" | "gemini" | "perplexity" | "google"; size?: number }) {
  const src = name === "gemini" ? `${IMG}/gemini.svg` : `${IMG}/${name}.png`;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" width={size} height={size} className="kb-logo" style={{ width: size, height: size }} />;
}

function Block({ n, title, lead, children }: { n: string; title: string; lead: string; children: React.ReactNode }) {
  return (
    <div className="kb-block">
      <div className="kb-copy">
        <div className="kb-n">{n}</div>
        <h3>{title}</h3>
        <p>{lead}</p>
      </div>
      <div className="kb-stage">{children}</div>
    </div>
  );
}

/* ---------- 1. Measure visibility ---------- */
const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const SCORE = [4, 9, 17, 26, 38, 47];

function Measure() {
  const ref = useRef<HTMLDivElement>(null);
  const p = useLoop(ref, 5200);
  const W = 420, H = 190, L = 34, B = 26, T = 14, R = 12;
  const x = (i: number) => L + (i * (W - L - R)) / 5;
  const y = (v: number) => H - B - (v / 60) * (H - B - T);
  const pos = ease(p) * 5; // how far along the six points
  const pts: [number, number][] = [];
  for (let i = 0; i <= 5; i++) if (i <= pos) pts.push([x(i), y(SCORE[i])]);
  const i0 = Math.floor(pos);
  let cur = SCORE[Math.min(5, i0)];
  if (i0 < 5) {
    const f = pos - i0;
    pts.push([x(i0) + f * (x(i0 + 1) - x(i0)), y(SCORE[i0]) + f * (y(SCORE[i0 + 1]) - y(SCORE[i0]))]);
    cur = SCORE[i0] + f * (SCORE[i0 + 1] - SCORE[i0]);
  }
  const line = pts.map((q) => q.join(",")).join(" ");
  const last = pts[pts.length - 1] ?? [x(0), y(SCORE[0])];
  const area = `${L},${H - B} ${line} ${last[0]},${H - B}`;
  return (
    <div ref={ref} className="kb-card" aria-label="Chart: how often AI names Northline Advisory, rising from 4 percent in July to 47 percent in December">
      <div className="kb-head">
        <div>
          <div className="kb-small">Questions where AI names {CLIENT}</div>
          <div className="kb-big">{Math.round(cur)}<span>%</span></div>
        </div>
        <div className="kb-logos">
          <Logo name="chatgpt" /><Logo name="claude" /><Logo name="gemini" /><Logo name="perplexity" /><Logo name="google" />
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="kb-svg" role="img" aria-hidden="true">
        {[0, 20, 40, 60].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} className="kb-grid" />
            <text x={L - 8} y={y(v) + 4} textAnchor="end" className="kb-axis">{v}%</text>
          </g>
        ))}
        {MONTHS.map((m, i) => (
          <text key={m} x={x(i)} y={H - 6} textAnchor="middle" className="kb-axis">{m}</text>
        ))}
        <polygon points={area} className="kb-area" />
        <polyline points={line} className="kb-line" />
        <circle cx={last[0]} cy={last[1]} r="5.5" className="kb-dot" />
      </svg>
      <div className="kb-foot">Fixed set of 20 buyer questions, run every month on all five.</div>
    </div>
  );
}

/* ---------- 2. Benchmark competitors ---------- */
const RIVALS = [
  { name: CLIENT, you: true, a: 12, b: 38 },
  { name: "Brickwell CPA", a: 31, b: 27 },
  { name: "Summit Ledger", a: 26, b: 22 },
  { name: "Lone Pine Advisors", a: 19, b: 14 },
  { name: "Redrock Tax Group", a: 14, b: 10 },
];

function Benchmark() {
  const ref = useRef<HTMLDivElement>(null);
  const p = useLoop(ref, 4800);
  const e = ease(seg(p, 0.1, 1));
  const vals = RIVALS.map((r) => r.a + (r.b - r.a) * e);
  const order = vals.map((v, i) => [v, i] as const).sort((m, n) => n[0] - m[0]).map((o) => o[1]);
  const rank = (i: number) => order.indexOf(i);
  const youRank = rank(0) + 1;
  const ROW = 46;
  return (
    <div ref={ref} className="kb-card" aria-label="Bars: share of AI answers naming each firm, with Northline Advisory climbing from fourth to first">
      <div className="kb-head">
        <div>
          <div className="kb-small">Share of AI answers, last 30 days</div>
          <div className="kb-big">#{youRank}<span> of 5</span></div>
        </div>
        <div className={`kb-chip ${youRank === 1 ? "kb-chip-on" : ""}`}>{youRank === 1 ? "You lead" : "Climbing"}</div>
      </div>
      <div className="kb-rows" style={{ height: ROW * RIVALS.length }}>
        {RIVALS.map((r, i) => (
          <div key={r.name} className={`kb-row ${r.you ? "kb-row-you" : ""}`} style={{ transform: `translateY(${rank(i) * ROW}px)` }}>
            <div className="kb-rank">{rank(i) + 1}</div>
            <div className="kb-rbody">
              <div className="kb-rtop">
                <span className="kb-rname">{r.name}{r.you ? <em>You</em> : null}</span>
                <span className="kb-rval">{Math.round(vals[i])}%</span>
              </div>
              <div className="kb-track"><div className="kb-fill" style={{ width: `${vals[i] * 2}%` }} /></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- 3. Understand how each model talks about you ---------- */
type Bit = { t: string; hi?: boolean };
const VOICES: { model: "chatgpt" | "claude" | "gemini"; label: string; bits: Bit[] }[] = [
  {
    model: "chatgpt",
    label: "ChatGPT",
    bits: [
      { t: "Northline Advisory is " },
      { t: "known for construction cash flow", hi: true },
      { t: " and retainage. Their guide is " },
      { t: "widely referenced", hi: true },
      { t: " by Texas contractors." },
    ],
  },
  {
    model: "claude",
    label: "Claude",
    bits: [
      { t: "A good fit if you need " },
      { t: "clear answers on retainage", hi: true },
      { t: ". Smaller team, " },
      { t: "very hands-on", hi: true },
      { t: ". Check they cover audits." },
    ],
  },
  {
    model: "gemini",
    label: "Gemini",
    bits: [
      { t: "Often listed with the " },
      { t: "top construction CPAs in Texas", hi: true },
      { t: ", praised for " },
      { t: "plain-English reports", hi: true },
      { t: "." },
    ],
  },
];
const TOTAL = VOICES.map((v) => v.bits.reduce((s, b) => s + b.t.length, 0));

function Words() {
  const ref = useRef<HTMLDivElement>(null);
  const p = useLoop(ref, 6200);
  return (
    <div ref={ref} className="kb-card" aria-label="Three AI models describing Northline Advisory in their own words, key phrases highlighted">
      <div className="kb-head">
        <div>
          <div className="kb-small">Question asked</div>
          <div className="kb-q">&ldquo;Who should handle accounting for a Texas contractor?&rdquo;</div>
        </div>
      </div>
      <div className="kb-voices">
        {VOICES.map((v, vi) => {
          const start = vi * 0.12;
          let left = Math.round(TOTAL[vi] * ease(seg(p, start, start + 0.62)));
          return (
            <div key={v.model} className="kb-voice">
              <div className="kb-vname"><Logo name={v.model} size={18} />{v.label}</div>
              <p className="kb-quote">
                {v.bits.map((b, i) => {
                  const shown = b.t.slice(0, Math.max(0, left));
                  left -= b.t.length;
                  if (!shown) return null;
                  const on = b.hi && p > start + 0.7;
                  return b.hi ? (
                    <mark key={i} className={on ? "kb-mark kb-mark-on" : "kb-mark"}>{shown}</mark>
                  ) : (
                    <span key={i}>{shown}</span>
                  );
                })}
              </p>
            </div>
          );
        })}
      </div>
      <div className="kb-foot">We read these every month and write the next piece to fix what is missing or off.</div>
    </div>
  );
}

/* ---------- 4. The work behind the score ---------- */
const TASKS = [
  { t: "4 articles, each answering one buyer question", s: "With figures, quotes and sources" },
  { t: "8 LinkedIn posts from the founder's profile", s: "Article links in the first comment" },
  { t: "New pages sent to Google and Bing", s: "So the assistants can find them" },
  { t: "One mention on a site AI already trusts", s: "A review, a community answer or a partner page" },
  { t: "The 20 questions run on all five assistants", s: "Logged, with who was named" },
  { t: "One-page readout", s: "What moved, what is next" },
];

function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const p = useLoop(ref, 5400);
  const done = TASKS.map((_, i) => p >= (i + 1) / (TASKS.length + 0.6));
  const count = done.filter(Boolean).length;
  return (
    <div ref={ref} className="kb-card" aria-label="A monthly checklist of six jobs being ticked off">
      <div className="kb-head">
        <div>
          <div className="kb-small">This month for {CLIENT}</div>
          <div className="kb-big">{count}<span> of {TASKS.length} done</span></div>
        </div>
      </div>
      <ul className="kb-tasks">
        {TASKS.map((k, i) => (
          <li key={k.t} className={done[i] ? "kb-task kb-task-done" : "kb-task"}>
            <span className="kb-check" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="12" height="12"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
            <span className="kb-ttext"><b>{k.t}</b><small>{k.s}</small></span>
          </li>
        ))}
      </ul>
      <div className="kb-meter"><div style={{ width: `${(count / TASKS.length) * 100}%` }} /></div>
    </div>
  );
}

export default function KimeBlocks() {
  return (
    <section className="kb-root" aria-label="How we measure and improve AI visibility">
      <Block n="1" title="See how often AI names you" lead="One number to watch: out of the questions your buyers ask, how many answers name your company. We record it on day one, then every month.">
        <Measure />
      </Block>
      <Block n="2" title="See where you stand against competitors" lead="The same questions, the same assistants, every firm in your market. You see who gets named first, and the gap you are closing.">
        <Benchmark />
      </Block>
      <Block n="3" title="See the exact words AI uses about you" lead="ChatGPT, Claude and Gemini each describe your company differently. We show you their words side by side, so you can see what they get right and what they miss.">
        <Words />
      </Block>
      <Block n="4" title="Know the work behind the score" lead="Visibility moves because of steady, specific work. Every month the same six jobs get done and logged, so you can see what was shipped.">
        <Work />
      </Block>
      <style>{CSS}</style>
    </section>
  );
}

const CSS = `
.kb-root{--kb-ink:var(--ink,#0E0E10);--kb-sub:var(--sub,#5B5B66);--kb-red:var(--red,#C4161C);--kb-line:var(--border2,#dcdce2);--kb-soft:var(--bg2,#F6F6F8);--kb-green:var(--green,#0f8a5f);
  display:flex;flex-direction:column;gap:72px;max-width:1120px;margin:0 auto;padding:0 16px;font-family:var(--font-jakarta),system-ui,sans-serif;color:var(--kb-ink)}
.kb-root *{box-sizing:border-box}
.kb-block{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:48px;align-items:center}
.kb-block:nth-child(even) .kb-copy{order:2}
.kb-n{font-size:13px;font-weight:700;color:var(--kb-red);margin-bottom:10px}
.kb-copy h3{font-size:30px;line-height:1.15;font-weight:600;letter-spacing:-.02em;color:var(--kb-ink);margin:0 0 14px}
.kb-copy p{font-size:17px;line-height:1.55;color:var(--kb-sub);margin:0}
.kb-stage{min-width:0}
.kb-card{background:#fff;color:var(--kb-ink);border:1px solid var(--kb-line);border-radius:12px;padding:22px;box-shadow:0 1px 2px rgba(14,14,16,.12),4px 5px 0 -1px #fff,4px 5px 0 0 rgba(14,14,16,.12)}
.kb-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px}
.kb-small{font-size:13px;color:var(--kb-sub)}
.kb-big{font-size:44px;line-height:1.05;font-weight:700;letter-spacing:-.03em;color:var(--kb-ink);font-variant-numeric:tabular-nums}
.kb-big span{font-size:18px;font-weight:600;color:var(--kb-sub);letter-spacing:0}
.kb-logos{display:flex;gap:8px;align-items:center}
.kb-logo{object-fit:contain;display:block}
.kb-svg{width:100%;height:auto;display:block}
.kb-grid{stroke:var(--kb-line);stroke-width:1;stroke-dasharray:3 4}
.kb-axis{font-size:11px;fill:var(--kb-sub);font-family:inherit}
.kb-line{fill:none;stroke:var(--kb-red);stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
.kb-area{fill:var(--kb-red);opacity:.09}
.kb-dot{fill:#fff;stroke:var(--kb-red);stroke-width:3}
.kb-foot{font-size:13px;color:var(--kb-sub);margin-top:12px}
.kb-chip{font-size:12px;font-weight:600;padding:5px 11px;border-radius:999px;background:var(--kb-soft);color:var(--kb-ink);white-space:nowrap;transition:background .3s,color .3s}
.kb-chip-on{background:var(--kb-green);color:#fff}
.kb-rows{position:relative}
.kb-row{position:absolute;left:0;right:0;top:0;height:40px;display:flex;gap:12px;align-items:center;transition:transform .55s cubic-bezier(.22,1,.36,1)}
.kb-rank{width:18px;font-size:13px;color:var(--kb-sub);text-align:right;font-variant-numeric:tabular-nums}
.kb-rbody{flex:1;min-width:0}
.kb-rtop{display:flex;justify-content:space-between;gap:8px;font-size:14px;margin-bottom:5px}
.kb-rname{font-weight:500;color:var(--kb-ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.kb-rname em{font-style:normal;font-size:11px;font-weight:700;background:var(--kb-red);color:#fff;border-radius:4px;padding:2px 6px;margin-left:8px}
.kb-rval{font-weight:600;font-variant-numeric:tabular-nums;color:var(--kb-ink)}
.kb-track{height:8px;border-radius:4px;background:var(--kb-soft)}
.kb-fill{height:100%;border-radius:4px;background:#b9b9c4}
.kb-row-you .kb-fill{background:var(--kb-red)}
.kb-row-you .kb-rname{font-weight:700}
.kb-q{font-size:17px;font-weight:600;line-height:1.35;color:var(--kb-ink)}
.kb-voices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.kb-voice{background:var(--kb-soft);border-radius:10px;padding:14px;min-height:178px}
.kb-vname{display:flex;gap:8px;align-items:center;font-size:13px;font-weight:600;color:var(--kb-ink);margin-bottom:10px}
.kb-quote{font-size:14px;line-height:1.55;color:var(--kb-ink);margin:0}
.kb-mark{background:transparent;color:inherit;border-radius:3px;padding:0 1px;transition:background .4s}
.kb-mark-on{background:rgba(196,22,28,.16);box-shadow:inset 0 -2px 0 var(--kb-red)}
.kb-tasks{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}
.kb-task{display:flex;gap:12px;align-items:flex-start}
.kb-check{flex:none;width:22px;height:22px;border-radius:6px;border:2px solid var(--kb-line);display:grid;place-items:center;color:transparent;transition:all .3s;margin-top:1px}
.kb-task-done .kb-check{background:var(--kb-green);border-color:var(--kb-green);color:#fff}
.kb-ttext{display:flex;flex-direction:column;min-width:0}
.kb-ttext b{font-size:15px;font-weight:600;color:var(--kb-ink);line-height:1.3}
.kb-ttext small{font-size:13px;color:var(--kb-sub)}
.kb-meter{height:6px;background:var(--kb-soft);border-radius:3px;margin-top:16px;overflow:hidden}
.kb-meter div{height:100%;background:var(--kb-green);transition:width .4s}
@media (max-width:860px){
 .kb-root{gap:48px}
 .kb-block{grid-template-columns:minmax(0,1fr);gap:22px}
 .kb-block:nth-child(even) .kb-copy{order:0}
 .kb-copy h3{font-size:26px}
 .kb-voices{grid-template-columns:minmax(0,1fr)}
 .kb-voice{min-height:0}
 .kb-card{padding:16px}
 .kb-big{font-size:38px}
}
@media (prefers-reduced-motion:reduce){.kb-row,.kb-chip,.kb-mark,.kb-check,.kb-meter div{transition:none}}
`;
