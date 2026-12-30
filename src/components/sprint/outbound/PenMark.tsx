"use client";
import { useSeen } from "./useSeen";

/** The red pen on a number: a circle round the good one, a stroke through the flop. */
export default function PenMark({ strike }: { strike?: boolean }) {
  const { ref, seen } = useSeen<HTMLSpanElement>(0.9);
  return (
    <span ref={ref} className={`ox-mark ${strike ? "is-strike" : ""} ${seen ? "on" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 150 90"><path pathLength={1} d={strike ? "M18 74C52 58 96 30 134 12" : "M112 14C62 2 8 18 8 47 8 82 142 86 143 46 144 14 84 4 34 14"} /></svg>
    </span>
  );
}
