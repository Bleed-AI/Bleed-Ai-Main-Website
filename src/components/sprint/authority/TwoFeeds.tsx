"use client";
import { useEffect, useRef, useState } from "react";
import Film from "./Film";
import { calm } from "./hooks";

/**
 * Showpiece 1. A table torn down the middle, like the set of our film "Let's circle back": the founder's profile on one
 * side, the company page on the other, and a tear-off calendar on the seam. Each day one page of the calendar comes off
 * and one finished piece lands. The whole week stays readable without scripts and with reduced motion.
 */
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const STEP = 950;

const SLIDES = [
  { bg: "#C4161C", ink: "#fff", big: "Your cold email is probably too long for Outlook.", small: "" },
  { bg: "#F0D978", ink: "#0E0E10", big: "54 words", small: "85% reached the Microsoft inbox." },
  { bg: "#17171D", ink: "#fff", big: "84 words", small: "9.5% did. Same pitch." },
  { bg: "#8FB0BF", ink: "#0E0E10", big: "Gmail?", small: "No pattern with length." },
];

const LinkedIn = () => (
  <svg className="sa-in" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="4" fill="#0A66C2" /><path fill="#fff" d="M5.2 9.4h2.9v9.2H5.2zM6.65 4.9a1.65 1.65 0 1 1 0 3.3 1.65 1.65 0 0 1 0-3.3zM10 9.4h2.75v1.26h.04c.38-.7 1.32-1.48 2.72-1.48 2.9 0 3.44 1.84 3.44 4.28v5.14h-2.87v-4.56c0-1.08-.02-2.48-1.54-2.48-1.55 0-1.79 1.17-1.79 2.4v4.64H10z" /></svg>
);

function Who({ page }: { page?: boolean }) {
  return (
    <div className="sa-who">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={page ? "/favicon.png" : "/images/taha-headshot.jpg"} alt="" width={40} height={40} className={page ? "is-page" : ""} />
      <span><b>{page ? "BleedAI" : "Taha Anwar"}</b><small>{page ? "Company page" : "Founder, BleedAI"}</small></span>
    </div>
  );
}

function Slot({ day, now, kind, page, className = "", children }: { day: number; now: number; kind: string; page?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <li className={`sa-slot ${now >= day ? "is-in" : ""} ${className}`}>
      <span className="sa-slot-day" aria-hidden="true">{DAYS[day]}</span>
      <article className="sa-post">
        <header><Who page={page} /><span className="sa-kind">{DAYS[day]}, {kind}</span></header>
        {children}
      </article>
    </li>
  );
}

function Carousel({ run }: { run: boolean }) {
  const [i, setI] = useState(0);
  const touched = useRef(false);
  useEffect(() => {
    if (!run || calm()) return;
    const t = setInterval(() => { if (!touched.current) setI((x) => (x + 1) % SLIDES.length); }, 2600);
    return () => clearInterval(t);
  }, [run]);
  const go = (n: number) => { touched.current = true; setI((i + n + SLIDES.length) % SLIDES.length); };
  return (
    <div className="sa-car" role="group" aria-label="Carousel, four pages">
      <div className="sa-car-win">
        <div className="sa-car-row" style={{ transform: i === SLIDES.length - 1 ? `translateX(min(0px, calc(100% - ${SLIDES.length} * (var(--cw) + 8px) - 8px)))` : `translateX(calc(${-i} * (var(--cw) + 8px)))` }}>
          {SLIDES.map((s, n) => (
            <div key={s.big} className="sa-slide" style={{ background: s.bg, color: s.ink }} aria-hidden={n !== i}>
              <b>{s.big}</b>{s.small && <span>{s.small}</span>}
            </div>
          ))}
        </div>
      </div>
      <button type="button" className="sa-car-b is-prev" onClick={() => go(-1)} aria-label="Page before"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.6 4 7 10l5.6 6" /></svg></button>
      <button type="button" className="sa-car-b is-next" onClick={() => go(1)} aria-label="Next page"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.4 4 13 10l-5.6 6" /></svg></button>
    </div>
  );
}

