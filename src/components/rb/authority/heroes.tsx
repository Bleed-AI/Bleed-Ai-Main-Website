"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { CALL, START } from "../offers";
import { App, at, Face, Go, Quiet, Say, Tick, useLoop } from "../kit";
import { Clip, Post, Truck, Wave, Who } from "./bits";
import { IMG, LAB } from "./paths";

const NOTE = <>For companies of 2 to 25 people. {START.authority.note}</>;
const Ask = () => <><Go href={START.authority.href}>{START.authority.label}</Go><Quiet href={CALL.href}>{CALL.label}</Quiet></>;
const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");

/* ---------------------------------------------------------------- 1. one sentence, and everything it turns into
   The idea, the post (8 December), the film (28 December) and the comment (1 January) are ours and public. Only the buyer is made up. */
export function HeroSentence() {
  const { ref, i, go, calm } = useLoop(6, [2200, 2200, 2800, 2600, 2400, 5200], { rest: 5, loop: false });
  const st = (k: number) => cx("rh-p", `p${k + 1}`, !calm && (i === 5 ? "is-done" : k < i ? "is-done" : k === i ? "is-on" : "is-next"));
  const lab = (k: number, t: string) => <span className="k-blab"><i>{k + 1}</i>{t}</span>;
  return (
    <div ref={ref} className="rh-one">
      <div className="rh-say"><Say center title={<>Say it once.<br />Be known for it.</>} sub="You say clever things all day and post none of them. We turn them into LinkedIn posts, films and comments. Nothing goes out before you say yes." note={NOTE}><Ask /></Say></div>
      <button type="button" className={st(0)} onClick={() => go(0)}>{lab(0, "You say it")}<span className="rh-card rh-voice"><span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3.6 16.2 10 6 16.4z" /></svg><Wave on={!calm && i === 0} n={24} /><em>0:07</em></span><q>A follow-up has to bring something. Never just bump.</q></span></button>
      <button type="button" className={st(1)} onClick={() => go(1)}>{lab(1, "We write the post")}<Post who={<Who role="" when="8 December" s={36} />} img="bumping" acts={false}><p><b>“Just bumping this to the top of your inbox.”</b></p></Post></button>
      <button type="button" className={st(2)} onClick={() => go(2)}>{lab(2, "We draw the film")}<span className="rh-film"><Clip src={`${LAB}/line/circle-back.mp4`} poster={`${LAB}/line/circle-back.webp`} w={648} h={810} label="Our film about Phil, who keeps circling back" /></span></button>
      <button type="button" className={st(3)} onClick={() => go(3)}>{lab(3, "We comment where buyers read")}<span className="rh-card"><Who when="1 January" s={34} /><span className="rh-ctext">“Just bumping this” is blocked in our follow-ups, every one has to bring something the person didn’t have before.</span></span></button>
      <button type="button" className={st(4)} onClick={() => go(4)}>{lab(4, "A buyer knows your name")}<span className="rh-card rh-buyer"><Face name="Dana Whitlock" s={42} /><span><b>Dana Whitlock</b>“Aren’t you the ‘no bumping’ people?”</span><App n="linkedin" s={24} /></span></button>
      <p className="rh-true">The post, the film and the comment are real and ours. Dana is an example.</p>
    </div>
  );
}

