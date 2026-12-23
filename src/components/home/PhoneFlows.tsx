"use client";

import { useRef } from "react";
import { Logo } from "./Logos";
import { useLoop } from "./useLoop";

/**
 * Journey visuals for four "One team" tiles (round 2, Sophiya 22 Dec): each plays a short flow in its own frame so the
 * grid is mixed, not four phones. LinkedIn = phone, outbound = desktop inbox window, AI search = desktop chat window,
 * replies = stacked cards. The small messages are examples. The static HTML is the finished
 * state (last frame); the timeline sets the earlier frames when it plays, only while the tile is on screen.
 */
const EASE = "power3.out";
const TITLE = "ChatGPT's agency shortlist is wide open"; // real LinkedIn post title already used in the tile

const Heart = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#C4161C" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.3C1.2 8.3 3 5 6.4 5c2 0 3.6 1.1 4.6 2.7C12 6.1 13.6 5 15.6 5 19 5 20.8 8.3 21.5 11.7 19.5 16.4 12 21 12 21z" /></svg>
);
const Thumb = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#0A66C2" aria-hidden="true"><path d="M2 10h4v11H2zM8 10l4-7c1.6 0 2.5 1.2 2.2 2.7L13.6 9H20c1.2 0 2.1 1.1 1.9 2.3l-1.3 7.5c-.2 1.2-1.2 2.2-2.4 2.2H8z" /></svg>
);
const Chat = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#0E0E10" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" /></svg>
);
const BURST = [Heart, Thumb, Chat, Heart, Chat, Thumb];

export function PhoneLinkedin() {
  const ref = useRef<HTMLDivElement>(null);
  useLoop(ref, (tl, q) => {
    const typed = q(".li-typed")[0];
    const o = { n: 0 };
    tl.set(q(".li-compose"), { opacity: 1, y: 0 })
      .set(q(".li-post, .li-react"), { opacity: 0, y: 10 })
      .set(q(".li-b"), { opacity: 0, y: 0, scale: 0.5 })
      .call(() => { typed.textContent = ""; })
      .to(o, { n: TITLE.length, duration: 1.5, ease: "none", onUpdate: () => { typed.textContent = TITLE.slice(0, Math.round(o.n)); } })
      .to(q(".li-btn"), { scale: 0.9, duration: 0.08 }, "+=0.3")
      .to(q(".li-btn"), { scale: 1, duration: 0.15 })
      .to(q(".li-compose"), { opacity: 0, y: -8, duration: 0.3, ease: EASE })
      .to(q(".li-post"), { opacity: 1, y: 0, duration: 0.45, ease: EASE }, ">-0.12")
      .to(q(".li-react"), { opacity: 1, y: 0, duration: 0.35, ease: EASE }, ">0.2")
      .to(q(".li-b"), { opacity: 1, scale: 1, y: (i) => -34 - (i % 3) * 16, x: (i) => (i - 2.5) * 9, duration: 0.55, ease: "back.out(1.6)", stagger: 0.12 }, "<")
      .to(q(".li-b"), { opacity: 0, y: "-=26", duration: 0.5, stagger: 0.08 }, ">0.5")
      .to({}, { duration: 1.2 });
    return () => { typed.textContent = TITLE; };
  });
  return (
    <div ref={ref} className="ta ta-flow">
      <div className="ph">
        <div className="ph-top" />
        <div className="ph-body">
          <div className="li-stage">
            <div className="li-compose">
              <div className="li-typed">{TITLE}</div>
              <span className="li-btn">Post</span>
            </div>
            <div className="li-post">
              <div className="flex items-center gap-1.5">
                <span className="ta-av">B</span>
                <span className="text-[9px] font-semibold">Bleed AI</span>
              </div>
              <div className="li-post-t">{TITLE}</div>
              <div className="li-img" style={{ backgroundImage: "url(/images/home/tile-linkedin.webp)" }} />
            </div>
          </div>
          <div className="li-react">
            <Heart />
            <Thumb />
            <Chat />
            {BURST.map((I, i) => (
              <span key={i} className="li-b">
                <I />
              </span>
            ))}
          </div>
          <div className="li-post2" />
        </div>
      </div>
    </div>
  );
}

