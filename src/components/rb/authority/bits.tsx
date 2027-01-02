"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { App } from "../kit";
import { IMG } from "./paths";

/* Small parts of the authority page. Every picture, post and film in them is ours and real, unless the room says "Example". */
const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");

/**
 * A silent film that plays by itself while it is on screen. Nothing loads until it is close, the first picture is there from the start, and
 * with motion switched off it stays on that picture.
 */
export function Clip({ src, poster, w, h, label, className, hold }: { src: string; poster: string; w: number; h: number; label: string; className?: string; hold?: boolean }) {
  const v = useRef<HTMLVideoElement>(null); const [near, setNear] = useState(false), [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = v.current; if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const a = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); a.disconnect(); } }, { rootMargin: "350px" });
    const b = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.15 });
    a.observe(el); b.observe(el); return () => { a.disconnect(); b.disconnect(); };
  }, []);
  useEffect(() => { const el = v.current; if (!el || !near) return; if (seen && !hold) el.play().catch(() => {}); else el.pause(); }, [near, seen, hold]);
  return <video ref={v} className={cx("ra-clip", className)} muted loop playsInline preload="none" poster={poster} src={near ? src : undefined} width={w} height={h} aria-label={label} />;
}

/** The sound of somebody talking. The bars keep their shape, they only breathe while it is their turn. */
const BARS = [5, 9, 14, 22, 12, 7, 17, 27, 20, 11, 6, 13, 24, 30, 18, 9, 15, 21, 11, 6, 10, 19, 26, 16, 8, 12, 20, 14, 7, 5];
export const Wave = ({ on, n = 30 }: { on?: boolean; n?: number }) => <span className={cx("ra-wave", on && "is-on")} aria-hidden="true">{BARS.slice(0, n).map((h, k) => <i key={k} style={{ "--h": `${h}px`, "--k": k } as CSSProperties} />)}</span>;

const I = { like: "M7 10v10H3V10zm0 0 4-8c1.6 0 2.5 1 2.5 2.6V8h5.3c1.3 0 2.2 1.1 2 2.4l-1.4 7.8c-.2 1-1 1.8-2.1 1.8H7", comment: "M4 5h16v11H10l-5 4v-4H4z", repost: "M6 8h10l-3-3m5 11H8l3 3M6 8v6m12-4v6", send: "M21 3 3 10l7 3 3 7zM10 13l5-5" };
export const Acts = () => <div className="ra-acts" aria-hidden="true">{(Object.keys(I) as (keyof typeof I)[]).map((k) => <span key={k}><svg viewBox="0 0 24 24"><path d={I[k]} /></svg>{{ like: "Like", comment: "Comment", repost: "Repost", send: "Send" }[k]}</span>)}</div>;

/** Who is talking. `page` is our company page. */
export function Who({ name = "Taha Anwar", role = "Founder, BleedAI", when, page, face, s = 42 }: { name?: string; role?: string; when?: string; page?: boolean; face?: ReactNode; s?: number }) {
  return (
    <div className="ra-who">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {face ?? <img src={page ? "/favicon.png" : "/images/taha-headshot.jpg"} alt="" width={s} height={s} className={page ? "is-page" : ""} loading="lazy" />}
      <span><b>{page ? "BleedAI" : name}</b><small>{[page ? "Company page" : role, when].filter(Boolean).join(", ")}</small></span>
    </div>
  );
}
/** A LinkedIn post. */
export function Post({ children, img, h = 900, when, page, who, acts = true, className, media }: { children: ReactNode; img?: string; h?: number; when?: string; page?: boolean; who?: ReactNode; acts?: boolean; className?: string; media?: ReactNode }) {
  return (
    <div className={cx("ra-post", className)}>
      <div className="ra-ptop">{who ?? <Who when={when} page={page} />}<App n="linkedin" s={20} /></div>
      <div className="ra-ptext">{children}</div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {img && <img className="ra-pimg" src={`${IMG}/post-${img}.webp`} width={720} height={h} alt="" loading="lazy" decoding="async" />}
      {media}
      {acts && <Acts />}
    </div>
  );
}
