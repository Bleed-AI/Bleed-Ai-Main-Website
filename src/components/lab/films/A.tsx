"use client";
import { useEffect, useRef, useState } from "react";
import { Film, Scene, reduced } from "../kit/kit";
import "./A.css";

/** THE CINEMA. One film at a time, large, in a dark room; the next one waits at the edge. Status of each film: public/images/lab-media/README.md. */
const FILMS = [
  { id: "circle-back", name: "Let's circle back", line: "Two nice people. Nobody can say no." },
  { id: "just-say-ovens", name: "Just say ovens", line: "She fixes them. He never finds out." },
  { id: "forty-chairs", name: "Forty chairs", line: "She only wanted to buy something." },
  { id: "sunday-homepage", name: "Sunday, 11 pm", line: "He's rewriting his homepage. Again." },
  { id: "empty-hands", name: "If people followed up in real life", line: "Hi, just ringing this bell again." },
  { id: "said-at-dinner", name: "Said at dinner", line: "You can be the best and still be invisible." },
];
export default function FilmsA() {
  const track = useRef<HTMLUListElement | null>(null), [at, setAt] = useState(0), [loud, setLoud] = useState(-1);
  useEffect(() => {
    const t = track.current; if (!t) return;
    let raf = 0;
    const read = () => { raf = 0; const w = (t.children[1] as HTMLElement).offsetLeft - (t.children[0] as HTMLElement).offsetLeft; const end = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4; setAt(end ? FILMS.length - 1 : Math.min(FILMS.length - 1, Math.round(t.scrollLeft / w))); };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    t.addEventListener("scroll", on, { passive: true }); return () => { t.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => { setLoud((l) => (l !== -1 && l !== at ? -1 : l)); }, [at]);
  const go = (i: number) => { const t = track.current; if (!t) return; const n = (i + FILMS.length) % FILMS.length, el = t.children[n] as HTMLElement; t.scrollTo({ left: el.offsetLeft - (t.children[0] as HTMLElement).offsetLeft, behavior: reduced() ? "auto" : "smooth" }); };
  const f = FILMS[at];
  return (
    <Scene room="ink" className="filA" label="Our films">
      <div className="filA-grid">
        <div className="filA-text">
          <h2 className="k-h2">Nobody forwards a brochure.</h2>
          <p className="k-p">They forward the one that made them laugh at themselves. You approve the script, we make the film. These are ours.</p>
          <div className="filA-now" aria-live="polite"><p key={f.id} className="k-swap"><b>{f.name}</b>{f.line}</p></div>
          <div className="filA-do">
            <button type="button" className="k-btn is-white" onClick={() => setLoud(loud === at ? -1 : at)}>{loud === at ? "Stop" : "Play with sound"}</button>
            <button type="button" className="filA-arrow" aria-label="Previous film" onClick={() => go(at - 1)}><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M13.5 4 6.5 11l7 7" /></svg></button>
            <button type="button" className="filA-arrow" aria-label="Next film" onClick={() => go(at + 1)}><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="m8.5 4 7 7-7 7" /></svg></button>
          </div>
        </div>
        <ul className="filA-track" ref={track} tabIndex={0} aria-label="Films, scroll sideways">{FILMS.map((x, i) => (
          <li key={x.id} data-on={i === at || undefined} onClick={() => i !== at && go(i)}>
            {loud === i
              ? <video src={`/images/lab-media/sound/${x.id}.mp4`} poster={`/images/lab-media/${x.id}.webp`} controls autoPlay playsInline aria-label={x.name} onEnded={() => setLoud(-1)} />
              : <Film src={`/images/lab-media/${x.id}`} label={`${x.name}: ${x.line}`} play={i === at} />}
          </li>))}<li aria-hidden="true" className="filA-end" /></ul>
      </div>
    </Scene>
  );
}
