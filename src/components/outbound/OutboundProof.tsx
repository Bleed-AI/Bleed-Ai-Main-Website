"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import { SectionHead } from "./OutcomeKit";

// Numbers and screenshots exactly as published in today's Campaign Snapshots on bleedai.com
// (PROOF-AND-CREDIBILITY.md section 1a). Never edit a number without a source.
const CAMPAIGNS = [
  {
    title: "SaaS signup trial offer",
    opps: "529",
    stats: [
      { v: "11,436", l: "Sequences started" },
      { v: "8.32%", l: "Reply rate" },
      { v: "55.57%", l: "Positive replies" },
    ],
    image: "/images/saas-signup-trial-offer.png",
  },
  {
    title: "Coaching offer",
    opps: "241",
    stats: [
      { v: "14,687", l: "Sequences started" },
      { v: "5.11%", l: "Reply rate" },
      { v: "32.13%", l: "Positive replies" },
    ],
    image: "/images/coaching-offer.png",
  },
  {
    title: "Paid events tickets offer",
    opps: "102",
    stats: [
      { v: "17,181", l: "Sequences started" },
      { v: "2%", l: "Reply rate" },
      { v: "65.8%", l: "Positive replies" },
    ],
    image: "/images/onezerotwo-oppurtunity-snaps.png",
  },
  {
    title: "SaaS and tech, video production",
    opps: "45",
    stats: [
      { v: "423", l: "Sequences started" },
      { v: "10.17%", l: "Reply rate" },
      { v: "46%", l: "Positive replies" },
    ],
    image: "/images/video-production-camp.png",
  },
];

export default function OutboundProof() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section className="ps-sec">
      <div className="ps-wrap">
        <SectionHead
          title={
            <>
              Real campaigns. <span className="hd-em">Real numbers.</span>
            </>
          }
          sub="Screenshots from campaigns we ran, straight from the sending dashboard. Tap one to see it full size."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CAMPAIGNS.map((c, i) => (
            <Reveal
              key={c.title}
              delay={i * 70}
              className={`ps-card ps-taped ${i % 2 ? "ps-tilt-b" : "ps-tilt-a"} flex flex-col`}
            >
              <div className="p-5">
                <div className="text-[14px] font-semibold text-[color:var(--sub)]">{c.title}</div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-[44px] font-semibold leading-none tracking-[-0.03em] text-[color:var(--ink)]">{c.opps}</span>
                  <span className="text-[14px] text-[color:var(--sub)]">opportunities</span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[color:var(--border)] pt-3">
                  {c.stats.map((s) => (
                    <div key={s.l}>
                      <div className="text-[14.5px] font-semibold text-[color:var(--ink)] tabular-nums">{s.v}</div>
                      <div className="text-[11.5px] leading-tight text-[color:var(--sub)]">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(c.image)}
                className="ps-shot group mt-auto"
                aria-label={`Open the ${c.title} screenshot`}
              >
                <span className="block overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.image} alt={`${c.title} campaign dashboard`} loading="lazy" width={600} height={120} />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[color-mix(in_srgb,var(--ink)_90%,transparent)] p-4" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <button type="button" className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--bg)_15%,transparent)] text-[color:var(--bg)]" aria-label="Close">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={open} alt="Campaign dashboard" className="max-h-[85vh] max-w-full rounded-xl bg-[color:var(--bg)] object-contain" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
}
