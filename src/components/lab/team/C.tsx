"use client";
import { useEffect } from "react";
import { css, Scene, useSeen, reduced } from "../kit/kit";
import { FILMS as f, POSTS as p, type Piece } from "./made";
import "./C.css";

/** 3 AND 30. A poster: a red sheet with a white 3, and a 30 cut out of the white page, our real films playing through it.
 *  How the window works: the white layer carries black figures and is blended with "screen", so white stays white and black shows what is under it. */
const CELLS: Piece[] = [f[1], f[5], f[4], f[16], f[3], f[8], f[12], f[7], f[13], f[10], f[2], f[14], f[9], f[17], f[6], p[0], f[11], f[20], f[21], f[15], f[19], p[2], f[18], f[22]];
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
          <div className="teamC-cells">{CELLS.map((x, i) => (PLAY.has(i) && x.kind === "films" ? <video key={x.src} src={x.src.replace(".webp", ".mp4")} poster={x.src} muted loop playsInline preload="none" /> : <img key={x.src} src={x.src} alt="" loading="lazy" />))}</div>
          <b>30</b>
        </div>
        <p>jobs that<br />get done.</p>
      </div>
      <p className="teamC-cap k-cap">Inside the 30: films and posts from our own marketing. AI does most of the drafting, we decide what&apos;s worth making.</p>
    </Scene>
  );
}
