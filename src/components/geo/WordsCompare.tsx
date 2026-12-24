"use client";

import { useEffect, useRef, useState } from "react";
import GeoLogo from "./GeoLogo";
import type { LogoKey } from "./GeoLogo";

/** "The exact words AI uses to describe you": the same question put to four assistants, side by side, with the wording that repeats highlighted.
 *  Invented company and answers, tagged Example. The counts under the answers are computed from the text shown, not typed in. */
type Seg = string | { t: string; k: string };
const COLS: { k: LogoKey; name: string; text: Seg[] }[] = [
  { k: "openai", name: "ChatGPT", text: ["Northline Advisory is an ", { t: "accounting firm for contractors", k: "who" }, " in Texas. They focus on ", { t: "construction cash flow", k: "cash" }, " and ", { t: "retainage", k: "ret" }, ", and publish a guide many owners reference."] },
  { k: "claude", name: "Claude", text: ["Northline Advisory is a small Texas firm known for ", { t: "construction cash flow", k: "cash" }, " work. Owners mention its help with ", { t: "retainage", k: "ret" }, " and job costing, though it is less known for tax."] },
  { k: "perplexity", name: "Perplexity", text: ["Northline Advisory is a Texas ", { t: "accounting firm for contractors", k: "who" }, " that writes about ", { t: "retainage", k: "ret" }, " release dates [1] and draws on its own client data [2]."] },
  { k: "gemini", name: "Gemini", text: ["Northline Advisory offers bookkeeping and advice to builders in Texas. It is often named for help with ", { t: "retainage", k: "ret" }, "."] },
];
const THEMES: { k: string; label: string }[] = [
  { k: "ret", label: "retainage" },
  { k: "cash", label: "construction cash flow" },
  { k: "who", label: "accounting firm for contractors" },
];
const count = (k: string) => COLS.filter((c) => c.text.some((s) => typeof s !== "string" && s.k === k)).length;

export default function WordsCompare() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false), [pick, setPick] = useState<string | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`gw ${on ? "on" : ""}`}>
      <div className="gw-q"><span>Asked all four</span><b>&ldquo;What is Northline Advisory known for?&rdquo;</b></div>
      <div className="gw-grid">
        {COLS.map((c, ci) => (
          <article key={c.k} className="gw-col">
            <header><GeoLogo k={c.k} size={20} />{c.name}</header>
            <p>
              {c.text.map((s, n) => typeof s === "string" ? <span key={n}>{s}</span> : (
                <mark key={n} className={`${pick && pick !== s.k ? "dim" : ""}`} style={{ transitionDelay: `${300 + ci * 350 + n * 160}ms` }}>{s.t}</mark>
              ))}
            </p>
          </article>
        ))}
      </div>
      <div className="gw-legend" role="group" aria-label="Wording that repeats">
        <span>Words that repeat</span>
        {THEMES.map((t) => (
          <button key={t.k} type="button" aria-pressed={pick === t.k} onClick={() => setPick(pick === t.k ? null : t.k)}>
            &ldquo;{t.label}&rdquo; <b>{count(t.k)} of {COLS.length}</b>
          </button>
        ))}
      </div>
      <p className="gw-note">Different assistants describe the same company in different words. We read them every month and write the pages that fix what is missing or wrong.</p>
    </div>
  );
}
