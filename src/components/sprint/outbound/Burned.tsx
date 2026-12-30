"use client";
import { useSeen } from "./useSeen";

/** What the last agency said, in grey, and what is true here, beside it. */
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
      <div className="ox-burned-h">
        <h2 className="pp-h2">Burned by an agency before?</h2>
        <figure className="ox-taha">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/taha-headshot.jpg" width={104} height={104} alt="Taha Anwar" loading="lazy" />
          <figcaption><b>Taha, founder</b>The person you talk to on the call.</figcaption>
        </figure>
      </div>
      <div className="ox-vs">
        <p className="ox-vs-h" aria-hidden="true"><span>What they said</span><span>What we do</span></p>
        <ul>
          {PAIRS.map((p, i) => (
            <li key={p.was} style={{ "--i": i } as React.CSSProperties}>
              <span className="was"><span className="sr-only">They said: </span>&ldquo;{p.was}&rdquo;</span>
              <b className="mv-line"><span className="sr-only">Here: </span>{p.now}</b>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