/* ---------------------------------------------------------------- 2. four weeks in somebody's feed. Everybody in it is made up. */
const PRIYA = { name: "Priya Raman", role: "Founder, Norrland Foods", face: <Face name="Priya Raman" s={42} tone={4} /> };
const Other = ({ n, r, t, tone }: { n: string; r: string; t: string; tone: number }) => <Post acts={false} className="is-other" who={<Who name={n} role={r} face={<Face name={n} s={36} tone={tone} />} />}><p>{t}</p></Post>;
const WEEKS = [
  { w: "Week 1", think: "Ha. True.", does: "Scrolls on" },
  { w: "Week 2", think: "The truck lady again.", does: "Watches the film" },
  { w: "Week 3", think: "She knows her stuff.", does: "Reads her comment" },
  { w: "Week 4", think: "I know who to ask.", does: "Writes to her" },
];
export function HeroFeed() {
  const { ref, i, go, calm } = useLoop(4, [3600, 3800, 4200, 5600], { rest: 3, loop: false });
  const roll = useRef<HTMLDivElement>(null); const [y, setY] = useState(0);
  // the feed stops with the founder in the middle of the window, whatever the width of the screen does to the height of the posts
  useEffect(() => {
    const set = () => { const el = roll.current?.querySelector<HTMLElement>(`[data-w="${Math.min(i, 2)}"]`), box = roll.current?.parentElement; if (el && box) setY(Math.max(0, el.offsetTop - Math.max(10, (box.clientHeight - el.offsetHeight) / 2))); };
    set(); window.addEventListener("resize", set); return () => window.removeEventListener("resize", set);
  }, [i]);
  const mine = (k: number) => cx("rh-mine", i === k && "is-on");
  return (
    <div className="pp-in rh-two" ref={ref}>
      <div><Say title="Be the name they already know." sub="The LinkedIn post you never get round to? We write it. Short films and comments too. Nothing goes out before you say yes." note={NOTE}><Ask /></Say></div>
      <div className="rh-phone">
        <div className="rh-dana" key={i}><Face name="Dana Whitlock" s={54} /><p><b>{WEEKS[i].think}</b><span>Dana, a buyer. {WEEKS[i].does}.</span></p></div>
        <div className="rh-feed">
          <p className="rh-bar"><App n="linkedin" s={19} /><b>{i === 3 ? "Priya’s messages" : "Dana’s feed"}</b><span>{WEEKS[i].w}</span></p>
          <div className="rh-view">
            <div className={cx("rh-roll", i === 3 && "is-away")} ref={roll} style={{ transform: `translateY(${-y}px)` }}>
              <div data-w="0" className={mine(0)}><Post who={<Who {...PRIYA} />}><p className="is-big">Everyone asks me for a better price. Nobody asks what happens when the truck is late.</p></Post></div>
              <Other n="Tom Brandt" r="Kestrel Parts" tone={2} t="Our new forklift came with a horn that plays jazz. Nobody here asked for this." />
              <div data-w="1" className={mine(1)}><Post who={<Who {...PRIYA} />} media={<Truck />}><p>6 AM. Forty bakers waiting. One truck in the snow.</p></Post></div>
              <Other n="Marcus Oyelaran" r="Quillan Outdoor" tone={1} t="Stocktaking week. If you need me, I’m behind the boxes." />
              <div data-w="2" className={mine(2)}><Post who={<Who name="Ines Carvalho" role="Hollin Kitchens" face={<Face name="Ines Carvalho" s={42} tone={3} />} />}><p>Our supplier raised prices again. How do you compare them?</p><div className="rh-reply"><Face name="Priya Raman" s={34} tone={4} /><p><b>Priya Raman</b>Ask how many deliveries were late last year. If they have to look it up, keep looking.</p></div></Post></div>
              <Other n="Tom Brandt" r="Kestrel Parts" tone={2} t="Update on the forklift. We like the horn now." />
            </div>
            <div className={cx("rh-msg", i === 3 && "is-in")} aria-hidden={i !== 3}>
              <div><Face name="Dana Whitlock" s={46} /><p><b>Dana Whitlock</b><span>Runs operations, Brindlewood Pet Food</span></p></div>
              <p>Hi Priya, I keep reading your posts.</p><p>Our supplier was late again this morning. Do you deliver to Ohio?</p>
            </div>
          </div>
        </div>
        <ol className="rh-weeks">{WEEKS.map((w, k) => <li key={w.w} className={at(k, i)}><button type="button" aria-pressed={k === i} onClick={() => go(k)}><i>{k < i || calm ? <Tick s={14} /> : k + 1}</i>{w.w}</button></li>)}</ol>
        <p className="k-ex">Example. All the people in this feed are made up.</p>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 3. the film is the opening. The walls and the floor of its set go on to the edges of the screen. */
export function HeroFilm() {
  return (
    <div className="rh-set">
      <div className="rh-wall" aria-hidden="true" />
      <div className="rh-words">
        <h1><span>You talk.</span><span>We post.</span></h1>
        <div className="rh-panel"><p className="pp-sub">You run the company all day. We do the LinkedIn you never get to: posts, films like this one and comments. Nothing goes out before you say yes.</p><div className="k-acts"><Ask /></div><p className="k-note">{NOTE}</p></div>
      </div>
      <div className="rh-screen">
        <Clip className="is-wide" src={`${IMG}/open-wide.mp4`} poster={`${IMG}/open-wide.webp`} w={1280} h={720} label="Our film about two nice people who can’t say no. Phil sends a proposal, Nadia doesn’t want it, so she says: let’s circle back after Easter." />
        <Clip className="is-tall" src={`${IMG}/open-tall.mp4`} poster={`${IMG}/open-tall.webp`} w={720} h={900} label="Our film about two nice people who can’t say no" />
        <a className="rh-sound" href="#films"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" /></svg>One of ours. Hear it</a>
      </div>
    </div>
  );
}
