"use client";

import { useEffect, useRef } from "react";
import "./tiles.css";

/**
 * Frame for one "One team" tile (prefix ot-). Server HTML = finished state with floating brand logos. After mount it adds
 * `ot-live` (unless reduced motion), a ResizeObserver sets --ot-s so the fixed 320x240 mock canvas scales to the frame,
 * and ONE shared IntersectionObserver toggles `ot-on` so loops (and the floating logos) only run while the tile is on screen.
 */
export type FloatLogo = { src: string; size?: number; l?: number | string; r?: number | string; t?: number | string; b?: number | string; delay?: number };

let io: IntersectionObserver | null = null;
function observer() {
  if (!io) io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("ot-on", e.isIntersecting)), { threshold: 0.25 });
  return io;
}

export default function TileStage({ logos = [], ratio = "4 / 3", children }: { logos?: FloatLogo[]; ratio?: string; children: React.ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const shot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const w = wrap.current, s = shot.current;
    if (!w || !s) return;
    const fit = () => s.style.setProperty("--ot-s", String(s.clientWidth / 320));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(s);
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) {
      w.classList.add("ot-live");
      observer().observe(w);
    }
    return () => {
      ro.disconnect();
      io?.unobserve(w);
    };
  }, []);
  return (
    <div ref={wrap} className="ot-wrap">
      <div ref={shot} className="shot ot-shot" style={{ aspectRatio: ratio }}>
        {children}
      </div>
      {logos.map((g, i) => (
        <span
          key={g.src}
          className={g.src.endsWith(".svg") ? "ot-fl ot-svg" : "ot-fl"}
          style={{ left: g.l, right: g.r, top: g.t, bottom: g.b, width: g.size ?? 34, height: g.size ?? 34, animationDelay: `${g.delay ?? i * -1.3}s` }}
          aria-hidden="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={g.src} alt="" width={g.size ?? 34} height={g.size ?? 34} loading="lazy" decoding="async" />
        </span>
      ))}
    </div>
  );
}
