/* eslint-disable react/no-unescaped-entities */
"use client";

// /shortlisted page body. Paper redesign 2026-12-24 (SUBPAGES-24DEC/PRINCIPLES.md): one line + one button on top, the moving
// AI answer right under it, four reasons, the work as tabs, plans, an honest timeline, casual FAQ, the locked ending.
// Prices, plans and service copy come from src/lib/slots.ts. Sample content uses invented companies, labelled Example.

import { useState } from "react";
import SlotChip from "@/components/slots/SlotChip";
import OutcomePackages from "@/components/slots/OutcomePackages";
import AiChatWindow from "@/components/shortlisted/AiChatWindow";
import ArticleSample from "@/components/shortlisted/ArticleSample";
import LinkedInFeedPost, { DocCarousel } from "@/components/shortlisted/LinkedInFeedPost";
import ReportDemo from "@/components/shortlisted/ReportDemo";
import { PaperFaq, WorkTabs, type PaperQA } from "@/components/shortlisted/PaperBits";
import { ExampleTag } from "@/components/shortlisted/ui";
import FinalAsk from "@/components/home/FinalAsk";
import HomeMotion from "@/components/home/HomeMotion";
import { packageById, PRICE_LINE, SWAP_LINE } from "@/lib/slots";
import { CallLink, FreeWeeksButton } from "@/components/print/Print";

const OUTCOME = "shortlisted";

const reasons = [
  {
    n: "1",
    title: "It repeats what it reads",
    body: "An assistant searches the web for the question, reads a handful of pages and sums them up. If those pages don't mention you, the answer won't either.",
    slot: "ai-search",
  },
  {
    n: "2",
    title: "It quotes pages with numbers and sources",
    body: "Research on AI answers found pages with statistics, quotes and named sources get used more, and stuffing keywords makes it worse.",
    slot: "articles",
  },
  {
    n: "3",
    title: "It trusts what other sites say about you",
    body: "Lists, roundups, comparisons and review pages carry a lot of weight. Being named on them is how you go from missing to on the shortlist.",
    slot: "citations",
  },
  {
    n: "4",
    title: "Buyers check the name it gives them",
    body: "When a buyer sees your name in an answer, they look you up. What they find decides whether they call.",
    slot: "linkedin-posts",
  },
];

const timeline = [
  {
    when: "Month 1",
    get: ["Your 20 buyer questions agreed with you, and a baseline report before anything goes live", "Your first articles and LinkedIn posts live", "Your site checked so Google, Bing and AI crawlers can read it"],
    not: "Any AI mention yet. It is too early, and anyone who promises one is guessing.",
  },
  {
    when: "Months 2 to 3",
    get: ["Articles indexed and showing up in Google for long, specific questions", "First mentions on your narrow questions become possible", "Outreach to the lists and roundups AI reads"],
    not: "Being named for broad \"best X\" questions. Those take longer.",
  },
  {
    when: "Month 6",
    get: ["A measured trend across all 20 questions and 4 assistants", "More sites mentioning you", "A clear read on which services earn their place, so you can swap the rest"],
    not: "Being \"the\" recommendation by a set date. Nobody controls that.",
  },
];

const faqs: PaperQA[] = [
  { q: "Will it sound like me?", a: "Yes. We learn your voice from your past posts, emails and a short call, and you approve every post before it goes out." },
  { q: "How much of my time does it take?", a: "About 10 minutes a week to approve posts. One short call to start." },
  { q: "Is AI writing it?", a: "Our systems do the research and first drafts, and a person edits and checks everything. Nothing goes live without your approval." },
  { q: "Will Google penalise this content?", a: "No. Google ranks helpful content no matter how it was made, and every article answers a real buyer question with real sources." },
  { q: "Do I need a new website?", a: "No. We publish the articles on your site (or set up a blog if you don't have one) and make small fixes so AI crawlers can read it. If you want the homepage rebuilt too, that is a service you can add." },
  { q: "How is this different from a $99 tracking tool?", a: "A tool tells you that you're missing. We do the work that gets you named, and the tracking is one service of five.", more: true },
  { q: "What is a service, and can I change mine?", a: `Each service is a full piece of work that arrives every month, like up to 5 LinkedIn posts a week or up to 1 new article a week. ${SWAP_LINE} If articles are working and posts are not, swap the posts for more articles next month.`, more: true },
  { q: "I already have an agency.", a: "Keep them if they get you named by ChatGPT. Get your first build free and compare.", more: true },
  { q: "What is the free first build?", a: "We run your AI search check on your buyers' questions and build the article that closes the worst gap, for you to judge. No card needed.", more: true },
  { q: "Can I cancel?", a: "Anytime. It's month to month, and you keep everything we made.", more: true },
];

