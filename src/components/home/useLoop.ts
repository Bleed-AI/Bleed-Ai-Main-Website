import { useEffect, type RefObject } from "react";
import gsap from "gsap";

/**
 * Looping journey for a tile. The static HTML is the finished frame (the poster). The loop never shows an empty frame
 * on first paint: it holds the poster for 1.6s once the tile is 30% in view, fades the tile out for 250ms, resets and
 * plays the journey while fading back in over 300ms, then repeats (no hard cut). Paused off screen. Skipped under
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
      const tl = gsap.timeline({ repeat: -1, paused: true });
      const inner = gsap.timeline();
      const restore = build(inner, (s) => gsap.utils.toArray(s, el) as Element[]);
      tl.to({}, { duration: 1.6 }).to(el, { opacity: 0, duration: 0.25, ease: "power1.in" });
      tl.add(inner, ">").to(el, { opacity: 1, duration: 0.3, ease: "power1.out" }, "<");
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
