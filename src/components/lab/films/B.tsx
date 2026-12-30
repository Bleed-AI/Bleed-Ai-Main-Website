"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import { css, reduced, Scene } from "../kit/kit";
import "./B.css";

/** SCRIPT TO SCREEN. The real script of "Let's circle back" beside the film; the line being said turns black. Press a line and the film goes there.
 *  Words, picture notes and seconds: campaign-master clients/bleedai/content/video/2026-12-25-circle-back (script.json, voice/captions.srt). */
const SCRIPT: { see: string; say: [number, string][] }[] = [
  { see: "Nadia left, Phil right, both smiling a bit too hard.", say: [[0.1, "This is what happens when two nice people can't say no."]] },
  { see: "A thick proposal slides over the tear in the table. She makes a face, then types with a smile.", say: [[3.1, "In March, Phil sends Nadia a proposal."], [5.8, "And she doesn't want it."], [7.1, "But he's so nice."], [8.4, "So she writes, love this, let's circle back after Easter."]] },
  { see: "A small rabbit still on the calendar.", say: [[12.1, "After Easter, he circles back."], [14, "She goes, so sorry, crazy month."], [16.05, "How's September?"]] },
  { see: "Phil is suddenly wearing a hat and there is sand on his floor. Nobody mentions it.", say: [[17.3, "September, she's just waiting on the budget."], [19.5, "There is no budget."]] },
];
/** Where the silent loop turns back: after page 1, on a phone after the lines that are shown there. */
const end = () => (typeof window !== "undefined" && window.matchMedia("(max-width:760px)").matches ? 11.9 : 20.9), FLAT = SCRIPT.flatMap((b) => b.say.map((s) => s[0]));
export default function FilmsB() {
  const v = useRef<HTMLVideoElement | null>(null), [t, setT] = useState(8.4), [sound, setSound] = useState(false), seen = useRef(false);
  useEffect(() => {
    const el = v.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { seen.current = e.isIntersecting; if (e.isIntersecting && !reduced()) el.play().catch(() => {}); else el.pause(); }, { threshold: 0.35 });
    io.observe(el); return () => io.disconnect();
  }, []);
  const tick = () => { const el = v.current; if (!el) return; if (!sound && el.currentTime > end()) el.currentTime = 0; setT(el.currentTime); };
  const jump = (s: number) => { const el = v.current; if (!el) return; el.currentTime = s; setT(s + 0.01); el.play().catch(() => {}); };
  const loud = () => { const el = v.current; if (!el) return; if (sound) { el.muted = true; setSound(false); if (el.currentTime > end()) el.currentTime = 0; } else { el.muted = false; el.currentTime = 0; setSound(true); el.play().catch(() => {}); } };
  const on = t > end() + 0.4 ? -1 : FLAT.reduce((a, s, i) => (t >= s ? i : a), 0);
  let n = -1;
  return (
    <Scene className="filB" label="From script to film">
      <div className="k-in">
        <h2 className="k-h2">You approve the words. <span className="k-soft">We do the rest.</span></h2>
        <div className="filB-table">
          <div className="k-sheet is-paper filB-page k-lay">
            <p className="filB-title"><b>Let&apos;s circle back</b><span>Script, page 1</span></p>
            {SCRIPT.map((b) => <div key={b.see} className="filB-beat"><p className="filB-see">{b.see}</p><p className="filB-say">{b.say.map(([s, w]) => { n += 1; const k = n; return <Fragment key={s}><button type="button" data-on={k === on || undefined} onClick={() => jump(s)}>{w}</button>{" "}</Fragment>; })}</p></div>)}
          </div>
          <div className="filB-film">
            <span className="k-red k-slide" aria-hidden="true" />
            <div className="k-lay" style={css({ "--i": 2 })}>
              <video ref={v} src="/images/lab-media/sound/circle-back.mp4#t=8.4" poster="/images/lab-media/line/circle-back.webp" muted playsInline preload="metadata" onTimeUpdate={tick} onEnded={() => { setSound(false); if (v.current) { v.current.muted = true; v.current.currentTime = 0; } }} aria-label="Our film Let's circle back, playing the script beside it" />
              <button type="button" className="k-btn is-white filB-sound" onClick={loud}>{sound ? "Sound off" : "Watch it with sound"}</button>
            </div>
          </div>
        </div>
      </div>
    </Scene>
  );
}
