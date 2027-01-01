"use client";
import { Scene } from "../kit/kit";
import { BRINGS } from "../how/plans";
import "./A.css";

/** Questions, version A: Sophiya's idea with today's plans. The two questions three test buyers still had at the end come first.
 *  Facts: plan-builder/model.json (plans, average), sprint-2027-01/PRICING-MODEL.md, src/components/sprint/home/Questions.tsx. */
const QA: [string, string][] = [
  ["What do I get back for $2,500 a month?", `With the plan that books meetings we write to about 7,500 people a month. On our average, ${BRINGS.hope[0]} to ${BRINGS.hope[1]} of them write back interested. Email starts in week three, because new inboxes warm up first. It is an average, not a promise.`],
  ["When do I get my free piece?", "You hear from us within one working day, with the day you'll have it. No card, no call, and it is yours either way."],
  ["Is this just AI writing?", "AI does most of the drafting. The stories, numbers and opinions are yours, every claim needs a source, and nothing goes on your site or your LinkedIn before you say yes."],
  ["How much of my time does it take?", "About two hours a month: a short interview, your yes on the work, and one strategy call."],
  ["Who answers the people who write back?", "Penn, our AI, answers the email replies and follows up. You can approve each answer first, or let him run. When he isn’t sure, he asks a person."],
  ["Is there a contract?", "No. Month to month, stop any time. You can also move the work to something else, any month."],
  ["What costs extra?", "Only the sending domains, about $13 each, once. We pay for every other tool. From Growth the domains are included too."],
];
const SCHEMA = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: QA.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };

export default function FaqA() {
  return (
    <Scene className="faqA" label="Questions">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <div className="k-in faqA-g">
        <h2 className="k-h2">Before you say yes</h2>
        <div className="faqA-l">{QA.map(([q, a], i) => <details key={q} open={i === 0} name="faqA"><summary><span className="k-h3">{q}</span><i aria-hidden="true" /></summary><p className="k-p">{a}</p></details>)}</div>
      </div>
    </Scene>
  );
}
