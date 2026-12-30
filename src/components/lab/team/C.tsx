"use client";
import { useEffect } from "react";
import { css, Scene, useSeen, reduced } from "../kit/kit";
import { FILMS, POSTS, type Piece } from "./made";
import "./C.css";

/** 3 AND 30. A poster: a red sheet with a white 3, and a 30 cut out of the white page, our real films playing through it.
 *  How the window works: the white layer carries black figures and is blended with "screen", so white stays white and black shows what is under it. */
const CELLS: Piece[] = ["knock-a-song", "microsoft-share", "same-question-100", "in-real-life", "sunday-homepage", "ovens", "valid-left-2015", "thirty-six-pages", "forty-chairs", "brain-bleeds", "two-words", "per-meeting", "old-podcast", "whos-good", "credit-score", "p-night-shift", "fourteen-asleep", "one-in-thirteen", "circle-back", "knock-a-song", "whos-good", "p-no-reply", "one-in-thirteen", "meet-yours"]
  .map((n) => [...FILMS, ...POSTS].find((x) => x.src.endsWith(`/${n}.webp`))!);
const PLAY = new Set([1, 3, 4, 8, 11, 13, 17, 20]);
export default function TeamNumbers() {
  const { ref, seen } = useSeen<HTMLDivElement>("-5%");
  useEffect(() => { ref.current?.querySelectorAll("video").forEach((v) => { if (seen && !reduced()) v.play().catch(() => {}); else v.pause(); }); }, [seen, ref]);
  return (
    <Scene className="teamC" label="Three people, thirty jobs" at={0.2}>
      <h2 className="teamC-h">Three people you can call. Thirty jobs that get done.</h2>
      <div className="teamC-red" aria-hidden="true"><i className="k-red k-slide" style={css({ "--from": "-80px" })} /><b>3</b><p>people you<br />can call.</p></div>
      <div className="teamC-white" aria-hidden="true">
        <div className="teamC-win" ref={ref}>
          <div className="teamC-cells">{CELLS.map((x, i) => (PLAY.has(i) && x.kind === "films" ? <video key={i} src={x.src.replace(".webp", ".mp4")} poster={x.src} muted loop playsInline preload="none" /> : <img key={i} src={x.src} alt="" loading="lazy" />))}</div>
          <b>30</b>
        </div>
        <p>jobs that<br />get done.</p>
      </div>
      <p className="teamC-cap k-cap">Inside the 30: films and posts from our own marketing. AI does most of the drafting, we decide what’s worth making.</p>
    </Scene>
  );
}
