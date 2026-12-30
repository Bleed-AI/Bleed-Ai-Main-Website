"use client";
import { css, FreeButton, Scene } from "../kit/kit";
import { Inbox } from "../exhibits";
import { SHORT_THREAD } from "./thread";
import Rate from "./Rate";
import "./hero.css";
import "./B.css";

/** B. The inbox: one very large screen. A founder's inbox on a morning when somebody else does the work; Penn's answer arrives, then the call is agreed. Example. */
export default function HeroB() {
  return (
    <Scene className="hx heroB" label="First screen" at={0}>
      <div className="k-in heroB-top">
        <h1 className="k-h1 hx-h1">The last marketing <br />team you&rsquo;ll ever hire.</h1>
        <div><p className="hx-lead">This is what it looks like when somebody else does it.</p><FreeButton /><Rate /></div>
      </div>
      <div className="heroB-table">
        <i className="k-red k-slide" style={css({ "--from": "160px" })} />
        <div className="heroB-win k-lay" style={css({ "--i": 2 })}><Inbox messages={SHORT_THREAD.slice(1)} side={false} play /></div>
        <p className="heroB-note hx-cap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/penn/face-happy.webp" alt="" width={72} height={72} />
          <span><b>Penn wrote the answer.</b> He&rsquo;s our AI. He answers the email replies and agrees the time, and you take the call.</span>
        </p>
      </div>
    </Scene>
  );
}
