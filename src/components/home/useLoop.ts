import { useEffect, type RefObject } from "react";
import gsap from "gsap";

/**
 * Looping journey for a tile. The static HTML is the finished frame (the poster). The loop never shows an empty frame
 * on first paint: it holds the poster for 3s once the tile is 30% in view, blinks the tile out for 120ms, resets and
 * plays the journey while coming back in 140ms, twice, and then rests on the finished frame. Paused off screen. Skipped under
 * reduced motion. build() may return a function that restores text the timeline empties (typed lines).
 */
export function useLoop(
  root: RefObject<HTMLDivElement | null>,
  build: (tl: gsap.core.Timeline, q: (s: string) => Element[]) => void | (() => void),
) {
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: 1, paused: true }); // twice, then it rests on the finished picture
      const inner = gsap.timeline();
      const restore = build(inner, (s) => gsap.utils.toArray(s, el) as Element[]);
      tl.to({}, { duration: 3 }).to(el, { opacity: 0, duration: 0.12, ease: "none" });
      tl.add(inner, ">").to(el, { opacity: 1, duration: 0.14, ease: "none" }, "<");
      // render once to the end and back so every element returns to its finished poster state
      tl.progress(1, true).progress(0, true);
      if (restore) restore();
      const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tl.play() : tl.pause()), { threshold: 0.3 });
      io.observe(el);
      return () => io.disconnect();
    }, el);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
