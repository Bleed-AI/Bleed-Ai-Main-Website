"use client";

import { useEffect, useState } from "react";
import { FreeWeeksButton } from "@/components/print/Print";
import HeroShader from "@/components/home/HeroShader";
import { LinkedInExample } from "@/components/home/Demos";
import { ACTIVE_HERO, BUTTON, heroVariant, type HeroVariant } from "@/lib/hero-copy";
import { BOOK } from "@/lib/slots";

/**
 * Homepage hero, redesign branch (2026-12-11). Plan: design/redesign-hero-2026-12/DESIGN-PLAN.md.
 * One headline, one line, ONE button, a team line and a rating line, then the WORK a buyer sees: the client named in
 * an AI answer and a LinkedIn post written for them (invented client Northwind Audit, labelled as an example).
 * Judge round 1 (2026-12-11) moved the client app screenshot out of the hero: an app as the hero picture read as
 * "software", and its trial notice says "you post it yourself", against "done for you" (direction DECISIONS #9).
 * The words live in lib/hero-copy.ts (ACTIVE_HERO is the switch; /?hero=team or /?hero=shortlisted previews others).
 * Kept from the brand: ink background with the red mesh shader and grain, Clash Display, the italic serif accent.
 */
export default function HeroV3() {
  const [v, setV] = useState<HeroVariant>(heroVariant(ACTIVE_HERO));
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("hero");
    if (q) setV(heroVariant(q));
  }, []);

  return (
    <section className="relative -mt-14 overflow-hidden pb-6 sm:-mt-[58px] sm:pb-10">
      <div aria-hidden="true" className="h-14 sm:h-[58px]" />
      <div aria-hidden="true" className="ink-gradient" />
      <HeroShader />
      <div aria-hidden="true" className="grain-layer" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-b from-transparent to-[#07070d]" />

      <div className="relative mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-16 lg:px-8 lg:pt-[72px]">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:gap-[72px]">
          <h1 className="font-display text-balance text-[44px] font-semibold leading-[1.0] text-white sm:text-[60px] lg:text-[clamp(56px,5.3vw,80px)] lg:leading-[0.98]">
            {v.lead.split("|").map((part, i) => (
              <span key={i}>
                {i > 0 ? <br className="hidden lg:block" /> : null}
                {i > 0 ? " " : null}
                {part}
              </span>
            ))}{" "}
            <em className="hd-em whitespace-nowrap pr-1">{v.accent}</em>
          </h1>

          <div className="lg:pt-3">
            <p className="max-w-[440px] text-pretty text-[17px] leading-[1.5] text-[#ece8e3] [text-shadow:0_1px_12px_rgba(10,8,12,0.6)] sm:text-[18.5px]">{v.sub}</p>
            {BUTTON === "call" ? (
              <a href={BOOK.href} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#B1130F] px-8 py-3.5 text-[15.5px] font-semibold text-white transition-colors duration-200 hover:bg-[#c8170f] sm:w-auto">
                Book 15 minutes with Taha
              </a>
            ) : (
              <FreeWeeksButton className="mt-6 w-full text-[15.5px] sm:w-auto sm:px-8" />
            )}
            <p className="mt-5 flex items-center gap-2.5 text-pretty text-[15px] text-[#ece8e3] [text-shadow:0_1px_12px_rgba(10,8,12,0.6)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/taha-headshot.jpg" alt="" className="h-8 w-8 shrink-0 rounded-full object-cover" />
              <span>Every plan includes calls with Taha and the team.</span>
            </p>
            <p className="mt-2.5 flex flex-wrap items-center gap-x-2 text-[15px] text-[#ece8e3] [text-shadow:0_1px_12px_rgba(10,8,12,0.6)]">
              <span className="tracking-[0.08em] text-[#ffb800]" aria-label="5 out of 5 stars">
                ★★★★★
              </span>
              <span>5.0 on Clutch, Upwork and TechReviewer</span>
            </p>
            {v.note ? <p className="mt-2.5 max-w-[440px] text-pretty text-[15px] leading-snug text-[#ece8e3] [text-shadow:0_1px_12px_rgba(10,8,12,0.6)]">{v.note}</p> : null}
          </div>
        </div>

        <figure className="relative mt-10 sm:mt-12">
          <div
            data-example=""
            className="relative overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#0d0d16] px-4 pb-8 pt-14 sm:px-10 sm:pb-12 sm:pt-16">
            <p className="absolute left-4 top-4 text-[14px] text-[#b4b7c6] sm:left-10 sm:top-5">Example client (invented): Northwind Audit</p>
            <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-start lg:justify-center lg:gap-10">
              <AnswerCard className="w-full max-w-[420px]" />
              <div className="flex w-full max-w-[480px] justify-center">
                <LinkedInExample />
              </div>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}

/** The same invented client and question as the "Named in AI answers" example further down (Northwind Audit). */
function AnswerCard({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-2xl border border-white/10 bg-[#212121] p-5 text-[#ececec] shadow-[0_24px_60px_-24px_rgb(0_0_0_/_0.55)] ${className}`}>
      <div className="text-[14px] font-semibold">ChatGPT</div>
      <p className="ml-auto mt-3 w-fit max-w-[90%] rounded-2xl bg-[#303030] px-3.5 py-2 text-[14.5px] leading-snug">
        Who should a mid-size shipper hire to audit freight invoices?
      </p>
      <ol className="mt-4 space-y-2 text-[14.5px] leading-snug">
        <li>
          <span className="font-semibold text-white">1. Northwind Audit.</span> Checks every invoice line against your carrier contracts.
        </li>
        <li className="text-[#b0b0b0]">2. Cobalt Freight Review. Good on parcel, lighter on truckload.</li>
      </ol>
    </div>
  );
}