export default function TwoFeeds() {
  const [now, setNow] = useState(1); // Monday and Tuesday are there on arrival
  const [run, setRun] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    if (calm() || !("IntersectionObserver" in window)) { setNow(4); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRun(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!run || now >= 4) return;
    const t = setTimeout(() => setNow((n) => n + 1), STEP);
    return () => clearTimeout(t);
  }, [run, now]);

  const pick = (d: number) => { setRun(false); setNow(d); };

  return (
    <div ref={stage} className="sa-stage" data-day={now}>
      <div className="sa-half is-you" aria-hidden="true" />
      <div className="sa-half is-co" aria-hidden="true" />
      <svg className="sa-seam" viewBox="0 0 40 1000" preserveAspectRatio="none" aria-hidden="true">
        <path className="f" d="M14 0 18 41 11 88 19 130 13 187 21 233 15 280 23 322 14 371 20 420 12 466 19 512 13 563 22 610 15 655 21 706 12 748 18 795 11 846 20 890 14 940 19 1000 34 1000 28 940 33 890 25 846 32 795 26 748 34 706 28 655 35 610 26 563 32 512 25 466 33 420 27 371 36 322 28 280 34 233 26 187 32 130 24 88 31 41 27 0Z" />
      </svg>

      <div className="sa-cal-col">
        <div className="sa-cal-stick">
          <div className="sa-cal" aria-hidden="true">
            <i className="sa-cal-tape" />
            {DAYS.map((d, i) => (
              <span key={d} className={`sa-leaf ${i < now ? "is-off" : ""}`} style={{ zIndex: 9 - i }}><em>This week</em><b>{d}</b></span>
            ))}
          </div>
          <div className="sa-days" role="group" aria-label="Pick a day of the week">
            {DAYS.map((d, i) => <button key={d} type="button" aria-label={`Show the week up to ${d}`} aria-pressed={i === now} className={i <= now ? "is-on" : ""} onClick={() => pick(i)}>{d[0]}</button>)}
          </div>
          <p className="sa-both"><span>Both</span><span>included.</span></p>
        </div>
      </div>

      <section className="sa-feed is-you" aria-label="The founder's profile">
        <h2 className="sa-feed-h"><LinkedIn />Your profile</h2>
        <ul>
          <Slot day={0} now={now} kind="a post">
            <p><strong>I&apos;m sad to say it: Upwork is dead for my company.</strong></p>
            <p className="sa-more">The score is still 100%. It&apos;s just not where our clients come from anymore.</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="sa-shot" src="/images/sprint-authority/upwork-post.webp" alt="Our public Upwork page: 100% Job Success, $400K+ earned" width={900} height={328} />
          </Slot>
          <Slot day={3} now={now} kind="a film" className="is-film">
            <p><strong>Phil sends Nadia a proposal in March. She doesn&apos;t want it, but he&apos;s so nice.</strong></p>
            <Film src="/images/sprint-authority/circle-back" label="Our film Let's circle back" hold={now < 3} />
          </Slot>
        </ul>
      </section>

      <section className="sa-feed is-co" aria-label="The company page">
        <h2 className="sa-feed-h"><LinkedIn />Your company page</h2>
        <ul>
          <Slot day={1} now={now} kind="a post" page>
            <p><strong>Every client we work with today came in through a cold email we sent.</strong></p>
            <p className="sa-more">It&apos;s the service we sell, so we try it on our own company first.</p>
            <div className="sa-re"><Who /><span>I&apos;m sad to say it: Upwork is dead for my company.</span></div>
          </Slot>
          <Slot day={2} now={now} kind="a carousel" page>
            <p><strong>We sent our own pitch at two lengths, from the same mailboxes.</strong></p>
            <Carousel run={now >= 2} />
          </Slot>
          <Slot day={4} now={now} kind="a post" page>
            <p><strong>If a sentence is only mostly true, the email doesn&apos;t go out.</strong></p>
            <p className="sa-more">In December that rule held back 68 emails.</p>
          </Slot>
        </ul>
      </section>
    </div>
  );
}
