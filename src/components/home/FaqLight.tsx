"use client";

import { useState } from "react";
import { DEFINING_SENTENCE } from "@/lib/brand";

// Sixteen questions: five always visible, eleven behind a small "More questions" toggle (K-FAQ.md, 2026-12-22; six added 2026-12-27). All are in the
// HTML so crawlers read them, and the same text goes into FAQPage JSON-LD below. No prices here: they live on /pricing/ only.
const FAQS: { q: string; a: string; more?: boolean }[] = [
  // First question: the defining sentence (lib/brand.ts), alone in its element, word for word.
  { q: "What is BleedAI?", a: DEFINING_SENTENCE },
  { q: "What counts as one service?", a: "One full marketing service with a fixed amount of work every month. Say 8 LinkedIn posts, 2 articles or a 1,500 email campaign." },
  { q: "Can I really swap a service?", a: "Yep. Any service, any month, starting the next month. Your monthly report shows what each one did. Same price." },
  { q: "Is there a contract?", a: "Nope. Month to month, cancel whenever." },
  { q: "What is the free first build?", a: "One finished piece made for your company, on us. An article, a LinkedIn post, an AI search check or a first buyer list. No card. Then you decide." },
  { q: "Who is this for?", a: "B2B companies that already sell, from 2 to 60 people, with no time to run every channel well.", more: true },
  { q: "What does it cost?", a: "Every service has one monthly price, and the more services you pick, the more of them are covered. You pick from 4 services up, month to month. All current prices and plans are on the pricing page.", more: true },
  { q: "Who does the work?", a: "AI agents do most of the production. You approve every piece of content before it goes live.", more: true },
  { q: "Some services say \u201cSoon\u201d. What does that mean?", a: "We are still finishing them, so you cannot run them yet. Tell us which one you want and we will let you know when it opens.", more: true },
  { q: "Do you still do cold email?", a: "Yep, it is where we started. It is one package now, next to LinkedIn, articles and AI search.", more: true },
  { q: "How is BleedAI different from a normal agency?", a: "Most agencies sell you one half of the job, either content that gets you found or outreach that gets you booked. We run both as one team in one monthly plan. If a channel stalls, we swap that service for another one next month at the same price, so you never start a search for a new agency. Your monthly report shows what each service did.", more: true },
  { q: "How does the first month work?", a: "You tell us your site and what you want built first. We make that free build and send it to you to judge. If you like it, you pick a plan, starting from 4 services, and we run it from there. Each month you get a report on what every service did, and you can swap any of them for another.", more: true },
  { q: "What is AI search?", a: "It is when a buyer asks ChatGPT, Claude, Perplexity or Google AI who to hire and gets a short list in the answer. Our AI search services work to get your name in that answer, using articles, citations and LinkedIn. We check the answers every month on those four tools and show you the result in your report.", more: true },
  { q: "Who handles the replies to outreach?", a: "We do. Every reply to your email and LinkedIn outreach is handled for you. People who like or comment on your posts are followed up each week on LinkedIn and email. When a buyer wants to talk, we help book the call, and you step in for the conversation. You stay free to run the business.", more: true },
  { q: "Are there costs besides the monthly services?", a: "A few services need software, and we pass that cost through at cost, with nothing added on top. We show you the amount before you start, so there are no surprises. If you pay by bank transfer instead of card, a processing fee applies. The pricing page has the current numbers, and the free first build costs you nothing.", more: true },
  { q: "What if I am not sure which services to pick?", a: "Start with the problem that costs you most: buyers who do not find you in ChatGPT, nobody knowing your name on LinkedIn, a pipeline that depends on referrals, or a website that brings in no leads. Each one is a set of services. Or begin with the free first build and tell us where you want to start.", more: true },
];
// FAQPage JSON-LD built from the same FAQS array, so the schema always equals the visible text.
const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function FaqLight() {
  const [open, setOpen] = useState(false);
  return (
    <section id="faq" className="faq-sec border-t border-[#ECECEF] bg-white pb-[72px] pt-[72px] lg:pb-[120px] lg:pt-[96px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <div className="sec"><div className="sec-inner"><div className="mx-auto max-w-[760px]">
        <h2 className="rv text-center text-[30px] font-semibold leading-[36px] tracking-[-0.02em] text-[#0E0E10] lg:text-[40px] lg:leading-[48px]">Common questions.</h2>
        <div className="faq-l rv mt-8 border-t border-[#ECECEF]">
          {FAQS.filter((f) => !f.more).map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
          <div id="faq-more" className={`faq-more ${open ? "is-open" : ""}`} aria-hidden={!open}>
            <div className="faq-more-in">
              {FAQS.filter((f) => f.more).map((f) => (
                <details key={f.q}>
                  <summary tabIndex={open ? 0 : -1}>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
        <button type="button" className="faq-toggle" aria-expanded={open} aria-controls="faq-more" onClick={() => setOpen((o) => !o)}>
          {open ? "Fewer questions" : "More questions"}
          <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="#C4161C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 7.5 10 13.5 16 7.5" />
          </svg>
        </button>
      </div>
      </div></div>
    </section>
  );
}
