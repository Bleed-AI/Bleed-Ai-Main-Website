/* eslint-disable react/no-unescaped-entities */
"use client";

// /inbound-engine page body. Paper redesign 2026-12-24 (SUBPAGES-24DEC/PRINCIPLES.md): one line + one button, the page that
// changes as you drag, the tool and the article as tabs, plans, short FAQ, the locked ending.
// Prices, plans and service copy come from src/lib/slots.ts. Every sample uses an invented company and is labelled Example.

import SlotChip from "@/components/slots/SlotChip";
import OutcomePackages from "@/components/slots/OutcomePackages";
import SiteTransform from "./SiteTransform";
import CalcApp from "./CalcApp";
import ArticleSample from "@/components/shortlisted/ArticleSample";
import { PaperFaq, WorkTabs, type PaperQA } from "@/components/shortlisted/PaperBits";
import { ExampleTag } from "@/components/shortlisted/ui";
import FinalAsk from "@/components/home/FinalAsk";
import HomeMotion from "@/components/home/HomeMotion";
import { freeSlots, itemsSlotCount, outcomeById, packageById, PRICE_LINE, slotById, SWAP_LINE, unitLabel } from "@/lib/slots";
import { CallLink, FreeWeeksButton } from "@/components/print/Print";

const OUTCOME = "inbound-engine";
const pkg = packageById("inbound")!;
const SLOT_COUNT = itemsSlotCount(pkg.items);
const RELATED = ["ai-search", "citations", "website-visitors"];

const faqs: PaperQA[] = [
  {
    q: "Do I need a whole new website?",
    a: `No. The ${slotById("page-revamp").name} service rebuilds your homepage or one landing page and fixes what Google and AI crawlers need. The rest of your site stays as it is. More pages is a Pro option.`,
  },
  {
    q: "What kind of tool would you build?",
    a: "Whatever your buyers would actually use: a calculator, a price estimator, a readiness check, a short report built from their own numbers. We pick it with you on the first call, build it, put it on your site and improve it every month.",
  },
  {
    q: "When do the leads start?",
    a: "The page and the tool go live in the first month, so visitors you already get can start leaving their email straight away. Articles take longer: expect them to show up in Google for specific questions after 2 to 3 months. We won't promise a number of leads, because nobody honest can.",
  },
  {
    q: "Who owns it?",
    a: "You do. The page, the articles, the tool and the posts are yours, and they stay on your site if you leave.",
  },
  {
    q: "What if one part isn't working?",
    a: `${SWAP_LINE} If the articles pull and the posts don't, swap the posts for more articles, or for AI search tracking, next month.`,
  },
  {
    q: "How much of my time does it take?",
    a: "A short call to start, then about 10 minutes a week to approve posts and drafts. Nothing goes live without your yes.",
    more: true,
  },
  {
    q: "What is the free first build?",
    a: "One finished piece of work for your company, usually a rewrite of your key page or a first version of the tool, so you can judge real work. No card needed.",
    more: true,
  },
  { q: "Can I cancel?", a: "Anytime. It's month to month, and you keep everything we made.", more: true },
];

