"use client";
import type { ReactNode } from "react";
import { AiAnswer, EmailThread, LinkedInPost } from "../exhibits";
import { DANA_SUBJECT, DANA_THREAD } from "../exhibits/data";
import { css, Scene } from "../kit/kit";
import { WAITING } from "../part/pieces";
import Calc from "./Calc";
import "../part/pieces.css";
import "./labels.css";
import "./C.css";

/** ONE BUYER, ONE WEEK. What Dana sees from Monday to Friday: four columns, like a diary, all on one screen. EXAMPLE people and companies all through (exhibits/data.ts). */
const Ad = () => <div className="pt-ad"><b>Where we found the pay</b><ol>{[88, 74, 91, 60, 83, 70, 94, 66, 80, 58, 86, 72, 63].map((w, i) => <li key={i}><i style={{ width: `${w}%` }} /></li>)}<li className="is-pay"><span>$23.50 an hour, nights</span></li></ol></div>;
const WEEK: { day: string; way: string; say: string; show: ReactNode }[] = [
  { day: "Monday", way: "Email", say: "An email lands. It’s about her night shift, not about you.", show: <EmailThread subject={DANA_SUBJECT} messages={[{ ...DANA_THREAD[0], to: "me", when: "Mon, Jan 11, 9:04 AM" }]} count="1 of 214" tools={false} end={false} /> },
  { day: "Tuesday", way: "Your posts", say: "She scrolls LinkedIn at lunch. There’s your founder.", show: <LinkedInPost example name="Leo Marsh" line="Founder, Harrow Lane Staffing" photo="/images/lab/leo.svg" when="3h" text={WAITING[0].text.slice(0, 2)} media={<Ad />} /> },
  { day: "Thursday", way: "ChatGPT", say: "She asks ChatGPT. It reads your article to answer her.", show: <AiAnswer example ask={false} q="How long does it take to fill 12 night shift jobs in a warehouse?" open={<><b>Plan on about eight weeks.</b> Nights take longer than days, mostly because fewer people want them.</>} named={[{ name: "Weeks 1 to 3", say: "Finding people who want nights. This is the slow part.", from: "harrowlanestaffing.com" }, { name: "Weeks 4 to 5", say: "Talking to them, checking them, agreeing the start.", from: "harrowlanestaffing.com" }, { name: "Week 6", say: "First shift, usually with half the crew.", from: "harrowlanestaffing.com" }]} close="If you tell me the town and the start time, I can be more exact." /> },
  { day: "Friday", way: "Your site", say: "She works out what waiting costs her, and leaves her email.", show: <Calc /> },
];
export default function WaysWeek() {
  return (
    <Scene className="waysC" label="What we do" at={0.2}>
      <div className="waysC-in">
        <h2 className="k-h2">On Monday she’d never heard of you. On Friday she left her email.</h2>
        <ol className="waysC-week">
          {WEEK.map((d, i) => (
            <li key={d.day}>
              <p className="waysC-line"><b>{d.day}</b><span>{d.way}</span></p>
              <h3 className="k-h3">{d.say}</h3>
              <div className="waysC-show k-lay" style={css({ "--i": i * 2 })}>{d.show}</div>
            </li>
          ))}
        </ol>
        <p className="k-cap">Dana and Harrow Lane are an example. Nobody can promise Thursday: we ask every month and count.</p>
      </div>
    </Scene>
  );
}
