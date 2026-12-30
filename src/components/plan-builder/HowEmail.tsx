"use client";

import { useEffect, useRef } from "react";
import { TOOLS } from "./Always";

/** How we really run outbound email, in four pictures. Every line has a source: see pages/pricing.md, "Proof used". */
const WARM = [6, 9, 13, 18, 24, 31, 39, 48, 58, 68, 78, 87, 94, 100];
export default function HowEmail({ onClose }: { onClose: () => void }) {
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => { const d = box.current; if (d && !d.open) d.showModal(); }, []);
  return (
    <dialog ref={box} className="he" aria-labelledby="he-h" onClose={onClose} onClick={(e) => { if (e.target === box.current) box.current?.close(); }}>
      <div className="he-in">
        <button type="button" className="pb-x" aria-label="Close" onClick={() => box.current?.close()}>&times;</button>
        <h2 id="he-h">How we run your email</h2>
        <ol>
          <li>
            <div className="he-p is-find" aria-hidden="true">{["Company data", "Job ads", "Directories", "Maps"].map((x, i) => <span key={x} style={{ "--i": i } as React.CSSProperties}>{x}</span>)}<svg viewBox="0 0 100 52" preserveAspectRatio="none"><path vectorEffect="non-scaling-stroke" d="M12 0 L40 52M38 0 L46 52M66 0 L54 52M91 0 L60 52" /></svg><b>One buyer at each company</b></div>
            <h3>We look in many places</h3>
            <p>No database has everybody. We search several, keep the companies that fit, then find the one person who would buy. If one source misses them, the next one tries.</p>
          </li>
          <li>
            <div className="he-p is-check" aria-hidden="true"><span className="is-ok">anna@</span><span className="is-ok">j.meyer@</span><span className="is-wait">info@</span><span className="is-ok">sara.k@</span></div>
            <h3>We test every address</h3>
            <p>An address is checked before we write to it. The doubtful ones wait, because emails that bounce are what ruin a sender.</p>
          </li>
          <li>
            <div className="he-p is-warm" aria-hidden="true">{WARM.map((h, i) => <i key={i} style={{ "--h": `${h}%`, "--i": i } as React.CSSProperties} />)}<em>two weeks</em></div>
            <h3>We protect your name</h3>
            <p>We never send from your main domain. You get separate ones, warmed up for two weeks. Then each inbox sends under 30 emails a day, and tired ones rest.</p>
          </li>
          <li>
            <div className="he-p is-short" aria-hidden="true"><span><i style={{ "--h": "90%" } as React.CSSProperties} /><b>90%</b>58 words</span><span><i style={{ "--h": "1%" } as React.CSSProperties} /><b>0%</b>173 words</span></div>
            <h3>We keep it short</h3>
            <p>In our own test the 58 word email reached the inbox at 90% of Microsoft addresses. The 173 word one reached none.</p>
          </li>
        </ol>
        <p className="he-n"><b>What it brings, on average.</b> Of about 120,000 people we emailed from April to December 2026, 1.9% wrote back and 0.5% were interested. Without our best campaign: 1.6% and 0.3%.</p>
        <div className="al-t"><p>The tools behind it</p><ul>{TOOLS.map(([f, n]) => <li key={f}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/images/plan/${f}.png`} alt={n} title={n} width={26} height={26} loading="lazy" /></li>)}</ul></div>
        <p className="he-l"><a className="pp-btn is-plain" href="https://infra.bleedai.com/" target="_blank" rel="noopener">Walk through the whole set-up</a><a className="pp-link" href="https://penn.bleedai.com/" target="_blank" rel="noopener">See how Penn answers replies</a></p>
      </div>
    </dialog>
  );
}
