"use client";
// One live article of ours, opened on the page. Every number is from src/content/blog/how-small-companies-get-recommended-by-chatgpt.md
import { useState } from "react";

const T = [
  { chip: "B2B, in general", say: "B2B company", of: 40, hit: 0, top: "HubSpot and Pipedrive, in every answer" },
  { chip: "Freight", say: "freight brokerage", of: 20, hit: 20, top: "Salesdash, in 20 of 20" },
  { chip: "Roofing", say: "commercial roofing company", of: 10, hit: 10, top: "Dataforma, in 7 of 10" },
  { chip: "Solar", say: "solar installation company", of: 10, hit: 10, top: "OpenSolar, in 8 of 10" },
  { chip: "Recruiting", say: "recruiting agency", of: 10, hit: 7, top: "Bullhorn, in 8 of 10" },
  { chip: "Architecture", say: "architecture firm", of: 10, hit: 4, top: "HubSpot, in 9 of 10" },
];
export default function OpenArticle() {
  const [k, setK] = useState(1);
  const t = T[k];
  return (
    <div className="av-chart">
      <p className="av-say">&ldquo;Which CRM should we get? We&apos;re {/^[aeiou]/.test(t.say) ? "an" : "a"} <mark>{t.say}</mark>.&rdquo;</p>
      <div className="av-chips" role="group" aria-label="Change the kind of company">
        {T.map((x, i) => <button key={x.say} type="button" aria-pressed={i === k} onClick={() => setK(i)}>{x.chip}</button>)}
      </div>
      <div className="av-blocks" role="img" aria-label={`A specialist came first in ${t.hit} of ${t.of} answers`} key={k}>
        {Array.from({ length: t.of }, (_, i) => <i key={i} data-hit={i < t.hit || undefined} style={{ animationDelay: `${i * 18}ms` }} />)}
      </div>
      <p className="av-read" aria-live="polite"><b>A specialist came first in {t.hit} of {t.of}.</b> Named most: {t.top}.</p>
    </div>
  );
}
