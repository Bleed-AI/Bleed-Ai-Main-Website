"use client";
import { HandImg } from "./HeroStory";
import { useSeen } from "./useSeen";

/** The hand from the opening comes back and circles what is waiting: the other 22. It stays there. */
const D = "M26 26C70 6 196 8 196 36 196 66 16 68 14 38 13 12 118 4 184 18";
export default function EndHand() {
  const { ref, seen } = useSeen<HTMLSpanElement>(1);
  return (
    <span ref={ref} className={`ox-endhand ${seen ? "on" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 210 72"><path pathLength={1} d={D} /><g className="h" style={{ offsetPath: `path("${D}")` }}><HandImg hand={190} /></g></svg>
    </span>
  );
}
