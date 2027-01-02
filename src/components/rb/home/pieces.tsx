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

/** A silent loop of a real film. Plays only on screen; with motion off it is the still. */
export function Loop({ name, label, play = true, eager }: { name: string; label: string; play?: boolean; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement | null>(null), [seen, setSeen] = useState(false);
  useEffect(() => { const v = ref.current; if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.2 }); io.observe(v); return () => io.disconnect(); }, []);
  useEffect(() => { const v = ref.current; if (!v) return; if (seen && play) v.play().catch(() => {}); else v.pause(); }, [seen, play]);
  return <video ref={ref} className="hm-loop" src={`/images/lab-media/${name}.mp4`} poster={`/images/lab-media/${name}.webp`} muted loop playsInline preload={eager ? "metadata" : "none"} aria-label={label} />;
}

/** The picture in the post: the number, and the gap it is about. */
export const Door = () => <div className="hm-door" aria-hidden="true"><p><b>1/8</b>of an inch. No more.</p><i /><u /></div>;

/** The top of the article. */
export const Cover = () => <div className="hm-cover"><h4>Will your fire doors pass?</h4></div>;

/* ---- small, for the openings and the six cards */
export const MailBit = ({ answer = true, booked }: { answer?: boolean; booked?: boolean }) => (
  <div className="hb hb-mail"><p className="hb-top"><App n="gmail" s={18} /><b>fire doors, site two</b></p>
    <p>Priya, your second site opens in March. Who signs off the fire doors?</p>
    {answer && <div className="hb-re"><Face name="Priya Raman" tone={3} s={28} /><p>Nobody yet! Can you?</p></div>}{booked && <p className="hb-bk"><App n="gcal" s={24} /><span><b>Call booked</b>Thursday, 2:30</span></p>}</div>
);
export const PostBit = () => (
  <div className="hb hb-post"><p className="hb-by"><You s={30} /><span><b>You</b>Founder</span><App n="linkedin" s={18} /></p>
    <p>Push two quarters into the gap of your fire door. If they fit, so does smoke.</p><Door /></div>
);
export const ArticleBit = () => (
  <div className="hb hb-art"><p className="hb-url"><i /><i /><i /><span>yourcompany.com</span></p><Cover /><p>Check them in ten minutes, before the inspector does.</p><ol><li>Let go. Does it close?</li><li>Two coins in the gap</li><li>Feel the seal</li></ol></div>
);
export const GptBit = ({ name = "Your company", src }: { name?: string; src?: boolean }) => (
  <div className="hb hb-gpt"><p className="hb-top"><App n="chatgpt" s={20} /><b>ChatGPT</b></p><p className="hb-q">Who checks fire doors in Ohio?</p><p className="hb-a"><mark>{name}</mark> does warehouses, and explains each step on its site.</p>{src && <p className="hb-src"><App n="google" s={16} />yourcompany.com</p>}</div>
);
export const FilmBit = ({ play, name = "circle-back" }: { play?: boolean; name?: string }) => <div className="hb hb-film"><Loop name={name} label="One of our films, playing" play={play} eager /></div>;
export const ToolBit = () => (
  <div className="hb hb-tool"><h4>Door check: 2 of 3</h4>{([["Closes by itself", 1], ["No gap over 1/8 inch", 0], ["Seal all the way round", 1]] as const).map(([t, y]) => <p key={t}><i className={y ? "y" : "n"}>{y ? <Tick s={12} /> : "!"}</i>{t}</p>)}<em>Send me the list</em></div>
);