const stats = [
  { big: "51%", body: "of B2B software buyers now start their research in an AI chatbot more often than Google.", src: "G2, March 2026, 1,076 buyers" },
  { big: "69%", body: "say a chatbot pointed them to a vendor they had not expected.", src: "G2, March 2026" },
  { big: "7% vs 53%", body: "notice a vendor because they know the name, versus one that matches their exact problem.", src: "Semrush, July 2026, 519 buyers" },
];

function Explainer({ state }: { state: "before" | "after" }) {
  return (
    <div className="relative">
      <div className={`pp-swap ${state === "before" ? "is-on" : ""}`} aria-hidden={state !== "before"}>
        <span className="pp-tag pp-tag-red">Not named</span>
        <h3 className="pp-h3">The assistant read three pages. None of them mentioned Northline.</h3>
        <p className="pp-lead">
          So Northline doesn't exist in this answer, even though they are good at exactly this. The buyer calls one of the three names and never hears of them.
        </p>
      </div>
      <div className={`pp-swap ${state === "after" ? "is-on" : ""}`} aria-hidden={state !== "after"}>
        <span className="pp-tag">Named</span>
        <h3 className="pp-h3">Two pages changed, so the answer changed.</h3>
        <p className="pp-lead">
          Northline published an article that answers this exact question with real numbers and sources. And a roundup the assistant already trusts now lists them. Same question, new answer.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <SlotChip id="articles" />
          <SlotChip id="citations" />
        </div>
      </div>
    </div>
  );
}

const POST_LINES = [
  "Last month a contractor told me he was \"profitable but broke.\"",
  "",
  "His P&L looked great. His bank account did not.",
  "The problem was retainage sitting unbilled for 90 days.",
  "We rebuilt his cash flow around draw dates, not invoice dates. Six weeks later he stopped using his credit line.",
  "",
  "Profit on paper means nothing if the cash shows up too late. Swipe for the 4 changes we made.",
];

const SLIDES = [
  { kicker: "Cash flow", title: "Profitable but broke? Check your retainage.", body: "4 changes that put a contractor's cash back in the bank.", foot: "Sarah Bennett · Northline Advisory" },
  { kicker: "Change 1", big: "01", title: "Bill on draw dates, not invoice dates", body: "Line your billing up with the lender's draw calendar so nothing waits a month." },
  { kicker: "Change 2", big: "02", title: "Agree a release schedule up front", body: "Put the release dates for retainage in the contract, not in a follow-up email." },
  { kicker: "Change 3", big: "03", title: "Track retainage per job, every week", body: "One line per open job: held, due and chased." },
];

function Sample({ label, tag, note, chip, children }: { label: string; tag: string; note: string; chip: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="pp-cap">{label}</span>
        <ExampleTag>{tag}</ExampleTag>
      </div>
      {children}
      <div className="pp-cap-row">
        <span>From your</span> <SlotChip id={chip} size="sm" /> <span>{note}</span>
      </div>
    </div>
  );
}