export default function InboundEngine() {
  const outcome = outcomeById(OUTCOME);
  void outcome;

  return (
    <div className="pp">
      {/* 1. HERO: one line, one button */}
      <section className="pp-hero snap">
        <div className="pp-in pp-center">
          <h1 className="pp-h1 rv">Turn your website into <span className="pp-red">a lead source.</span></h1>
          <p className="pp-lead pp-sub-lg rv">
            Most B2B websites are a brochure. People visit, read a little and leave without a word. We rebuild the page that matters, publish articles that get found, put a tool on your site that collects emails, and post on LinkedIn to send buyers to it. Every month.
          </p>
          <div className="pp-chips rv">
            {pkg.items.map((it) => (
              <SlotChip key={it.slot} id={it.slot} qty={it.qty} size="sm" />
            ))}
          </div>
          <div className="pp-actions rv">
            <FreeWeeksButton outcome={OUTCOME} />
            <a href="#packages" className="hl-link">See the plan</a>
          </div>
          <CallLink outcome={OUTCOME} className="mx-auto mt-4 max-w-xl" />
        </div>
      </section>

      {/* 2. THE PAGE (drag to compare) */}
      <section className="pp-sec snap">
        <div className="pp-in">
          <h2 className="pp-h2 rv text-center pp-w">Same company. <span className="pp-red">A page that asks for the call.</span></h2>
          <p className="pp-lead rv pp-w text-center">Drag across it. {slotById("page-revamp").tooltip}</p>
          <div className="rv mt-8">
            <SiteTransform />
          </div>
        </div>
      </section>

      {/* 3. THE TOOL AND THE ARTICLES (tabs) */}
      <section className="pp-sec snap">
        <div className="pp-in">
          <h2 className="pp-h2 rv text-center pp-w">A tool your buyers use, <span className="pp-red">and leave their email for.</span></h2>
          <p className="pp-lead rv pp-w text-center">
            A contact form asks for something and gives nothing back. A good tool answers a question your buyer is already asking, with their own numbers, then offers the full answer by email. Try this one. It works.
          </p>
          <div className="rv mt-8">
            <WorkTabs
              tabs={[
                {
                  id: "tool",
                  label: "The tool",
                  node: (
                    <div className="mx-auto flex max-w-3xl flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="pp-cap">A tool on your site</span>
                        <ExampleTag>Example app, it works</ExampleTag>
                      </div>
                      <CalcApp />
                      <p className="pp-cap-row">
                        <SlotChip id="lead-magnet-app" size="sm" />
                        <span>On a real site, everyone who asks for the report lands in your inbox with the numbers they entered, so you know their size and their problem before the first call. This one is an example: nothing is sent or saved.</span>
                      </p>
                    </div>
                  ),
                },
                {
                  id: "article",
                  label: "The articles",
                  node: (
                    <div className="mx-auto flex max-w-3xl flex-col gap-3">
                      <p className="pp-body">{slotById("articles").monthly}. Each one answers a question your buyers type into Google and ChatGPT, then points them to your tool. Try the calculator inside.</p>
                      <div className="flex items-center justify-between gap-2">
                        <span className="pp-cap">An article on your site</span>
                        <ExampleTag>Example article</ExampleTag>
                      </div>
                      <ArticleSample />
                      <div className="pp-cap-row">
                        <span>From your</span> <SlotChip id="articles" size="sm" /> <span>service, with LinkedIn posts sending buyers to every one.</span>
                      </div>
                    </div>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* 4. PLANS (price lives here once) */}
      <section id="packages" className="pp-sec snap">
        <div className="pp-in">
          <h2 className="pp-h2 rv text-center pp-w">
            {unitLabel(SLOT_COUNT)}. <span className="pp-red">{freeSlots(SLOT_COUNT) > 0 ? "The 4th one is free." : "Swap any of them."}</span>
          </h2>
          <p className="usp-big rv text-center pp-usp">Every 4th service free.</p>
          <p className="pp-lead rv pp-w text-center">{SWAP_LINE} Month to month. {PRICE_LINE}.</p>
          <div className="pp-split-plan rv mt-10">
            <div className="min-w-0 lg:[&>div]:grid-cols-2 xl:[&>div]:grid-cols-2">
              <OutcomePackages outcome="inbound-engine" />
            </div>
            <div className="pp-card min-w-0">
              <h3 className="pp-h3">Services you could swap in</h3>
              <p className="pp-body">Add them, or swap one in when it makes more sense for you.</p>
              <ul className="pp-swaplist">
                {RELATED.map((id) => (
                  <li key={id}>
                    <SlotChip id={id} size="sm" />
                    <p>{slotById(id).title}.</p>
                  </li>
                ))}
              </ul>
              <a href="/pricing/#builder" className="hl-link">Build your own from services</a>
            </div>
          </div>
        </div>
      </section>

      <PaperFaq items={faqs} title="Questions owners ask." />
      <div className="snap"><FinalAsk /></div>
      <HomeMotion />
    </div>
  );
}
