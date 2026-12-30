"use client";
import { useEffect, useRef, useState } from "react";
import { reduced } from "../kit/kit";
/** The one large picture of a first screen. Files: <src>-wide|tall.mp4 (a short film that plays once), -start.webp (its first frame, on screen at
 *  once) and -end.webp (its last frame: stays when the film is over, for less motion, and when a browser won't play). */
export default function Plate({ src, alt }: { src: string; alt: string }) {
  const [film, setFilm] = useState(""), [on, setOn] = useState<"start" | "film" | "end">("start"), v = useRef<HTMLVideoElement>(null), size = film.includes("-tall") ? "tall" : "wide";
  useEffect(() => { if (reduced()) return; setFilm(`${src}-${matchMedia("(max-width:760px)").matches ? "tall" : "wide"}`); }, [src]);
  useEffect(() => { if (film) v.current?.play().catch(() => setOn("end")); }, [film]);
  return (
    <div className="pl-pic">
      <picture>
        <source media="(max-width:760px) and (prefers-reduced-motion:reduce)" srcSet={`${src}-tall-end.webp`} /><source media="(prefers-reduced-motion:reduce)" srcSet={`${src}-wide-end.webp`} />
        <source media="(max-width:760px)" srcSet={`${src}-tall-start.webp`} /><img src={`${src}-wide-start.webp`} alt={alt} fetchPriority="high" />
      </picture>
      {film && <video ref={v} src={`${film}.mp4`} muted playsInline preload="auto" aria-hidden="true" onPlaying={() => setOn("film")} onEnded={() => setOn("end")} style={{ opacity: on === "start" ? 0 : 1 }} />}
      {film && on !== "start" && <img src={`${src}-${size}-end.webp`} alt="" style={{ opacity: on === "end" ? 1 : 0, transition: "opacity .3s linear" }} />}
    </div>
  );
}
