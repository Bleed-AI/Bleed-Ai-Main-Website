import { DEFINING_SENTENCE, FACT_SENTENCE } from "@/lib/brand";
import { Faq, type QA } from "@/components/paper/Pieces";

/** The questions people ask before they write to us. The same words feed the FAQ data for search engines. */
const ITEMS: QA[] = [
  { q: "What is BleedAI?", text: `${DEFINING_SENTENCE} ${FACT_SENTENCE}`, a: (<><p>{DEFINING_SENTENCE}</p><p>{FACT_SENTENCE}</p></>) },
  { q: "Who does the work?", open: true, text: "A small team, with AI agents doing a lot of the production. You approve every piece of content before it goes live." , a: <p>A small team, with AI agents doing a lot of the production. You approve every piece of content before it goes live. <a className="pp-link" href="/blog/ai-search-citation-study-2026/">Here is a finished article of ours</a>, so you can judge the result.</p> },
  { q: "Can you promise that ChatGPT will name us?", open: true, text: "No, and be careful with anyone who does. Nobody controls what an assistant says. What we can do is make sure the evidence is there: pages that answer the question, posts from your founder, real reviews and listings. We check the answers every month and show you what changed." },
  { q: "Is there a contract?", open: true, text: "Nope. Month to month, cancel whenever. Everything we made for you stays yours." },
  { q: "Will you email people in our name?", open: true, text: "Only the buyers you pick, and you see the emails before the first one goes out. They are sent from separate domains, never from your main one. We answer the replies and hand you the people who want to talk." },
  { q: "What do I get every month?", text: "Finished work, not advice. A normal month mixes things like in-depth articles for your site, researched LinkedIn posts in your founder's voice, a check of what ChatGPT, Claude, Perplexity and Google AI say about your category, getting you listed where those assistants look, and outreach to the buyers you pick with every reply handled. You see all of it before it goes out, and you get one report that says what brought buyers." },
  { q: "What is the free first build?", text: "One finished piece made for your company, on us. An article, a LinkedIn post, an AI search check or a first buyer list. No card. You use it either way, and then you decide." },
  { q: "How long until it works?", text: "On outbound, replies usually start two to three weeks after launch, because new inboxes need to warm up first. The work for Google and AI answers takes a few months of steady work, and nobody can promise what an assistant will say. Every month you see where you stand." },
  { q: "What does it cost?", text: "One price a month for the whole plan, agreed with you before anything starts. The pricing page says where plans start, what is in them and what is not.", a: <p>One price a month for the whole plan, agreed with you before anything starts. The <a className="pp-link" href="/pricing/">pricing page</a> says where plans start, what is in them and what is not.</p> },
  { q: "Can what you do for us change?", text: "Yep, that is the point. If articles are bringing the calls and something else isn't, the effort moves to the articles next month. Same price." },
  { q: "Who is this for?", text: "B2B companies that already sell, usually from 2 to 60 people, with no time to run every channel well." },
  { q: "Do you still do cold email?", text: "Yep, it is where our track record comes from. It is one part now, next to LinkedIn, articles and AI search." },
];

export default function FaqLight() {
  return (
    <section id="faq" className="pp-sec">
      <div className="pp-in is-text">
        <h2 className="pp-h2 rv text-center">Common questions.</h2>
        <div className="pp-sheet hm-faq rv mt-9"><Faq items={ITEMS} schema /></div>
      </div>
    </section>
  );
}
