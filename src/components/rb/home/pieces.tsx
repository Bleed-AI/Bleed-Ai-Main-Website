"use client";
import { useEffect, useRef, useState } from "react";
import { App, Face, Tick } from "../kit";

/**
 * The finished things on the homepage. One story for the whole page: YOU run a company of five that checks fire doors in Ohio. Priya Raman (Norrland Foods) is the buyer.
 * Made up, and every room says "Example". The films are really ours. The door fact (a gap over about 1/8 inch is too wide; two quarters are 3.5 mm) is NFPA 80's.
 */
export const cls = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");

/** You, in somebody's inbox or feed. */
export const You = ({ s = 36 }: { s?: number }) => <span className="hm-you" style={{ width: s, height: s, fontSize: s * 0.34 }} aria-hidden="true">You</span>;

/**
 * A silent loop of a real film. Nothing is fetched before it is needed: the still when the card comes near, the film when it is on screen and allowed to play.
 * `big` is the full size one (the Authority room); everywhere else the small copies in lab-media/wall/ do. Motion off: only the still.
 */
export function Loop({ name, label, play = true, big }: { name: string; label: string; play?: boolean; big?: boolean }) {
  const ref = useRef<HTMLVideoElement | null>(null), [near, setNear] = useState(false), [seen, setSeen] = useState(false), [go, setGo] = useState(false), [still, setStill] = useState(false), base = `/images/lab-media/${big ? "" : "wall/"}${name}`;
  useEffect(() => { const hear = () => setStill(document.documentElement.dataset.still === "1"); hear(); window.addEventListener("rb-still", hear); return () => window.removeEventListener("rb-still", hear); }, []); // the page's "hold still" button
  useEffect(() => {
    const v = ref.current; if (!v) return; const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const a = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); a.disconnect(); } }, { rootMargin: "500px 0px" }); a.observe(v);
    const b = new IntersectionObserver(([e]) => setSeen(e.isIntersecting && !calm), { threshold: 0.35 }); b.observe(v);
    return () => { a.disconnect(); b.disconnect(); };
  }, []);
  const on = seen && play && !still;
  useEffect(() => { if (on) setGo(true); }, [on]);
  useEffect(() => { const v = ref.current; if (!v || !go) return; if (on) v.play().catch(() => {}); else v.pause(); }, [on, go]);
  return <video ref={ref} className="hm-loop" src={go ? `${base}.mp4` : undefined} poster={near ? `${base}.webp` : undefined} muted loop playsInline preload="none" aria-label={label} />;
}

/** The picture in the post: the number, and the gap it is about. */
export const Door = () => <div className="hm-door" aria-hidden="true"><p><b>1/8</b>of an inch. No more.</p><i /><u /></div>;

/** The top of the article. */
export const Cover = () => <div className="hm-cover"><span className="hb-h">Will your fire doors pass?</span></div>;

/* ---- small, for the openings and the six cards */
export const MailBit = ({ answer = true, booked }: { answer?: boolean; booked?: boolean }) => (
  <div className="hb hb-mail"><p className="hb-top"><App n="gmail" s={18} /><b>fire doors, site two</b></p>
    <p>Priya, your second site opens in March. Who signs off the fire doors?</p>
    {answer && <div className="hb-re"><Face name="Priya Raman" tone={3} s={28} /><p>Nobody yet! Can you?</p></div>}{booked && <p className="hb-bk"><Tick s={20} /><span><b>Thursday at 2:30</b>She said yes to a call</span></p>}</div>
);
export const PostBit = () => (
  <div className="hb hb-post"><p className="hb-by"><You s={30} /><span><b>You</b>Founder</span><App n="linkedin" s={18} /></p>
    <p>Two quarters fit in the gap of your fire door? So does smoke.</p><Door /></div>
);
export const ArticleBit = () => (
  <div className="hb hb-art"><p className="hb-url"><i /><i /><i /><span>yourcompany.com</span></p><Cover /><ol><li>Let go. Does it close?</li><li>Coins in the gap</li><li>Feel the seal</li></ol></div>
);
export const GptBit = ({ name = "Your company", src }: { name?: string; src?: boolean }) => (
  <div className="hb hb-gpt"><p className="hb-top"><App n="chatgpt" s={20} /><b>ChatGPT</b></p><p className="hb-q">Who checks fire doors in Ohio?</p><p className="hb-a"><mark>{name}</mark> does warehouses, and explains each step on its site.</p>{src && <p className="hb-src"><App n="google" s={16} />yourcompany.com</p>}</div>
);
export const FilmBit = ({ play, name = "circle-back" }: { play?: boolean; name?: string }) => <div className="hb hb-film"><Loop name={name} label="One of our films, playing" play={play} /></div>;
export const ToolBit = () => (
  <div className="hb hb-tool"><span className="hb-h">Door check: 2 of 3</span>{([["Closes by itself", 1], ["No gap over 1/8 inch", 0], ["Seal all the way round", 1]] as const).map(([t, y]) => <p key={t}><i className={y ? "y" : "n"}>{y ? <Tick s={12} /> : "!"}</i>{t}</p>)}<em>Send me the list</em></div>
);
