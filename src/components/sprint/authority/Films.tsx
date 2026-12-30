"use client";
import { useEffect, useRef, useState } from "react";
import Film from "./Film";

/**
 * Showpiece 3. Three of our finished films, whole, muted, playing in place. The first one has its script beside it and the
 * line being spoken is marked, in time with the picture (times from the film's own caption file).
 */
const SCRIPT: [number, string][] = [
  [0, "So there's a man at a party who owns a bakery, and his oven broke this morning."],
  [4.3, "And the woman standing right next to him fixes ovens. She's the best in town."],
  [9, "And he turns round, and he goes, so, what do you do?"],
  [12.4, "And I mean, this is it. This is the moment."],
  [15.1, "We're passionate about solutions."],
  [17.8, "Oh, nice. Solutions to what?"],
  [20, "Challenges."],
  [21.8, "What kind of challenges?"],
  [23.3, "Complex ones. End to end."],
  [26.3, "And he thinks about it for a bit, and he goes, you don't happen to know anybody who does ovens, do you?"],
  [33.8, "And she looks him right in the eye, and she says, we're more in the thermal space."],
  [38.9, "So he goes home. And she goes home. And she tells her husband that networking doesn't work."],
  [44.2, "If you fix ovens, just say ovens."],
];

export default function Films() {
  const [at, setAt] = useState(0);
  const roll = useRef<HTMLOListElement>(null);
  const time = (t: number) => {
    let i = 0;
    for (let k = 0; k < SCRIPT.length; k++) if (t >= SCRIPT[k][0]) i = k;
    setAt(i);
  };
  // the script moves inside its own sheet, never the page
  useEffect(() => {
    const ol = roll.current, li = ol?.children[at] as HTMLElement | undefined;
    if (!ol || !li) return;
    ol.scrollTo({ top: li.offsetTop - ol.clientHeight * 0.3, behavior: "smooth" });
  }, [at]);

  return (
    <div className="sa-films">
      <figure className="sa-f is-a">
        <Film src="/images/sprint-authority/just-say-ovens" label="Just say ovens, a funny one" onTime={time} />
        <figcaption><b>One to laugh at</b><span>She fixes ovens. Why won&apos;t she say it?</span></figcaption>
      </figure>
      <div className="sa-script">
        <h3>Its script. You say yes to this first.</h3>
        <ol ref={roll} tabIndex={0} aria-label="Script of the film Just say ovens">
          {SCRIPT.map(([t, l], i) => <li key={t} className={i === at ? "is-now" : ""}>{l}</li>)}
        </ol>
        <p>Change it as often as you like. Nothing is drawn yet.</p>
      </div>
      <figure className="sa-f is-b">
        <Film src="/images/sprint-authority/what-comes-back-v2" label="What comes back when you send cold email, one with numbers" />
        <figcaption><b>One with your numbers</b><span>3,842 replies to cold emails, sorted</span></figcaption>
      </figure>
      <figure className="sa-f is-c">
        <Film src="/images/sprint-authority/tap-the-song" label="Knock a song on your desk, one that explains an idea" />
        <figcaption><b>One that explains</b><span>Why nobody gets your website</span></figcaption>
      </figure>
    </div>
  );
}
