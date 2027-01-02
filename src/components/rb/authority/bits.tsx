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
    // the page itself comes first: no film is asked for before everything else is in, and then only one that is (nearly) on the screen
    const a = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); a.disconnect(); } }, { rootMargin: window.innerWidth < 700 ? "0px" : "120px" });
    const b = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.15 });
    const start = () => a.observe(el); b.observe(el);
    if (document.readyState === "complete") start(); else window.addEventListener("load", start, { once: true });
    return () => { a.disconnect(); b.disconnect(); window.removeEventListener("load", start); };
  }, []);
  // the button bottom left holds every film still (kit: Still)
  const [still, setStill] = useState(false);
  useEffect(() => { const hear = () => setStill(document.documentElement.dataset.still === "1"); hear(); window.addEventListener("rb-still", hear); return () => window.removeEventListener("rb-still", hear); }, []);
  useEffect(() => { const el = v.current; if (!el || !near) return; if (seen && !hold && !still) el.play().catch(() => {}); else el.pause(); }, [near, seen, hold, still]);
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
/** A truck in the snow, for the made up founders. */
export const Truck = () => (
  <svg className="rh-truck" viewBox="0 14 400 176" role="img" aria-label="A delivery truck on a snowy road at night">
    <rect width="400" height="200" fill="#22384C" /><circle cx="330" cy="42" r="17" fill="#F4E3A4" /><path d="M0 128 70 84l58 40 66-52 76 56 50-30 80 40v40H0z" fill="#2F4D66" /><rect y="146" width="400" height="54" fill="#DCE5EA" /><rect y="160" width="400" height="26" fill="#3B3F46" />
    <g className="rh-road">{[0, 1, 2, 3, 4, 5, 6].map((k) => <rect key={k} x={k * 80} y="171" width="38" height="4" fill="#F4F1EA" />)}</g>
    <g className="rh-van"><rect x="96" y="88" width="132" height="76" rx="5" fill="#F4F1EA" /><rect x="96" y="118" width="132" height="12" fill="#C4161C" /><path d="M232 108h38l22 26v30h-60z" fill="#C4161C" /><path d="M242 116h24l14 18h-38z" fill="#BFE0EE" /><circle cx="130" cy="166" r="14" fill="#17171A" /><circle cx="130" cy="166" r="5" fill="#8b8576" /><circle cx="256" cy="166" r="14" fill="#17171A" /><circle cx="256" cy="166" r="5" fill="#8b8576" /><path d="M292 148 372 138v26l-80-6z" fill="#F4E3A4" opacity=".45" /></g>
    {[[40, 30], [90, 60], [150, 24], [205, 52], [262, 20], [372, 80], [22, 90], [300, 84]].map(([x, y], k) => <circle key={k} className="rh-snow" style={{ "--k": k } as CSSProperties} cx={x} cy={y} r="2.6" fill="#fff" />)}
  </svg>
);
