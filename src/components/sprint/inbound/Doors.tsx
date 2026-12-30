"use client";

// Two ways in: a giveaway post and an article. The post carries the reader's own numbers, and its message opens the
// calculator above, which then says where they came from.

import { useState } from "react";
import { Section, SectionHead } from "@/components/paper";
import { goTo } from "./ui";
import { money, useLead } from "./lead";

const ARTICLE = "/blog/does-chatgpt-read-your-website/";

export default function Doors() {
  const l = useLead();
  const [open, setOpen] = useState(false);
  const me = l.name || "You";
  return (
    <Section id="post">
      <div className="ib-doors2">
        <div className="ib-li">
          <div className="ib-li-h">
            <span className="ib-li-a" aria-hidden="true">N</span>
            <span><b>Nadia, founder of Northline</b><small>Example post, made-up founder</small></span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/brand/linkedin.png" alt="LinkedIn" width={26} height={26} />
          </div>
          <p>Most owners know their sales to the dollar.</p>
          <p>Ask how much of it is still sitting with customers, and they guess.</p>
          <p>I made a small calculator that tells you. Comment PAID and I&apos;ll send it over.</p>
          <div className="ib-li-pic"><span>Paid after {l.days} days</span><b>{l.held ? money(l.held) : "How much?"}</b><span>{l.held ? "still out there" : "nobody knows"}</span></div>
          <div className="ib-li-c">
            {open
              ? <><span className="ib-li-a is-me" aria-hidden="true">{me[0].toUpperCase()}</span><span><b>{me}</b>PAID</span></>
              : <span className="ib-paid"><button type="button" onClick={() => setOpen(true)} data-press="comment PAID">Comment PAID</button></span>}
          </div>
        </div>

        <div className="ib-doors-t">
          <SectionHead title="Something has to bring people to it." sub="A post under your name, after your yes. Everyone who comments gets the tool in a message." />
          <div className={`ib-msg ${open ? "is-on" : ""}`} aria-live="polite">
            {open ? (
              <>
                <p className="ib-msg-h"><b>Message from Nadia</b><span className="pp-ex">Example</span></p>
                <p>Here it is, {me}. Two numbers, ten seconds.</p>
                <button type="button" className="ib-msg-l" onClick={() => { l.set({ door: "post" }); goTo("try"); }} data-press="the message">
                  <i aria-hidden="true">N</i><span><b>How much of your money is sitting with your customers?</b>Open it, and look at &ldquo;Came from&rdquo;</span>
                </button>
              </>
            ) : <p className="ib-msg-n">No messages yet. Leave the comment.</p>}
          </div>
          <a className="ib-clip" href={ARTICLE} data-press="the article">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/free-build/article-crawler-check.webp" alt="" loading="lazy" />
            <div><span>And an article, one of our own</span>
            <b>Does ChatGPT read your website? Check the firewall too</b>
            <em>We tested 364 companies. The check is inside, try it on your site.</em></div>
          </a>
          <p className="ib-one">A health software company put one of our articles live on its own blog the day after we sent it. <a className="pp-link" href="/get-recommended-by-ai/">What happened next</a></p>
        </div>
      </div>
    </Section>
  );
}
