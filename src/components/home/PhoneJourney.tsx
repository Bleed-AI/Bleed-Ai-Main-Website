"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * A plain phone frame (our own paper and ink look, no brand marks) that plays the three "How it works" steps as one
 * flow, screen by screen: 1 pick what to build first, 2 the finished free build lands, 3 the month that
 * follows, with more effort on what works. Changes every 3.2s while on screen, goes round twice and rests on the report; the steps beside it light up in sync (data-step on #how-it-works).
 * GSAP crossfades the screens (new one in while the old one leaves, 280ms overlap, never blank). Static HTML shows screen 1; reduced motion keeps it.
 * Content is only what the page already says: our own post title and four service names. The month is an example.
 */
const PICKS = ["Article", "LinkedIn post", "AI search check", "Buyer list"];
const MONTH = [["Articles", 92], ["LinkedIn posts", 64], ["AI search", 48], ["Outbound", 30]] as const;

export default function PhoneJourney() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const section = el.closest("section");
    let i = 0, turns = 0;
    let timer: ReturnType<typeof setInterval> | null = null;
    const show = (n: number) => {
      i = n;
      el.querySelectorAll<HTMLElement>(".phone-s").forEach((s, k) => {
        gsap.to(s, { opacity: k === n ? 1 : 0, duration: 0.28, ease: "power1.inOut", overwrite: true });
        s.style.zIndex = k === n ? "2" : "1";
      });
      gsap.fromTo(el.querySelectorAll(`[data-screen="${n}"] .pj-in`), { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power3.out", stagger: 0.07, delay: 0.15 });
      if (section) section.setAttribute("data-step", String(n));
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!timer) timer = setInterval(() => { if (++turns > 5) { if (timer) clearInterval(timer); return; } show((i + 1) % 3); }, 3200);
          if (section && !section.getAttribute("data-step")) section.setAttribute("data-step", "0");
        } else if (timer) {
          clearInterval(timer);
          timer = null;
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
      gsap.killTweensOf(el.querySelectorAll(".phone-s"));
    };
  }, []);

  return (
    <div ref={root} className="phone" role="img" aria-label="A phone showing the three steps: pick what to build, your free build arrives, the team moves its effort to what works each month">
      <div className="phone-screen">
        <div ref={track} className="phone-track">
          <div className="phone-s" data-screen="0">
            <div className="pj-in pj-h">What should we build first?</div>
            {PICKS.map((p, k) => (
              <div key={p} className={`pj-in pj-pick ${k === 1 ? "is-picked" : ""}`}>
                {p}
              </div>
            ))}
            <div className="pj-in pj-cta">Start my free build</div>
          </div>
          <div className="phone-s" data-screen="1">
            <div className="pj-in pj-h">Your free build is here</div>
            <div className="pj-in pj-mail">
              <span className="pj-dot" />
              <div className="pj-tag">LinkedIn post</div>
              <div className="pj-title">Four AIs, four different habits</div>
              <div className="pj-bar" />
              <div className="pj-bar w-2/3" />
            </div>
            <div className="pj-in pj-note">Made for your company. No card.</div>
          </div>
          <div className="phone-s" data-screen="2">
            <div className="pj-in pj-h">What brought buyers this month</div>
            {MONTH.map(([s, w], k) => (
              <div key={s} className="pj-in pj-row">
                <span>{s}</span>
                <u style={{ width: `${w}%` }} className={k === 0 ? "is-top" : ""} />
              </div>
            ))}
            <div className="pj-in pj-move">Next month: more articles</div>
            <div className="pj-in pj-note">An example report</div>
          </div>
        </div>
      </div>
    </div>
  );
}
