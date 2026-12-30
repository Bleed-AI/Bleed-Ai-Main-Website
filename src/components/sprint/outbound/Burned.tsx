"use client";
import { useSeen } from "./useSeen";

/** What the last agency said, struck out in red, and what is true here. */
const PAIRS = [
  { was: "Sign for six months, then we start.", now: "No contract. And you see 25 buyers before you pay." },
  { was: "Great month, lots of replies!", now: "One page a month: what ran and what came back, good or bad." },
  { was: "The list stays with us.", now: "You keep the list, the emails, the replies and the domains." },
  { was: "Give it time.", now: "On day 30 we read it with you and change what didn't work." },
];
export default function Burned() {
  const { ref, seen } = useSeen<HTMLDivElement>(0.35);
  return (
    <div ref={ref} className={`ox-burned ${seen ? "on" : ""}`}>
      <div>
        <h2 className="pp-h2">Burned by an agency before?</h2>
        <figure className="ox-taha">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/home/taha-face.webp" width={104} height={104} alt="Taha Anwar" loading="lazy" />
          <figcaption><b>Taha, founder</b>The person you talk to on the call.</figcaption>
        </figure>
      </div>
      <ul>
        {PAIRS.map((p, i) => (
          <li key={p.was} style={{ "--i": i } as React.CSSProperties}>
            <span className="was"><s>{p.was}</s><svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path pathLength={1} d={["M2 12C70 5 190 16 298 7", "M2 8C90 15 200 4 298 12", "M3 13C100 6 180 13 297 8", "M2 9C60 14 210 5 298 11"][i]} /></svg></span>
            <b>{p.now}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}
