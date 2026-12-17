"use client";

import { useState, type ReactNode } from "react";
import Reveal from "@/components/Reveal";
import { DEFINING_SENTENCE, FACT_SENTENCE } from "@/lib/brand";
import { FREE_EVERY, freeSlots, MIN_SLOTS, money, PRICE_LINE, priceFor, PROCESSING_FEE_PCT, SLOT_PRICE, slotById, TRIAL, unitLabel } from "@/lib/slots";

/** The first clause of a slot's monthly line, e.g. "8 high quality LinkedIn posts a month". */
const first = (id: string) => slotById(id).monthly.split(/[,:]/)[0].trim();

const faqs: { q: string; a: ReactNode }[] = [
  {
    // The defining sentence and its fact sentence (lib/brand.ts), each alone in its element. Keep this first.
    q: "What is BleedAI?",
    a: (
      <>
        <strong>{DEFINING_SENTENCE}</strong> <span>{FACT_SENTENCE}</span>
      </>
    ),
  },
  {
    q: "What counts as one service?",
    a: (
      <>
        <strong>One full marketing service with a fixed amount of work every month.</strong> For example: {first("linkedin-posts")}, {first("articles")}, or {first("email-campaign").toLowerCase()}. Hover any service on the site to see exactly what arrives each month.
      </>
    ),
  },
  {
    q: "Can I really swap a service?",
    a: (
      <>
        <strong>Yes, any service, any month.</strong> Each service is a full service on its own. Your monthly report shows what each one produced, and if one isn&apos;t pulling its weight, we swap it for another next month. Your price stays the same. That is the whole point: one team, no juggling agencies when a channel stalls.
      </>
    ),
  },
  {
    q: "What does it cost?",
    a: (
      <>
        <strong>
          {money(SLOT_PRICE)} a service a month, and every {FREE_EVERY}th service is free.
        </strong>{" "}
        The minimum is {unitLabel(MIN_SLOTS)}, one of them free ({money(priceFor(MIN_SLOTS))} a month). Most companies start with six ({money(priceFor(6))}) or eight, which cost {money(priceFor(8))} with {freeSlots(8)} free. A few services need software we pass through at cost, and we show it before you start. {PRICE_LINE}.
      </>
    ),
  },
  {
    q: "Is there a contract?",
    a: (
      <>
        <strong>No. It is month to month on a card subscription.</strong> Cancel whenever you like. If you need to pay another way, such as a bank invoice, that adds a {PROCESSING_FEE_PCT}% processing fee.
      </>
    ),
  },
  {
    q: "What is the free first build?",
    a: (
      <>
        <strong>
          One finished piece of work, made for your company, free.
        </strong>{" "}
        You tell us what you want built: an article, a LinkedIn post, an AI search check or a first buyer list. We make it and send it to you. No clock, no card. Then you decide.
      </>
    ),
  },
  {
    q: "Who is this for?",
    a: (
      <>
        <strong>B2B companies that already sell, from 2 to 60 people.</strong> You have paying customers and a product people buy, but no time or team to run every channel well. If you are still finding your first customer, we are probably not the right fit yet.
      </>
    ),
  },
  {
    q: "Some services say “Soon”. What does that mean?",
    a: (
      <>
        <strong>We are still finishing them, so you cannot run them yet.</strong> We never sell a Soon service as live. Tell us which one you want and we will let you know the moment it opens, so you can swap it in.
      </>
    ),
  },
  {
    q: "Do you still do cold email?",
    a: (
      <>
        <strong>Yes, it is where our track record comes from.</strong> Outbound is one package now, next to LinkedIn, articles and AI search.{" "}
        <a href="/outbound/" className="text-white underline decoration-[#B1130F]/70 underline-offset-2">
          See Outbound
        </a>
        .
      </>
    ),
  },
];

export default function HomeFaq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq">
      <div className="sec">
        <div className="sec-inner" style={{ textAlign: "center" }}>
          <Reveal className="sec-label">Common questions</Reveal>
          <Reveal as="h2" className="sec-h2" style={{ marginBottom: 8 }}>
            Straight answers.
            <br />
            <em>No small print.</em>
          </Reveal>
          <Reveal as="p" delay={80} style={{ color: "var(--sub)", fontSize: 15, marginBottom: 36, maxWidth: 460, marginLeft: "auto", marginRight: "auto" }}>
            How services, swaps, pricing and the free first build actually work.
          </Reveal>
          <Reveal className="faq-list" style={{ margin: "0 auto" }}>
            {faqs.map((f, i) => (
              <div className={`faq-item${open === i ? " open" : ""}`} key={f.q}>
                <button type="button" className="faq-q w-full" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                  {f.q}
                  <span className="faq-ico" aria-hidden="true">
                    +
                  </span>
                </button>
                <div className="faq-a">{f.a}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
