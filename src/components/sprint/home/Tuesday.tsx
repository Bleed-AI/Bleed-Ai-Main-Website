"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useScene, You } from "./kit";

/**
 * The four ways, told as one buyer's Tuesday. Four different places, four different shapes, one moving moment each.
 * Everything here is an example day with a made-up buyer, and says so.
 */
const Brand = ({ src, alt }: { src: string; alt: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} alt={alt} width={22} height={22} loading="lazy" />
);

function Words({ t, way, title, line, href, link }: { t: string; way: string; title: string; line: ReactNode; href: string; link: string }) {
  return (
    <div className="sh-tw">
      <p className="sh-time"><b>{t}</b><span>{way}</span></p>
      <h3>{title}</h3>
      <p>{line}</p>
      <a className="pp-link" href={href}>{link}</a>
    </div>
  );
}

const JUNK = [["Growth Team", "10x your pipeline this quarter"], ["Mark S.", "Quick question"], ["Mark S.", "Re: Quick question"], ["SalesBoost", "Dana, are you the right person?"], ["Mark S.", "Just bumping this"], ["Webinar Desk", "Last chance to save your seat"]];
function Inbox() {
  const ref = useRef<HTMLDivElement>(null);
  const { step } = useScene(ref, [900, 450, 760, 1000]);
  return (
    <div ref={ref} className={`sh-inbox s${step}`} role="img" aria-label="An inbox. The junk slides off the table and one short, personal email stays open.">
      <div className="pp-win-bar"><i /><i /><i /><b>Dana&apos;s inbox</b><span className="pp-ex">Example</span></div>
      <div className="sh-rows">
        {JUNK.slice(0, 3).map((r, i) => <div key={i} className="sh-row junk" style={{ "--i": i } as React.CSSProperties}><b>{r[0]}</b><span>{r[1]}</span></div>)}
        <div className="sh-row mine">
          <b>Sam at <You /></b><span className="sh-subj">your phone at 5 past 6</span>
          <p>Hi Dana, I rang your Denton office after hours on Tuesday and got the voicemail. How many of those people call back the next day?</p>
          <p className="sh-ans">Honestly? No idea. Can you show me?</p>
        </div>
        {JUNK.slice(3).map((r, i) => <div key={i} className="sh-row junk" style={{ "--i": i + 3 } as React.CSSProperties}><b>{r[0]}</b><span>{r[1]}</span></div>)}
      </div>
    </div>
  );
}

function Feed() {
  const ref = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const { step, on, still } = useScene(ref, [500, 520, 520, 900]);
  useEffect(() => {
    const v = vid.current;
    if (!v || still) return;
    if (on && step >= 3) v.play().catch(() => {});
    else v.pause();
  }, [on, step, still]);
  return (
    <div ref={ref} className="sh-phone" role="img" aria-label="A phone. Dana scrolls past grey posts and stops at a founder's short animated film.">
      <div className="sh-screen">
        <div className="sh-feed" style={{ "--s": Math.min(step, 3) } as React.CSSProperties}>
          {[0, 1, 2].map((k) => <div key={k} className="sh-dull"><span><i /><u /></span><p /><p /><p />{k !== 1 && <em />}</div>)}
          <div className="sh-live">
            <span><i>S</i><b>Sam Ortiz<small>Founder at <You /></small></b></span>
            <p>Say no in March. Not in October.</p>
            <video ref={vid} src="/images/sprint-home/circle-back-loop.mp4" poster="/images/sprint-home/circle-back.webp" muted loop playsInline preload="none" width={576} height={720} />
            <div className="sh-acts"><u>Like</u><u>Comment</u><u>Send</u></div>
          </div>
        </div>
      </div>
      <span className={`sh-thumb ${step >= 3 ? "is-stop" : ""}`} aria-hidden="true" />
    </div>
  );
}

