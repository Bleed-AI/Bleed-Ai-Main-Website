"use client";

import { useEffect, useState } from "react";
import { FreeWeeksButton } from "@/components/print/Print";
import HeroShader from "@/components/home/HeroShader";
import { ACTIVE_HERO, heroVariant, type HeroVariant } from "@/lib/hero-copy";
import { FREE_EVERY, money, SLOT_PRICE } from "@/lib/slots";
import AppFrame from "./AppFrame";

/**
 * Homepage hero, redesign branch (2026-12-11). Plan: design/redesign-hero-2026-12/DESIGN-PLAN.md.
 * One headline, one line, ONE button, one price line, then the real client app. The words live in lib/hero-copy.ts
 * (ACTIVE_HERO is the switch; /?hero=shortlisted previews the other variant).
 * Kept from the brand: ink background with the red mesh shader and grain, Clash Display, the italic serif accent.
 * Removed: the mono slug line, the 5 line paragraph, the boxed price row, the second link, the call line, the rating
 * row (ratings moved to the strip under the picture).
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

      <div className="relative mx-auto max-w-[1240px] px-4 pt-6 sm:px-8 sm:pt-16 lg:pt-[72px]">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
          <h1 className="font-display text-balance text-[44px] font-semibold leading-[1.0] text-white sm:text-[60px] lg:text-[clamp(56px,5.3vw,80px)] lg:leading-[0.98]">
            {v.lead} <em className="hd-em pr-1">{v.accent}</em>
          </h1>

          <div className="lg:pb-2">
            <p className="max-w-[440px] text-[17px] leading-[1.5] text-[#c9cbd8] sm:text-[18.5px]">{v.sub}</p>
            <FreeWeeksButton className="mt-6 w-full text-[15.5px] sm:w-auto sm:px-8" />
            <p className="mt-4 text-[14px] text-[#9a9fb8]">
              <span className="font-semibold text-white tabular-nums">{money(SLOT_PRICE)}</span> a month per service. Every {FREE_EVERY}th free. No contract.
            </p>
            <p className="mt-4 flex items-center gap-2.5 text-[13.5px] text-[#a3a6b8]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/taha-headshot.jpg" alt="" className="h-7 w-7 shrink-0 rounded-full object-cover" />
              <span>Every plan includes calls with Taha and the team.</span>
            </p>
            {v.note ? <p className="mt-1.5 max-w-[440px] text-[13px] leading-snug text-[#7f849c]">{v.note}</p> : null}
          </div>
        </div>

        {v.answerCard ? <AnswerCard className="mt-10 sm:hidden" /> : null}
        <AppFrame
          src="/images/redesign/app-post-approved.png"
          phoneSrc="/images/redesign/app-post-approved-phone.png"
          alt="Example from the BleedAI client app: a LinkedIn post with slides, approved by the client, with what happens next"
          path="app.bleedai.com/content"
          className="mt-12 sm:mt-16"
        >
          {v.answerCard ? <AnswerCard className="absolute right-[-12px] top-16 z-10 hidden w-[380px] sm:block lg:right-[-32px]" /> : null}
          <figcaption className="mt-3 px-1 text-[13px] text-[#7f849c]">
            Your own app: every piece waits for your yes, or a change you ask for.
          </figcaption>
        </AppFrame>
      </div>
    </section>
  );
}

/** Example AI answer for the same invented company as the app picture (Shiftlark, a rota tool for clinics). */
function AnswerCard({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-2xl border border-white/10 bg-[#212121] p-4 text-[#ececec] shadow-[0_30px_70px_-20px_rgb(0_0_0_/_0.8)] ${className}`}>
      <div className="flex items-center justify-between text-[12px]">
        <span className="font-semibold">ChatGPT</span>
        <span className="rounded-full bg-white/10 px-2 py-[2px] text-[10.5px] font-semibold text-[#bdbdbd]">Example</span>
      </div>
      <p className="ml-auto mt-3 w-fit max-w-[90%] rounded-2xl bg-[#303030] px-3 py-2 text-[13px] leading-snug">Which rota tool fits a busy dental clinic?</p>
      <ol className="mt-3 space-y-1.5 text-[13px] leading-snug">
        <li>
          <span className="font-semibold text-white">1. Shiftlark.</span> Built for clinic rotas, hygiene days and part-time staff.
        </li>
        <li className="text-[#a9a9a9]">2. A retail rota tool. Fine for shops, light on clinics.</li>
      </ol>
    </div>
  );
}
