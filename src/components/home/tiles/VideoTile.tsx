"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Video tile for "One team for all your needs": a real film we made (the "same question, 100 times" AI search study,
 * 16 s cut, muted loop) inside a small player frame. Fills its parent tile (the 4:3 .shot box). Autoplays muted, loops,
 * pauses off screen, and shows the poster only under reduced motion. Classes are prefixed ot-vd-.
 */
const BASE = "/images/home-tiles/video/same-question-100";
const LEN = 16;

export default function VideoTile() {
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const [still, setStill] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return;
    }
    const v = vid.current;
    const el = box.current;
    if (!v || !el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    const tick = () => {
      const t = v.currentTime;
      const d = v.duration || LEN;
      if (bar.current) bar.current.style.width = `${Math.min(100, (t / d) * 100)}%`;
      if (clock.current) clock.current.textContent = `0:${String(Math.floor(t)).padStart(2, "0")}`;
    };
    v.addEventListener("timeupdate", tick);
    return () => {
      io.disconnect();
      v.removeEventListener("timeupdate", tick);
    };
  }, []);

  return (
    <div ref={box} className="ot-vd-root" aria-label="A video we made: ChatGPT asked the same question 100 times">
      <style>{`
.ot-vd-root{position:absolute;inset:0;display:flex;flex-direction:column;background:#0E0E10;border-radius:8px;overflow:hidden}
.ot-vd-stage{position:relative;flex:1 1 auto;min-height:0;background:#0E0E10}
.ot-vd-media{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block}
.ot-vd-bar{flex:0 0 auto;display:flex;align-items:center;gap:9px;height:26px;padding:0 10px;background:#17171A;color:#EDEDF0;font:600 10px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.02em}
.ot-vd-ico{width:10px;height:10px;flex:0 0 10px;fill:#EDEDF0}
.ot-vd-track{position:relative;flex:1 1 auto;height:3px;border-radius:2px;background:rgba(255,255,255,.22);overflow:hidden}
.ot-vd-fill{position:absolute;left:0;top:0;bottom:0;width:0;background:#E53935;border-radius:2px}
.ot-vd-time{flex:0 0 auto;font-variant-numeric:tabular-nums;opacity:.85}
.ot-vd-mute{width:12px;height:12px;flex:0 0 12px;fill:none;stroke:#EDEDF0;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;opacity:.85}
.ot-vd-badge{position:absolute;left:8px;top:8px;padding:3px 7px;border-radius:999px;background:rgba(14,14,16,.7);color:#fff;font:600 9px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase}
      `}</style>
      <div className="ot-vd-stage">
        {still ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="ot-vd-media" src={`${BASE}-poster.jpg`} alt="A video we made: we asked ChatGPT the same question 100 times" />
        ) : (
          <video
            ref={vid}
            className="ot-vd-media"
            poster={`${BASE}-poster.jpg`}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            aria-hidden="true"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          >
            <source src={`${BASE}.webm`} type="video/webm" />
            <source src={`${BASE}.mp4`} type="video/mp4" />
          </video>
        )}
        <span className="ot-vd-badge">Our video</span>
      </div>
      <div className="ot-vd-bar" aria-hidden="true">
        <svg className="ot-vd-ico" viewBox="0 0 10 10">
          {playing ? <path d="M1.5 1h2.4v8H1.5zM6.1 1h2.4v8H6.1z" /> : <path d="M2 1l7 4-7 4z" />}
        </svg>
        <span className="ot-vd-track">
          <span ref={bar} className="ot-vd-fill" />
        </span>
        <span ref={clock} className="ot-vd-time">0:00</span>
        <svg className="ot-vd-mute" viewBox="0 0 12 12">
          <path d="M1.5 4.5h2l3-2.5v8l-3-2.5h-2z" />
          <path d="M8.5 4.5l2.5 3M11 4.5l-2.5 3" />
        </svg>
      </div>
    </div>
  );
}
