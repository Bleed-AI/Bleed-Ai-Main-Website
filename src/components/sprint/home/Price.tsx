"use client";

import { useState } from "react";
import { TextLink } from "@/components/paper/Pieces";

/** What the starting plan holds, per thing you want first. Source: sprint-2027-01/PRICING-MODEL.md, "Ready plans", Launch. Change both together. */
const PLANS = [
  { id: "out", want: "Booked meetings", head: "One month of booking meetings", items: ["Up to 15,000 emails a month", "Up to 600 LinkedIn invitations a month", "A landing page"], foot: "Sending domains are the one extra, about $13 each, once, and they stay yours." },
  { id: "aut", want: "A known name", head: "One month of getting known", items: ["4 animated films a month", "Up to 600 LinkedIn invitations a month", "Up to 2 posts a month that give away a guide", "Your LinkedIn profile rewritten, then a marketplace or directory page a month", "Up to 20 websites a month asked to recommend you"] },
  { id: "ai", want: "Named by AI", head: "One month of getting named by AI", items: ["Up to 40 websites a month that AI quotes, asked to recommend you", "2 marketplace or directory pages rewritten a month", "A landing page"] },
  { id: "in", want: "Leads from your site", head: "One month of leads from your site", items: ["A landing page", "A calculator, quiz or guide", "Up to 2 posts a month that give away a guide", "Up to 600 LinkedIn invitations a month"] },
];
const ALWAYS = ["Unlimited posts, up to 5 a week", "Unlimited articles, a new one every week", "Penn, our AI, on every email reply", "ChatGPT, Claude, Perplexity and Google, asked 20 questions", "A strategy call and a one page report", "All outside tools, paid by us"];

export default function Price() {
  const [i, setI] = useState(1);
  const p = PLANS[i];
  return (
    <section id="price" className="pp-sec sh-price">
      <div className="pp-in sh-price-in">
        <div>
          <h2 className="pp-h2 sh-big2">What do you want first?</h2>
          <div className="sh-wants" role="group" aria-label="What do you want first?">
            {PLANS.map((x, k) => <button key={x.id} type="button" aria-pressed={k === i} onClick={() => setI(k)}>{x.want}</button>)}
          </div>
          <p className="pp-sub">Plans start at $2,500 a month. Month to month. Move the work to something else any time, same price.</p>
          <p className="sh-price-l"><TextLink href="/pricing/">Build your own month</TextLink></p>
        </div>
        <div className="sh-receipt-w" aria-live="polite">
          <div className="sh-slot" aria-hidden="true" />
          <div key={p.id} className="sh-receipt">
            <p className="sh-rh">{p.head}</p>
            <ul>{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="sh-rh2">In every plan</p>
            <ul className="is-in">{ALWAYS.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="sh-total"><span>A month</span><b>$2,500</b></p>
            {p.foot && <small>{p.foot}</small>}
          </div>
        </div>
      </div>
    </section>
  );
}
