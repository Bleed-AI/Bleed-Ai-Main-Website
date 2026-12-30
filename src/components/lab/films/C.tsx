"use client";
import { useState } from "react";
import { Film, Scene, reduced } from "../kit/kit";
import "./C.css";

/** THE WALL. Our finished films side by side; three of them play. 23 counted in the content store on 30 Dec 2026 (22 approved, 1 published); 19 are shown, three were taken out after the judges (a homicide trial, our own mistake, five stars) and one has no file on this laptop. Read the count again on go-live day. */
const WALL: [string, string][] = [
  ["silence-buys", "Would you pay per meeting"], ["circle-back", "Let’s circle back"], ["same-question-100", "The same question 100 times"], ["email-credit-score", "Your email has a credit score"], ["tap-the-song", "Knock a song on your desk"], ["brain-bleeds", "It read about brain bleeds"], ["forty-chairs", "She wants forty chairs"],
  ["outlook-or-gmail", "Whose email is at Microsoft"], ["podcast-price", "You hide your price"], ["empty-hands", "If people followed up in real life"], ["just-say-ovens", "Just say ovens"], ["thirty-six-pages", "36 pages, and it shows you 3"],
  ["still-says-valid", "The person left in 2015"], ["sunday-homepage", "Sunday, 11 pm"], ["two-words", "We changed two words"], ["said-at-dinner", "Said at dinner"], ["asleep", "14 AIs working"],
 ["fast-friend", "Who should I hire"], ["shut-out", "1 in 13 shuts AI out"],
];
const BIG = ["silence-buys", "forty-chairs", "sunday-homepage"];
function Cell({ id, name }: { id: string; name: string }) {
  const [on, setOn] = useState(false);
  if (BIG.includes(id)) return <li className="is-big"><Film src={`/images/lab-media/${id}`} label={name} /></li>;
  return (
    <li><button type="button" aria-label={`Play ${name}`} onMouseEnter={() => !reduced() && setOn(true)} onMouseLeave={() => setOn(false)} onFocus={() => !reduced() && setOn(true)} onBlur={() => setOn(false)} onClick={() => setOn(true)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/images/lab-media/wall/${id}.webp`} alt={name} width={540} height={675} loading="lazy" />
      {on && <video src={`/images/lab-media/wall/${id}.mp4`} autoPlay muted loop playsInline aria-hidden="true" />}
    </button></li>
  );
}
export default function FilmsC() {
  return (
    <Scene room="ink" className="filC" label="All our films">
      <div className="k-in filC-head"><h2 className="k-h1">Twenty-three films. No camera.</h2><p className="k-p">All ours, and here are some of them. Yours starts with a script you approve.</p></div>
      <ul className="filC-wall">{WALL.map(([id, name]) => <Cell key={id} id={id} name={name} />)}</ul>
      <p className="k-in filC-more">And more.</p>
    </Scene>
  );
}