function Ask() {
  const ref = useRef<HTMLDivElement>(null);
  const { step } = useScene(ref, [100, 900, 150, 150, 500, 1000]);
  return (
    <div ref={ref} className={`sh-ask s${step}`} role="img" aria-label="Dana asks an AI assistant who to use. It lists three names, and the last one is yours.">
      <div className="sh-q"><span>Who should a 12 person clinic use to stop missing patient calls?</span></div>
      <div className="sh-a">
        <Brand src="/images/brand/chatgpt.png" alt="" />
        <div>
          <p>Three come up most for a clinic that size:</p>
          <ol><li><i style={{ width: "46%" }} /></li><li><i style={{ width: "58%" }} /></li><li className="is-you"><b><You /></b><span>for smaller clinics. They publish what a missed call costs.</span></li></ol>
        </div>
      </div>
      <div className="sh-four"><Brand src="/images/brand/chatgpt.png" alt="ChatGPT" /><Brand src="/images/brand/claude.png" alt="Claude" /><Brand src="/images/brand/perplexity.png" alt="Perplexity" /><Brand src="/images/brand/google.png" alt="Google" /><span>We ask all four, every month.</span><span className="pp-ex">Example</span></div>
    </div>
  );
}

function Site() {
  const ref = useRef<HTMLDivElement>(null);
  const { step } = useScene(ref, [800, 420, 420, 420, 900, 900]);
  const calls = [6, 9, 14, 19, 23][Math.min(step, 4)];
  return (
    <div ref={ref} className={`sh-site s${step}`} role="img" aria-label="Your page. Dana moves a slider, sees what missed calls cost her, and leaves her email.">
      <div className="pp-win-bar"><i /><i /><i /><b><You />, your page</b><span className="pp-ex">Example</span></div>
      <div className="sh-site-b">
        <h4>What do missed calls cost your clinic?</h4>
        <label><span>Missed calls a week</span><b>{calls}</b></label>
        <div className="sh-range"><i style={{ width: `${(calls / 30) * 100}%` }} /><u style={{ left: `${(calls / 30) * 100}%` }} /></div>
        <div className="sh-cost"><span>A month, if each one was a $140 visit</span><b>${(calls * 4 * 140).toLocaleString("en-US")}</b></div>
        <div className="sh-mail"><span>{step >= 5 ? "dana@northsideclinic.example" : "Send me the full sheet"}</span><em>{step >= 6 ? "Sent" : "Send"}</em></div>
      </div>
      <div className="sh-lead"><b>New lead</b>Dana Reyes, clinic manager, 23 missed calls a week</div>
    </div>
  );
}

export default function Tuesday() {
  return (
    <section id="services" className="pp-sec sh-tue">
      <div className="pp-in">
        <div className="sh-tue-head rv">
          <h2 className="pp-h2 sh-big2">At 9:04 on Tuesday, Dana has never heard of you</h2>
          <p className="pp-sub">She runs a clinic. By 3:12 she knows your name. One example day, and the four ways you get into it.</p>
        </div>
        <div className="sh-r r1"><Words t="9:04" way="Outbound" title="She answers an email." line="One of forty that morning, and the only one written for her." href="/outbound/" link="How we do outbound" /><Inbox /></div>
        <div className="sh-r r2"><Feed /><Words t="12:30" way="Authority and branding" title="She stops scrolling." line="Your founder has something to say, and it's worth lunch. Posts and films, for the founder and the company page." href="/linkedin-authority/" link="How we make you the known name" /></div>
        <div className="sh-r r3"><Words t="3:10" way="AI visibility" title="She asks ChatGPT, and there you are again." line="Nobody can promise what an assistant will say. We write the pages it reads, get you onto the sites it quotes, and check." href="/get-recommended-by-ai/" link="How AI picks its names" /><Ask /></div>
        <div className="sh-r r4"><Site /><Words t="3:12" way="Inbound" title="She gives you her email." line="Your page answered her question before it asked for anything." href="/inbound-engine/" link="How we turn visits into leads" /></div>
      </div>
    </section>
  );
}