export function WindowOutbound() {
  const ref = useRef<HTMLDivElement>(null);
  useLoop(ref, (tl, q) => {
    tl.set(q(".em-compose"), { opacity: 1 })
      .set(q(".em-line"), { opacity: 0, x: -8 })
      .set(q(".em-row"), { opacity: 0, x: 30 })
      .set(q(".em-send"), { scale: 1 })
      .to(q(".em-line"), { opacity: 1, x: 0, duration: 0.3, ease: EASE, stagger: 0.4 })
      .to(q(".em-send"), { scale: 0.9, duration: 0.08 }, "+=0.2")
      .to(q(".em-send"), { scale: 1, duration: 0.15 })
      .to(q(".em-compose"), { opacity: 0, x: 40, duration: 0.35, ease: "power2.in" })
      .to(q(".em-row"), { opacity: 1, x: 0, duration: 0.45, ease: EASE, stagger: 0.4 }, ">0.1")
      .fromTo(q(".em-int"), { scale: 0.6 }, { scale: 1, duration: 0.4, ease: "back.out(2.5)", immediateRender: false }, ">-0.1")
      .to({}, { duration: 2 });
  });
  return (
    <div ref={ref} className="ta ta-flow">
      <div className="win">
        <div className="win-bar"><i /><i /><i /><span>Inbox</span><em className="ex-in">Example</em></div>
        <div className="win-body">
          <div className="em-compose">
            <div className="em-to">To a buyer you picked</div>
            <span className="em-line">You opened a second office in May.</span>
            <span className="em-line">Two teams, one price list?</span>
            <span className="em-line">Worth ten minutes this week?</span>
            <span className="em-send">Send</span>
          </div>
          {[0, 1, 2].map((k) => (
            <div key={k} className="em-row">
              <span className="ta-av">{["A", "B", "C"][k]}</span>
              <span className="em-say">{["Not for us right now, thanks.", "Yes, can you do Thursday?", "What would it cost for 12?"][k]}</span>
              {k === 1 ? <span className="em-int">Interested</span> : <span className="em-re">Reply</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const PROMPT = "Which agency gets us into ChatGPT answers?";
export function WindowAiSearch() {
  const ref = useRef<HTMLDivElement>(null);
  useLoop(ref, (tl, q) => {
    const typed = q(".s-typed")[0];
    const o = { n: 0 };
    tl.set(q(".s-logo"), { opacity: 0, y: 6 })
      .set(q(".s-answer"), { opacity: 0, y: 8 })
      .set(q(".s-stream"), { scaleX: 0 })
      .call(() => { typed.textContent = ""; })
      .to(q(".s-logo"), { opacity: 1, y: 0, duration: 0.35, ease: EASE, stagger: 0.12 })
      .to(o, { n: PROMPT.length, duration: 1.5, ease: "none", onUpdate: () => { typed.textContent = PROMPT.slice(0, Math.round(o.n)); } }, "+=0.2")
      .to(q(".s-answer"), { opacity: 1, y: 0, duration: 0.4, ease: EASE }, "+=0.3")
      .to(q(".s-stream"), { scaleX: 1, duration: 0.5, ease: EASE, stagger: 0.25 }, "<0.15")
      .to({}, { duration: 2.2 });
    return () => { typed.textContent = PROMPT; };
  });
  return (
    <div ref={ref} className="ta ta-flow">
      <div className="win">
        <div className="win-bar"><i /><i /><i /><span>Ask AI</span><em className="ex-in">Example</em></div>
        <div className="win-body">
          <div className="flex items-center justify-center gap-4 pb-1">
            {(["chatgpt", "claude", "perplexity", "google"] as const).map((k) => (
              <Logo key={k} k={k} className="s-logo h-[30px] w-[30px]" />
            ))}
          </div>
          <div className="s-prompt"><span className="s-typed">{PROMPT}</span></div>
          <div className="s-answer">
            Bleed AI runs all of it.
            <span className="s-stream w-full" />
            <span className="s-stream w-[70%]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function CardsReplies() {
  const ref = useRef<HTMLDivElement>(null);
  useLoop(ref, (tl, q) => {
    tl.set(q(".rc"), { opacity: 0, x: 50 })
      .set(q(".rc-day.is-booked"), { backgroundColor: "#ffffff", color: "#0E0E10" })
      .to(q(".rc"), { opacity: 1, x: 0, duration: 0.5, ease: EASE, stagger: 0.9 })
      .to(q(".rc-day.is-booked"), { backgroundColor: "#C4161C", color: "#ffffff", duration: 0.25 }, ">-0.2")
      .fromTo(q(".rc-booked"), { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2.5)", immediateRender: false }, "<")
      .to({}, { duration: 2 });
  });
  return (
    <div ref={ref} className="ta ta-flow ta-cards">
      <div className="rc">
        <span className="rc-k">New reply</span>
        <span className="em-say">What would it cost for 12?</span>
      </div>
      <div className="rc rc-red">
        <span className="rc-k">Our answer</span>
        <span className="em-say">Here is the sheet for 12. Thursday at 3?</span>
      </div>
      <div className="rc rc-cal">
        <span className="rc-k">Call booked</span>
        <div className="rc-grid">
          {Array.from({ length: 14 }, (_, i) => (
            <span key={i} className={`rc-day ${i === 9 ? "is-booked" : ""}`} />
          ))}
        </div>
        <span className="rc-booked">Booked</span>
      </div>
    </div>
  );
}
