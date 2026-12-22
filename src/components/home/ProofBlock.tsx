"use client";

import { useEffect, useRef, useState } from "react";
import Testimonials from "@/components/Testimonials";
import ResultsMarqueeTest from "@/components/ResultsMarqueeTest";
import RepliesMarquee from "@/components/RepliesMarquee";

/**
 * One proof block under one heading (redesign preview 2026-12-22). Every proof item from the old page stays, untouched
 * inside its own component (Taha's veto, DECISIONS #75): 3 video testimonials + the client wall, the campaign
 * snapshots + the Upwork review, and the reply wall. Order: people first, then results, then replies.
 * The marquees only run while this block is on screen (class is-live), so the page never runs them all at once.
 */
export default function ProofBlock() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((e) => setLive(e.some((x) => x.isIntersecting)), { rootMargin: "100px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`proof-light bg-white ${live ? "is-live" : ""}`}>
      <div className="mx-auto max-w-[680px] px-5 pb-2 pt-[72px] text-center lg:pt-[120px]">
        <h2 className="text-[30px] font-semibold leading-[36px] tracking-[-0.02em] text-[#0E0E10] lg:text-[40px] lg:leading-[48px]">What happens when we run it.</h2>
      </div>
      <div data-penn="testimonials"><Testimonials /></div>
      <div data-penn="results"><ResultsMarqueeTest /></div>
      <div data-penn="replies"><RepliesMarquee /></div>
    </div>
  );
}
