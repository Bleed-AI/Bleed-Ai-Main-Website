"use client";

// The giveaway post: say the word, get the tool. Pressing the comment shows the message, and the message opens the calculator above.

import { useEffect, useState } from "react";
import { Section, SectionHead } from "@/components/paper";
import { calm, goTo, useSeen } from "./ui";
import { useLead } from "./lead";

export default function Giveaway() {
  const { ref, seen } = useSeen<HTMLDivElement>(0.45);
  const l = useLead();
  const [step, setStep] = useState(2); // 0 post, 1 comment, 2 message. 2 is the finished picture
  useEffect(() => {
    if (!seen || calm()) return;
    setStep(0);
    const a = setTimeout(() => setStep((s) => Math.max(s, 1)), 6000), b = setTimeout(() => setStep(2), 7200);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [seen]);
  const me = l.name || "You";
  return (
    <Section id="post">
      <div ref={ref} className="ib-give">
        <div className="ib-give-t">
          <SectionHead title="The post that brings people to the tool." sub="It goes out under your name, after your yes. People ask for the calculator in a comment, and everyone who asks gets the link in a message." />
          <div className={`ib-msg ${step > 1 ? "is-on" : ""}`}>
            <p className="ib-msg-h"><b>Message from Sam</b><span className="pp-ex">Example</span></p>
            <p>Here it is, {me}. Two numbers, ten seconds.</p>
            <button type="button" className="ib-msg-l" onClick={() => { l.set({ door: "post" }); goTo("try"); }}>
              <i aria-hidden="true">N</i><span><b>How much of your money is sitting with your customers?</b>northline.example</span>
            </button>
            <p className="ib-msg-n">Press it. You land on the calculator, and the inbox knows it was the post.</p>
          </div>
        </div>
        <div className="ib-li">
          <div className="ib-li-h">
            <span className="ib-li-a" aria-hidden="true">S</span>
            <span><b>Sam, founder of Northline</b><small>Example post, made-up founder</small></span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/brand/linkedin.png" alt="LinkedIn" width={26} height={26} />
          </div>
          <p>Most owners know their sales to the dollar.</p>
          <p>Ask how much of it is still sitting with customers, and they guess.</p>
          <p>I made a small calculator that tells you. Two numbers, ten seconds.</p>
          <p>Comment PAID and I&apos;ll send it over.</p>
          <div className="ib-li-pic" aria-hidden="true"><span>Paid after 52 days</span><b>$342,000</b><span>still out there</span></div>
          <div className="ib-li-c">
            {step === 0
              ? <button type="button" onClick={() => { setStep(1); setTimeout(() => setStep(2), 700); }}>Comment PAID</button>
              : <><span className="ib-li-a is-me" aria-hidden="true">{me[0].toUpperCase()}</span><span><b>{me}</b>PAID</span></>}
          </div>
        </div>
      </div>
    </Section>
  );
}
