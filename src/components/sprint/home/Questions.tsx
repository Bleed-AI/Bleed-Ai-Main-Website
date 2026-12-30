import { Faq, type QA } from "@/components/paper/Pieces";
import { DEFINING_SENTENCE } from "@/lib/brand";

const ITEMS: QA[] = [
  { q: "I tried an agency. Why would this be different?", text: "Most agencies sell you one channel, then need that channel to be the answer. We run four, and move the work to whatever is bringing people in, at the same price. You see a finished piece of our work before you pay anything, there is no contract, and one page a month says what ran and what came back, good or bad." },
  { q: "We already have a marketing person. Does this replace them?", text: "No. They choose what matters and approve the work. We do the production they never have time for." },
  { q: "Is this just AI writing?", text: "AI agents do most of the production. What they work from is yours: your stories, your numbers, your opinions. Every claim needs a source or it comes out, and you approve every piece of content before it goes live." },
  { q: "What is the free first build?", text: "One finished piece made for your company: an article, a LinkedIn post, an AI search check or a first buyer list. No card and no call needed. It is yours to use, whatever you decide." },
  { q: "How much of my time does it take?", text: "About two hours a month: a call, your yes on the work, and a short talk about your stories if you have posts. Penn hands you the people who want to talk to you." },
  { q: "What does it cost, and is there a contract?", text: "Plans start at $2,500 a month. It is month to month and you can cancel any time. The outside tools are paid by us. The one extra is sending domains when email is in a starting plan: a one-time cost of about $13 each, and they are yours to keep." },
  { q: "Does unlimited really mean unlimited?", text: "There is no monthly limit on posts and articles, at a steady pace: up to 5 posts and 1 new article a week. In health, legal and finance the pace is lower, because your own expert approves each piece." },
  { q: "When will I see something?", text: "Your free build comes first. After that, posts and articles are the first things to go out. New sending inboxes warm up for two to four weeks before the first campaign. AI assistants take longer, and nobody can promise what they will say." },
  { q: "Who is this for?", text: "Founder-led B2B companies, roughly 10 to 50 people, that already sell something good and have nobody in marketing, or one person doing all of it." },
  { q: "What is BleedAI?", text: DEFINING_SENTENCE },
];

export default function Questions() {
  return (
    <section id="faq" className="pp-sec sh-faq">
      <div className="pp-in is-text">
        <h2 className="pp-h2 sh-big2">What people ask before they say yes</h2>
        <div className="mt-8"><Faq items={ITEMS} schema /></div>
      </div>
    </section>
  );
}