export default function Shortlisted() {
  const [demoState, setDemoState] = useState<"before" | "after">("before");
  const items = packageById("shortlisted")!.items;

  return (
    <div className="pp">
      {/* 1. HERO: one line, one button */}
      <section className="pp-hero snap">
        <div className="pp-in pp-center">
          <h1 className="pp-h1 rv">When your buyers ask ChatGPT who to hire, <span className="pp-red">be on the list.</span></h1>
          <p className="pp-lead pp-sub-lg rv">
            Shortlisted gets you recommended by ChatGPT, Claude, Perplexity and Google's AI, and puts you in front of the same buyers on LinkedIn. Done for you, in your voice, about 10 minutes a week of your time.
          </p>
          <div className="pp-chips rv">
            {items.map((it) => (
              <SlotChip key={it.slot} id={it.slot} qty={it.qty} size="sm" />
            ))}
          </div>
          <div className="pp-actions rv">
            <FreeWeeksButton outcome={OUTCOME} />
            <a href="#answer" className="hl-link">See it change an answer</a>
          </div>
          <CallLink outcome={OUTCOME} className="mx-auto mt-4 max-w-xl" />
        </div>
      </section>

      {/* 2. THE ANSWER (moving) */}
      <section id="answer" className="pp-sec snap">
        <div className="pp-in">
          <h2 className="pp-h2 rv text-center pp-w">Your buyers already asked. <span className="pp-red">Were you in the answer?</span></h2>
          <div className="pp-split rv">
            <div className="min-w-0"><AiChatWindow onStateChange={setDemoState} /></div>
            <div className="min-w-0"><Explainer state={demoState} /></div>
          </div>
          <div className="pp-grid3 rv">
            {stats.map((s) => (
              <div key={s.src} className="pp-card pp-stat">
                <div className="pp-big">{s.big}</div>
                <p>{s.body}</p>
                <p className="pp-src">{s.src}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HOW AI DECIDES */}
      <section className="pp-sec snap">
        <div className="pp-in">
          <h2 className="pp-h2 rv text-center">How AI decides who to recommend.</h2>
          <p className="pp-lead rv pp-w text-center">There is no secret switch. It searches, reads a handful of pages and repeats what they say. So we work on the pages it reads, one service for each reason.</p>
          <div className="pp-grid2 rv">
            {reasons.map((r) => (
              <div key={r.n} className="pp-card">
                <div className="pp-num">{r.n}</div>
                <h3 className="pp-h3">{r.title}</h3>
                <p className="pp-body">{r.body}</p>
                <div className="mt-4"><SlotChip id={r.slot} size="sm" /></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE WORK (tabs, one at a time) */}
      <section className="pp-sec snap">
        <div className="pp-in">
          <h2 className="pp-h2 rv text-center">Judge the work yourself.</h2>
          <p className="pp-lead rv pp-w text-center">Written in your voice, approved by you before anything goes live.</p>
          <div className="rv mt-8">
            <WorkTabs
              tabs={[
                {
                  id: "post",
                  label: "A LinkedIn post",
                  node: (
                    <Sample label="A LinkedIn post" tag="Example post" chip="linkedin-posts" note="service, 8 a month. Click through the carousel.">
                      <LinkedInFeedPost
                        name="Sarah Bennett"
                        headline="Founder at Northline Advisory | Construction cash flow"
                        initials="SB"
                        avatarColor="var(--sub)"
                        lines={POST_LINES}
                        visibleLines={3}
                        media={<DocCarousel title="Profitable but broke" slides={SLIDES} />}
                        reactions={214}
                        reactLead="Mark Reyes and"
                        comments={38}
                        reposts={9}
                      />
                    </Sample>
                  ),
                },
                {
                  id: "article",
                  label: "An article",
                  node: (
                    <Sample label="An article on your site" tag="Example article" chip="articles" note="service. Every article gets custom images, an interactive piece and a GIF. Try the calculator.">
                      <ArticleSample />
                    </Sample>
                  ),
                },
                {
                  id: "report",
                  label: "The monthly report",
                  node: (
                    <Sample label="The monthly report" tag="Example report" chip="ai-search" note="service. Every month you see who gets named.">
                      <ReportDemo />
                    </Sample>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* 5. PLANS (price lives here once) */}
      <section id="packages" className="pp-sec snap">
        <div className="pp-in">
          <h2 className="pp-h2 rv text-center">Pick a plan. Swap any service later.</h2>
          <p className="usp-big rv text-center pp-usp">Every 4th service free.</p>
          <p className="pp-lead rv pp-w text-center">{SWAP_LINE} Month to month. {PRICE_LINE}.</p>
          <div className="rv mt-10">
            <OutcomePackages outcome="shortlisted" />
          </div>
        </div>
      </section>

      {/* 6. HONEST TIMELINE */}
      <section className="pp-sec snap">
        <div className="pp-in">
          <h2 className="pp-h2 rv text-center">An honest timeline. No made up dates.</h2>
          <p className="pp-lead rv pp-w text-center">Getting named by AI is slow, steady work. Here is what you can expect, and what we will not promise.</p>
          <div className="pp-grid3 rv">
            {timeline.map((t) => (
              <div key={t.when} className="pp-card">
                <h3 className="pp-h3 pp-red">{t.when}</h3>
                <ul className="pp-list">
                  {t.get.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
                <div className="pp-wont">
                  <div className="pp-cap">We won't promise</div>
                  <p>{t.not}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PaperFaq items={faqs} />
      <div className="snap"><FinalAsk /></div>
      <HomeMotion />
    </div>
  );
}
