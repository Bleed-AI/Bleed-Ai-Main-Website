"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import c from "./FilmScreen.module.css";

/**
 * A short film on a pull-down screen, next to the page it was made from. While the film runs, the red line in the margin
 * follows it down the page; pressing a line jumps the film to that scene. Without scripts the film has its own controls and
 * the page reads as its text version.
 */
type Scene = { at: number; line: string; see: string };
const LENGTH = 25;
const SCENES: Scene[] = [
  { at: 0, line: "Outlook let in 89.8% at 58 words. At 173: 0%.", see: "The answer, straight away" },
  { at: 3.5, line: "Microsoft inbox rate by email length", see: "Six bars, 54 words to 173. At 84 it falls off a cliff" },
  { at: 11, line: "Google did not care", see: "Google at its worst length, next to Microsoft at 173 words" },
  { at: 16.5, line: "Over 30% on Outlook? Stay under 77 words.", see: "And count the signature and every follow-up too" },
  { at: 21, line: "Count your words first.", see: "Our name, and out" },
];
const clock = (s: number) => `0:${String(Math.floor(s)).padStart(2, "0")}`;

export default function FilmScreen({ src, poster }: { src: string; poster: string }) {
  const film = useRef<HTMLVideoElement>(null);
  const [t, setT] = useState(0);
  const [begun, setBegun] = useState(false);
  const [live, setLive] = useState(false);
  useEffect(() => setLive(true), []);
  const now = begun ? SCENES.reduce((k, s, i) => (t >= s.at ? i : k), 0) : -1;

  const playFrom = (at: number) => {
    const v = film.current;
    if (!v) return;
    setBegun(true);
    if (v.readyState >= 1) v.currentTime = at;
    else v.addEventListener("loadedmetadata", () => { v.currentTime = at; }, { once: true });
    v.play().catch(() => {});
    const r = v.getBoundingClientRect();
    if (r.top < 70) v.scrollIntoView({ block: "center" });
  };

  return (
    <figure className={c.fig}>
      <div className={c.sheet}>
        <p className={c.head}><b>The script</b><span>Five scenes, 25 seconds</span></p>
        <ol className={c.lines} id="film-script">
          {SCENES.map((s, i) => {
            const end = SCENES[i + 1]?.at ?? LENGTH;
            const done = now < 0 ? 0 : Math.max(0, Math.min(1, (t - s.at) / (end - s.at)));
            return (
              <li key={s.at} data-now={i === now} style={{ "--done": done } as CSSProperties}>
                <button type="button" onClick={() => playFrom(s.at)} aria-current={i === now ? "true" : undefined}>
                  <span className={c.time}><span className="sr-only">Play from </span>{clock(s.at)}</span>
                  <span className={c.line}>{s.line}<small>{s.see}</small></span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className={`${c.stand} rv`}>
        <span className={c.tube} aria-hidden="true" />
        <div className={c.drop}>
          <div className={c.screen}>
            <div className={c.film}>
              <video ref={film} src={src} poster={poster} width={1080} height={1080} controls={begun || !live} muted playsInline preload="none" aria-label="A 25 second film with no sound: how many of our test emails reached a Microsoft inbox, by length" aria-describedby="film-script"
                onPlay={() => setBegun(true)} onTimeUpdate={(e) => setT(e.currentTarget.currentTime)} />
              {live && !begun && (
                <button type="button" className={c.play} onClick={() => playFrom(0)}>
                  <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M12.4 7.8C19 11.6 26 15.6 32.6 20.3 26 24.4 19.2 28.6 12 32.4 12.6 24 12.1 16 12.4 7.8Z" /></svg>
                  <span>Play</span>
                </button>
              )}
            </div>
            <span className={c.bar} aria-hidden="true" />
            <span className={c.pull} aria-hidden="true" />
          </div>
        </div>
      </div>
      <figcaption className={`sv-src ${c.cap}`}>One of ours, made on 16 November 2026 from our own inbox test. It has no camera, no voice and no sound. This one is short: yours runs 10 to 12 minutes.</figcaption>
    </figure>
  );
}
