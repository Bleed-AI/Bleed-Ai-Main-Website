"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

// Paper theme: one ink colour for every pass, red for the "Every door" pass only (one red piece per screen).
const INK = "var(--ink)";
const RED = "var(--red)";

type Pass = { n: string; day: string; title: string; door: string; color: string };
const passes: Pass[] = [
  { n: "1", day: "Day 0", title: "Warm on LinkedIn", door: "LinkedIn", color: INK },
  { n: "2", day: "Day 3", title: "The give", door: "Email", color: INK },
  { n: "3", day: "Day 12", title: "Inside the team", door: "Email + LinkedIn", color: INK },
  { n: "4", day: "Day 20", title: "Every door", door: "Mail + Phone", color: RED },
];

type Branch = { label: string; color: string };
const branches: Branch[] = [
  { label: "Yes", color: RED },
  { label: "Yes, then quiet", color: INK },
  { label: "Not now", color: INK },
  { label: "Remove me", color: INK },
];

export default function PassSystem() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Desktop with motion: pin + scrub. Everything else keeps the CSS
      // finished state (no pin), per the reduced-motion / touch rule.
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.set(".ps-line-fill", { scaleX: 0, transformOrigin: "left center" });
        gsap.set(".ps-pass", { opacity: 0.3 });
        gsap.set(".ps-branch-line", { scaleY: 0, transformOrigin: "top center" });
        gsap.set(".ps-branch-chip", { opacity: 0, y: 12 });
        gsap.set(".ps-fork-reply", { opacity: 0.3, scale: 0.94 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=150%",
            pin: pinRef.current,
            scrub: 0.5,
            anticipatePin: 1,
          },
        });

        tl.to(".ps-line-fill", { scaleX: 1, ease: "none", duration: 4 }, 0);
        passes.forEach((_, i) => {
          tl.to(`.ps-pass-${i}`, { opacity: 1, ease: "power2.out", duration: 0.7 }, i * 0.9);
        });
        tl.to(".ps-fork-reply", { opacity: 1, scale: 1, ease: "power2.out", duration: 0.5 }, 3.4);
        tl.to(".ps-branch-line", { scaleY: 1, stagger: 0.09, ease: "power2.out", duration: 0.4 }, 3.7);
        tl.to(".ps-branch-chip", { opacity: 1, y: 0, stagger: 0.09, ease: "power2.out", duration: 0.4 }, 3.9);
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="pass-system">
      <div ref={pinRef} className="ps-pin">
        <div className="ps-head">
          <div className="sec-label">The Pass System</div>
          <h2 className="ps-title">
            One email is easy to ignore.
            <br />
            <em>Four doors in 30 days is not.</em>
          </h2>
          <p className="ps-sub">
            We work your target accounts in passes. Each pass uses a new door and a better reason,
            so the person who signs actually sees you.
          </p>
        </div>

        <div className="ps-stage">
          <div className="ps-nodes">
            <span className="ps-line">
              <span className="ps-line-fill" />
            </span>
            {passes.map((p, i) => (
              <div className={`ps-pass ps-pass-${i}`} key={p.n} style={{ ["--c" as string]: p.color } as React.CSSProperties}>
                <span className="ps-dot">{p.n}</span>
                <span className="ps-day">{p.day}</span>
                <span className="ps-pass-title">{p.title}</span>
                <span className="ps-door">{p.door}</span>
              </div>
            ))}
          </div>

          <div className="ps-fork">
            <span className="ps-fork-reply">A reply lands. It can go four ways.</span>
            <div className="ps-branches">
              {branches.map((b) => (
                <div className="ps-branch" key={b.label} style={{ ["--c" as string]: b.color } as React.CSSProperties}>
                  <span className="ps-branch-line" />
                  <span className="ps-branch-chip">{b.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        #pass-system {
          position: relative;
        }
        .ps-pin {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 46px;
          padding: 70px 22px;
          background: var(--card2);
        }
        .ps-head {
          text-align: center;
          max-width: 680px;
        }
        .ps-title {
          font-family: var(--font-jakarta), system-ui, sans-serif;
          font-size: clamp(30px, 4.2vw, 48px);
          font-weight: 600;
          letter-spacing: -0.02em;
          line-height: 1.17;
          color: var(--ink);
          margin-bottom: 14px;
        }
        .ps-title em {
          font-style: normal;
          color: var(--red);
        }
        .ps-sub {
          font-size: 17px;
          line-height: 1.65;
          color: var(--sub);
          max-width: 560px;
          margin: 0 auto;
        }

        .ps-stage {
          width: 100%;
          max-width: 1000px;
        }
        .ps-nodes {
          position: relative;
          display: flex;
          justify-content: space-between;
          gap: 12px;
        }
        .ps-line {
          position: absolute;
          top: 17px;
          left: 12.5%;
          right: 12.5%;
          height: 3px;
          background: var(--paper-line, #D9D5CC);
          border-radius: 3px;
          overflow: hidden;
          z-index: 0;
        }
        .ps-line-fill {
          position: absolute;
          inset: 0;
          background: var(--ink);
          transform-origin: left center;
        }
        .ps-pass {
          position: relative;
          z-index: 1;
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 6px;
        }
        .ps-dot {
          width: 38px;
          height: 38px;
          border-radius: 3px 6px 4px 5px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-jakarta), system-ui, sans-serif;
          font-weight: 700;
          font-size: 15px;
          color: var(--on-red, #fff);
          background: var(--c);
          box-shadow: 0 0 0 5px var(--card2), var(--sh2);
          margin-bottom: 4px;
        }
        .ps-day {
          font-family: var(--font-jakarta), system-ui, sans-serif;
          font-size: 14px;
          font-weight: 700;
          color: var(--c);
        }
        .ps-pass-title {
          font-family: var(--font-jakarta), system-ui, sans-serif;
          font-size: 17px;
          font-weight: 600;
          color: var(--ink);
        }
        .ps-door {
          font-family: var(--font-jakarta), system-ui, sans-serif;
          font-size: 14px;
          color: var(--sub);
        }

        .ps-fork {
          margin-top: 54px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }
        .ps-fork-reply {
          display: inline-flex;
          padding: 9px 18px;
          border-radius: 3px 6px 4px 5px;
          background: var(--paper);
          box-shadow: var(--sh1);
          font-family: var(--font-jakarta), system-ui, sans-serif;
          font-size: 15px;
          font-weight: 500;
          color: var(--ink);
        }
        .ps-branches {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 26px;
          margin-top: 6px;
        }
        .ps-branch {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .ps-branch-line {
          width: 2px;
          height: 24px;
          background: var(--paper-line, #D9D5CC);
          transform-origin: top center;
        }
        .ps-branch-chip {
          margin-top: 2px;
          padding: 8px 16px;
          border-radius: 3px 6px 4px 5px;
          background: var(--card2);
          box-shadow: var(--edge);
          font-family: var(--font-jakarta), system-ui, sans-serif;
          font-size: 15px;
          font-weight: 600;
          color: var(--c);
          white-space: nowrap;
        }

        @media (max-width: 900px) {
          .ps-pin {
            min-height: 0;
            gap: 32px;
            padding: 64px 20px 40px;
          }
          .ps-nodes {
            flex-direction: column;
            gap: 20px;
          }
          .ps-line {
            display: none;
          }
          .ps-pass {
            flex-direction: row;
            flex-wrap: wrap;
            text-align: left;
            align-items: center;
            gap: 4px 12px;
            padding: 12px 14px;
            border-radius: 3px 6px 4px 5px;
            background: var(--card2);
            box-shadow: var(--edge);
          }
          .ps-dot {
            margin-bottom: 0;
            box-shadow: var(--sh1);
            flex-shrink: 0;
          }
          .ps-pass > .ps-day,
          .ps-pass > .ps-pass-title,
          .ps-pass > .ps-door {
            display: inline;
            margin-right: 8px;
          }
          .ps-branches {
            gap: 14px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ps-pass,
          .ps-branch-chip,
          .ps-fork-reply {
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
