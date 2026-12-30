"use client";
import { useState } from "react";
import { Film, Scene, reduced } from "../kit/kit";
import "./C.css";

/** THE WALL. Every finished film we have approved, side by side; two of them play. 22 counted in the content store on 30 Dec 2026 (21 approved, 1 published). Read the count again on go-live day. */
const WALL: [string, string][] = [
  ["circle-back", "Let's circle back"], ["same-question-100", "The same question 100 times"], ["email-credit-score", "Your email has a credit score"], ["tap-the-song", "Knock a song on your desk"], ["brain-bleeds", "It read about brain bleeds"], ["forty-chairs", "She wants forty chairs"],
  ["outlook-or-gmail", "Whose email is at Microsoft"], ["podcast-price", "You hide your price"], ["empty-hands", "If people followed up in real life"], ["too-perfect", "Five stars out of five"], ["just-say-ovens", "Just say ovens"], ["thirty-six-pages", "36 pages, and it shows you 3"],
  ["still-says-valid", "The person left in 2015"], ["sunday-homepage", "Sunday, 11 pm"], ["two-words", "We changed two words"], ["silence-buys", "Would you pay per meeting"], ["said-at-dinner", "Said at dinner"], ["asleep", "14 AIs working"],
  ["what-comes-back", "A real reply to a cold email"], ["fast-friend", "Who should I hire"], ["wrong-hour", "It promised 9:00"], ["shut-out", "1 in 13 shuts AI out"],
];
const BIG = ["circle-back", "just-say-ovens"];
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
      <div className="k-in filC-head"><h2 className="k-h1">Twenty-two films. <span>No camera.</span></h2><p className="k-p">We wrote and made every one of these for ourselves. Yours starts with a script, and you approve it.</p></div>
      <ul className="filC-wall">{WALL.map(([id, name]) => <Cell key={id} id={id} name={name} />)}</ul>
      <p className="k-in filC-more">And ten more.</p>
    </Scene>
  );
}
