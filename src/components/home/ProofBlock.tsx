"use client";

import { useEffect, useRef, useState } from "react";
import Testimonials from "@/components/Testimonials";
import ResultsMarqueeTest from "@/components/ResultsMarqueeTest";
import RepliesMarquee from "@/components/RepliesMarquee";

/**
 * One proof block under one heading (redesign preview 2026-12-22, round 2). Every proof item from the old page stays
 * inside its own component (Taha's veto, DECISIONS #75): 3 video testimonials + the client wall, the campaign
 * snapshots, and the reply wall. Round 2 (Sophiya's video feedback): one heading + one playful line instead of three
 * headings, no "Straight from prospects" / "Campaign Snapshots" eyebrows, and a huge pull quote from a real client on the
 * page (Martijn Versteeg, Group Effort) where the lone Upwork review card used to sit. The Upwork review is no longer
 * rendered on the homepage (her call); it stays in the components for the other pages.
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
      <div className="rv mx-auto max-w-[680px] px-5 pb-2 pt-[72px] text-center lg:pt-[120px]">
        <h2 className="text-[34px] font-semibold leading-[40px] tracking-[-0.02em] text-[#0E0E10] lg:text-[48px] lg:leading-[56px]">What happens when we run it.</h2>
        <p className="mt-3 text-[18px] text-[#5B5B66]">Real clients. Real campaigns. On camera.</p>
      </div>
      <div data-penn="testimonials"><Testimonials compact /></div>
      <figure className="rv pull-quote mx-auto max-w-5xl px-5 py-[72px] text-center lg:py-[120px]">
        <blockquote className="text-[34px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#0E0E10] sm:text-[48px] lg:text-[72px]">
          &ldquo;Over <span className="pq-mark">100 opportunities</span> in December alone.&rdquo;
        </blockquote>
        <figcaption className="mt-6 text-[16px] text-[#5B5B66]">Martijn Versteeg, Group Effort</figcaption>
      </figure>
      <div data-penn="results"><ResultsMarqueeTest compact /></div>
      <div data-penn="replies"><RepliesMarquee compact /></div>
    </div>
  );
}
