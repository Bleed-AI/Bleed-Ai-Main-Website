import { Faq, type QA } from "@/components/paper/Pieces";
import { DEFINING_SENTENCE } from "@/lib/brand";

const FIRST: QA[] = [
  { q: "Who is this for?", text: "Founder-led companies of about 10 to 50 people with nobody in marketing. If you have one person doing all of it, we do the production they never have time for." },
  { q: "Is this just AI writing?", text: "AI does the drafting and the counting. What it works from is yours: your stories, your numbers, your opinions. Every claim needs a source or it comes out, and you approve every piece of content." },
  { q: "What does it cost, and is there a contract?", text: "Plans start at $2,500 a month. Month to month, cancel any time. Every outside tool is paid by us. Sending domains are the one extra, about $13 each, once, and they stay yours." },
  { q: "How much of my time does it take?", text: "About two hours a month: a strategy call, your yes on the work, and a short talk about your stories for the posts." },
];
const MORE: QA[] = [
  { q: "When will I see something?", text: "Your free build comes first. After that, posts and articles are the first things to go out. New sending inboxes warm up for about two weeks before the first campaign. Being named by AI takes longer, and nobody can promise it." },
  { q: "Does unlimited really mean unlimited?", text: "There is no monthly limit on posts and articles, at a steady pace: up to 5 posts a week and a new article every week. Both are in every plan. In health, legal and finance the pace is lower, because your own expert approves each piece." },
  { q: "Who answers the replies?", text: "Penn, our AI, answers the email replies and follows up. When he isn't sure he asks a person instead of guessing. On LinkedIn you answer, and we tell you who wrote." },
  { q: "What if something stops working?", text: "We move that work to something else, any month, at the same price. You don't look for a new agency because one channel went quiet." },
  { q: "What is BleedAI?", text: DEFINING_SENTENCE },
];
// One FAQPage block for all of them, built from the same words the visitor reads.
const SCHEMA = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [...FIRST, ...MORE].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.text } })) };

export default function Questions() {
  return (
    <section id="faq" className="pp-sec sh-faq">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <div className="pp-in is-text">
        <h2 className="pp-h2 sh-big2">What people ask before they say yes</h2>
        <div className="sh-faq-l"><Faq items={FIRST} /></div>
        <details className="sh-more"><summary>Five more</summary><Faq items={MORE} /></details>
      </div>
    </section>
  );
}
