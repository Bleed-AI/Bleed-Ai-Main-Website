import { useEffect, type RefObject } from "react";
import gsap from "gsap";

/** Paused repeating GSAP timeline that plays only while the element is on screen; skipped under reduced motion (static HTML = finished state). */
export function useLoop(root: RefObject<HTMLDivElement | null>, build: (tl: gsap.core.Timeline, q: (s: string) => Element[]) => void) {
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2, paused: true });
      build(tl, (s) => gsap.utils.toArray(s, el) as Element[]);
      const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tl.play() : tl.pause()), { threshold: 0.35 });
      io.observe(el);
      return () => io.disconnect();
    }, el);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
