"use client";
import { useSeen } from "./useSeen";

/** One buyer in four slips of paper, held on one red thread: the reason, the email, the reply, the call. Plays once, then stays. */
export default function HeroStory() {
  const { ref, seen } = useSeen<HTMLDivElement>(0.2);
  return (
    <div ref={ref} className={`ox-hero ${seen ? "on" : ""}`} role="img" aria-label="An example, start to finish. A job ad at Brindlewood Pet Food, an email to Dana that mentions it, Dana's reply, and a call on Thursday at 2:30.">
      <svg className="ox-hero-thread" viewBox="0 0 520 560" aria-hidden="true">
        <path className="a" pathLength={1} d="M256 40 C 372 -4, 470 58, 424 170" />
        <path className="b" pathLength={1} d="M214 246 C 96 206, 22 268, 108 344" />
        <path className="c" pathLength={1} d="M236 388 C 300 330, 398 338, 404 414" />
      </svg>
      <div className="ox-slip s1" aria-hidden="true">
        <i className="ox-pin" />
        <small>Careers, Brindlewood Pet Food</small>
        <ul><li>Night shift picker<b>Grove City</b></li><li>Night shift packer<b>Grove City</b></li><li>Night shift lead<b>Grove City</b></li></ul>
        <em>and 8 more</em>
      </div>
      <div className="ox-slip s2" aria-hidden="true">
        <i className="ox-pin" />
        <small>To Dana Whitlock</small>
        <p>Dana,</p>
        <p><mark>Eleven night shift jobs went up for Grove City in nine days.</mark></p>
        <p>Want the plan we used for the second one?</p>
      </div>
      <div className="ox-slip s3" aria-hidden="true">
        <i className="ox-pin" />
        <small>Dana wrote back</small>
        <p>Sure, send it. Thursday after 2 works.</p>
      </div>
      <div className="ox-slip s4" aria-hidden="true">
        <i className="ox-pin" />
        <strong>Thu</strong>
        <b>2:30</b>
        <span>Call with Dana</span>
      </div>
      <span className="pp-ex ox-hero-ex">Example, names made up</span>
    </div>
  );
}
