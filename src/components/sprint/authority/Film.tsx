"use client";
import { useEffect, useRef, useState } from "react";
import { calm } from "./hooks";

/**
 * One of our own films, muted, playing in place. Nothing is downloaded until it is close to the screen, it stops when it
 * leaves, and there is always a button to stop it. With reduced motion only the first picture shows until somebody presses play.
 */
export default function Film({ src, label, hold = false, now = false, onTime, className = "" }: { src: string; label: string; hold?: boolean; /** somebody asked for it: load and play at once */ now?: boolean; onTime?: (t: number) => void; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [on, setOn] = useState(false);
  const stopped = useRef(false); // the visitor pressed stop
  const seen = useRef(false);

  useEffect(() => {
    const el = box.current;
    if (!el || !("IntersectionObserver" in window)) return;
    stopped.current = calm() && !now;
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setLoad(true); near.disconnect(); } }, { rootMargin: "300px" });
    const view = new IntersectionObserver(([e]) => {
      seen.current = e.isIntersecting;
      const v = vid.current;
      if (!v) return;
      if (e.isIntersecting && !stopped.current && !hold) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.35 });
    near.observe(el); view.observe(el);
    return () => { near.disconnect(); view.disconnect(); };
  }, [hold, now]);

  useEffect(() => {
    if (!now) return;
    stopped.current = false;
    setLoad(true);
  }, [now]);

  useEffect(() => {
    if (load && !hold && seen.current && !stopped.current) vid.current?.play().catch(() => {});
  }, [load, hold]);

  const toggle = () => {
    const v = vid.current;
    if (!v) return;
    setLoad(true);
    if (v.paused) { stopped.current = false; v.play().catch(() => {}); } else { stopped.current = true; v.pause(); }
  };

  return (
    <div ref={box} className={`sa-film ${className}`}>
      <video
        ref={vid} muted loop playsInline preload={load ? "auto" : "none"} poster={`${src}.jpg`} src={load ? `${src}.mp4` : undefined}
        width={600} height={750} aria-label={label}
        onClick={toggle} onPlay={() => setOn(true)} onPause={() => setOn(false)}
        onTimeUpdate={onTime ? (e) => onTime(e.currentTarget.currentTime) : undefined}
      />
      <button type="button" className="sa-film-btn" onClick={toggle} aria-label={`${on ? "Stop" : "Play"}: ${label}`}>
        <svg viewBox="0 0 20 20" aria-hidden="true">{on ? <path d="M5.5 4h3v12h-3zM11.5 4h3v12h-3z" /> : <path d="M6 3.6 16.2 10 6 16.4z" />}</svg>
      </button>
    </div>
  );
}
