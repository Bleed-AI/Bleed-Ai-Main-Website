"use client";

import { useEffect, useRef } from "react";
import "./email.css";

/**
 * Homepage tile: "Outbound email". One scene, looped: the right people turn red, an email is drafted, folds up and
 * flies to them, replies arrive (one interested), a call lands in the calendar.
 * The markup is the FINISHED frame. Motion is added only after mount, only when reduced motion is off, and only
 * while the tile is on screen. No JS or reduced motion = the finished frame, nothing hidden.
 * People are made up (silhouettes and initials). Logos are the real Gmail, Outlook and Google Calendar marks.
 */
const PICKED = [1, 4, 7, 10, 14, 17];
const PEOPLE = Array.from({ length: 20 }, (_, k) => k);
const DAYS: [string, string][] = [["Mon", "4"], ["Tue", "5"], ["Wed", "6"], ["Thu", "7"], ["Fri", "8"]];

function Person() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8.6" r="4.3" fill="currentColor" />
      <path d="M3.4 21.5c.7-4.7 4.4-7.2 8.6-7.2s7.9 2.5 8.6 7.2z" fill="currentColor" />
    </svg>
  );
}

function Envelope() {
  return (
    <svg viewBox="0 0 32 24" aria-hidden="true">
      <rect x="1" y="2" width="30" height="20" rx="2.5" fill="#fff" stroke="#0E0E10" strokeWidth="1.4" />
      <path d="M2 4l14 10L30 4" fill="none" stroke="#0E0E10" strokeWidth="1.4" strokeLinejoin="round" />
      <rect x="22.5" y="13" width="5.5" height="5.5" fill="#C4161C" />
    </svg>
  );
}

export default function EmailTile() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let armed = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !armed) {
          armed = true;
          el.setAttribute("data-play", "1");
        }
        el.setAttribute("data-on", e.isIntersecting ? "1" : "0");
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="ot-em" role="img" aria-label="An outbound email run: the right people are picked, an email is drafted and sent, replies come in and a call lands in the calendar.">
      <div className="ot-em-stage" aria-hidden="true">
        <section className="ot-em-card ot-em-people">
          <header>
            <b>Right buyers</b>
            <span className="ot-em-count">
              <span className="ot-em-tickwin">
                <span className="ot-em-tick">
                  {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                    <i key={n}>{n}</i>
                  ))}
                </span>
              </span>
              picked
            </span>
          </header>
          <div className="ot-em-grid">
            {PEOPLE.map((k) => {
              const idx = PICKED.indexOf(k);
              return (
                <span key={k} className={`ot-em-p${idx >= 0 ? " ot-em-pick" : ""}`} style={idx >= 0 ? ({ "--i": idx } as React.CSSProperties) : undefined}>
                  <Person />
                  {idx >= 0 && <em className="ot-em-sent">&#10003;</em>}
                </span>
              );
            })}
          </div>
          <footer>Matched to your ideal client</footer>
        </section>

        <section className="ot-em-card ot-em-replies">
          <header>
            <span className="ot-em-logos">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/home-tiles/gmail.png" alt="" width={18} height={18} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/home-tiles/outlook.svg" alt="" width={18} height={18} />
            </span>
            <b>Replies</b>
            <span className="ot-em-bell">3 new</span>
          </header>
          <div className="ot-em-toast ot-em-t1">
            <span className="ot-em-av" style={{ background: "#5B6B8C" }}>MW{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/home-tiles/outlook.svg" alt="" /></span>
            <span className="ot-em-tx"><b>Marcus Webb</b><span>Not now, try me in March.</span></span>
            <time>2m</time>
          </div>
          <div className="ot-em-toast ot-em-yes ot-em-t2">
            <span className="ot-em-av" style={{ background: "#C4161C" }}>PN{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/home-tiles/gmail.png" alt="" /></span>
            <span className="ot-em-tx"><b>Priya Nair <u className="ot-em-pill">Interested</u></b><span>Yes, send it. Talk Thursday?</span></span>
            <time>now</time>
          </div>
          <div className="ot-em-toast ot-em-t3">
            <span className="ot-em-av" style={{ background: "#7A6A55" }}>ER{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/home-tiles/gmail.png" alt="" /></span>
            <span className="ot-em-tx"><b>Elena Rossi</b><span>Looping in our head of sales.</span></span>
            <time>1m</time>
          </div>
        </section>

        <section className="ot-em-card ot-em-cal">
          <header>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/home-tiles/gcal.svg" alt="" width={18} height={18} />
            <b>Jan 2027</b>
            <span className="ot-em-booked">&#10003; Call booked</span>
          </header>
          <div className="ot-em-days">
            {DAYS.map(([d, n], k) => (
              <div key={d} className={`ot-em-day${k === 3 ? " ot-em-thu" : ""}`}>
                <span>{d} <b>{n}</b></span>
                {k === 0 && <i className="ot-em-busy" style={{ top: "3.4em", height: "1.9em" }} />}
                {k === 1 && <i className="ot-em-busy" style={{ top: "5.2em", height: "1.5em" }} />}
                {k === 2 && <i className="ot-em-busy" style={{ top: "4em", height: "2.4em" }} />}
                {k === 4 && <i className="ot-em-busy" style={{ top: "3.4em", height: "1.5em" }} />}
                {k === 3 && <i className="ot-em-ev">Intro call<small>10:30</small></i>}
              </div>
            ))}
          </div>
        </section>

        <div className="ot-em-compose">
          <div className="ot-em-chrome">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/home-tiles/gmail.png" alt="" width={14} height={14} />
            New message
          </div>
          <div className="ot-em-row"><span>To</span><u>Priya N.</u><u>Marcus W.</u><u>Elena R.</u><u>+3</u></div>
          <div className="ot-em-row ot-em-subj"><span className="ot-em-line ot-em-l1">Quick question on how you onboard</span></div>
          <div className="ot-em-body">
            <span className="ot-em-line ot-em-l2">Hi Priya,</span>
            <span className="ot-em-line ot-em-l3">Saw your team opened a second site.</span>
            <span className="ot-em-line ot-em-l4">How do new hires get up to speed?</span>
          </div>
          <div className="ot-em-foot"><span className="ot-em-send">Send</span></div>
        </div>

        {[1, 2, 3].map((n) => (
          <div key={n} className={`ot-em-fly ot-em-f${n}`}>
            <div>
              <Envelope />
            </div>
          </div>
        ))}
        <div className="ot-em-veil" />
      </div>
    </div>
  );
}
