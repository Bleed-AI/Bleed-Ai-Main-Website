"use client";

import { useState, type ReactNode } from "react";
import { AiChatExample, InboxExample, LinkedInExample } from "@/components/home/Demos";
import { outcomeById } from "@/lib/slots";
import ScoreboardExample from "./ScoreboardExample";

/**
 * One goal, worked from every side (redesign 2026-12-11). Taha's direction of 11 Dec (campaign-master
 * clients/bleedai/strategy/direction-2026-12/DECISIONS.md): lead with being seen and named (#5), reaching the right
 * buyers on LinkedIn and email is part of the SAME story, not a separate pitch (#5), and the unit sold is one goal
 * powered by several services (#10). So: one heading about the goal, four tabs that each show one side of it, ONE big
 * example at a time. Examples use the invented client Northwind Audit, labelled at the top of the panel; nothing new is
 * claimed. Opens on the monthly scoreboard so the hero's ChatGPT answer is not repeated first (judge round 2).
 * Replaces Outcomes (four text cards) and Demos (four large examples with paragraphs). The Inbound Engine calculator
 * left the homepage story; its package page is unchanged.
 */
const TABS: { id: string; title: string; line: string; tint: string; node: ReactNode; href: string; link: string }[] = [
  { id: "check", title: "Your monthly scoreboard", line: "We check where AI names you, and where not yet.", tint: "rgba(255,255,255,0.07)", node: <ScoreboardExample />, href: outcomeById("shortlisted").href, link: "See Shortlisted" },
  { id: "named", title: "Named in AI answers", line: "Articles that get you named when buyers ask ChatGPT who to hire.", tint: "rgba(16,163,127,0.16)", node: <AiChatExample />, href: outcomeById("shortlisted").href, link: "See Shortlisted" },
  { id: "seen", title: "Seen on LinkedIn", line: "We post for you every week, written for your buyers.", tint: "rgba(10,102,194,0.2)", node: <LinkedInExample />, href: outcomeById("linkedin-authority").href, link: "See LinkedIn Authority" },
  { id: "reach", title: "In front of the right buyers", line: "LinkedIn and email to the buyers you pick. Replies handled.", tint: "rgba(177,19,15,0.2)", node: <InboxExample />, href: outcomeById("outbound").href, link: "See Outbound" },
];

export default function WorkTabs() {
  const [active, setActive] = useState(0);
  const tab = TABS[active];

  return (
    <section id="one-goal" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display max-w-3xl text-[32px] font-semibold leading-[1.05] text-white sm:text-[44px]">
          One goal: <em className="hd-em whitespace-nowrap">buyers pick you</em>
        </h2>
        <p className="mt-4 max-w-xl text-[17px] leading-snug text-[#a3a6b8]">Every service in your plan works on it.</p>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div role="tablist" aria-label="How we work on the goal"
            className="grid grid-cols-2 gap-2 lg:flex lg:flex-col lg:gap-1">
            {TABS.map((t, i) => {
              const on = i === active;
              return (
                <button
                  key={t.id}
                  role="tab"
                  type="button"
                  id={`tab-${t.id}`}
                  aria-selected={on}
                  aria-controls="work-panel"
                  onClick={() => setActive(i)}
                  className={`shrink-0 rounded-xl px-4 py-3 text-left transition-colors duration-200 min-h-[48px] lg:px-5 lg:py-4 ${
                    on ? "bg-white/[0.07]" : "hover:bg-white/[0.035]"
                  }`}
                >
                  <span className={`block text-[15px] font-semibold lg:text-[18px] ${on ? "text-white" : "text-[#a3a6b8]"}`}>{t.title}</span>
                  <span className={`mt-1 hidden text-[14.5px] leading-snug lg:block ${on ? "text-[#d4d6e0]" : "text-[#9a9fb8]"}`}>{t.line}</span>
                </button>
              );
            })}
            <p className="mt-4 hidden px-5 text-[14px] text-[#7f849c] lg:block">Examples, made for an invented client.</p>
          </div>

          <div
            id="work-panel"
            data-example=""
            role="tabpanel"
            aria-labelledby={`tab-${tab.id}`}
            className="relative flex min-h-[440px] min-w-0 items-center justify-center overflow-hidden rounded-[20px] border border-white/[0.08] px-4 pb-16 pt-14 sm:min-h-[520px] sm:px-10"
            style={{ background: `radial-gradient(ellipse at 50% 0%, ${tab.tint}, transparent 70%), #0d0d16` }}
          >
            <p className="absolute left-4 top-4 text-[14px] text-[#b4b7c6] sm:left-6">Example client (invented): Northwind Audit</p>
            <div key={tab.id} className="wt-in flex w-full justify-center">
              {tab.node}
            </div>
            <a
              href={tab.href}
              className="group absolute bottom-4 right-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-white/90 hover:text-white"
            >
              {tab.link}
              <svg className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
          <p className="text-[15px] leading-snug text-[#c9cbd8] lg:hidden">
            {tab.line}
          </p>
        </div>
      </div>

      {/* Animations the four examples use (copied from Demos.tsx, which is no longer on this page). */}
      <style jsx global>{`
        .wt-in {
          animation: wtIn 0.32s ease-out both;
        }
        .ai-in {
          animation: aiIn 0.45s ease both;
        }
        /* The thinking line pulses instead of a gradient-text sweep (gradient text is a slop tell, 2026-12-11). */
        .ai-shimmer {
          color: #9b9b9b;
          animation: aiPulse 1.4s ease-in-out infinite;
        }
        .ai-shimmer svg {
          stroke: #9b9b9b;
        }
        .inbox-flash {
          animation: aiIn 0.45s ease both, inboxFlash 2.4s ease 0.2s both;
        }
        @keyframes wtIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        @keyframes aiIn {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        @keyframes aiPulse {
          50% {
            opacity: 0.45;
          }
        }
        @keyframes inboxFlash {
          0% {
            background: rgba(26, 115, 232, 0.1);
            box-shadow: 0 0 0 8px rgba(26, 115, 232, 0.1);
          }
          100% {
            background: transparent;
            box-shadow: 0 0 0 8px transparent;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .wt-in,
          .ai-in,
          .ai-shimmer,
          .inbox-flash {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
