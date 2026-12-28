"use client";

import { useEffect, useRef, useState } from "react";
import PennFace, { type Mood } from "./PennFace";
import "./penn.css";

/**
 * Penn walks down the page with the visitor. Parts of a page carry data-penn="<key>"; when one reaches mid screen he hops and
 * changes mood, and in a few places he says one short line. He is always named as our AI assistant, has nothing to type
 * into, and can be sent away for the visit. He looks at the pointer, leans into the scroll, waves at the free build button
 * when someone reaches for it, and falls asleep when nothing happens. Poses are stepped like stop motion.
 * He keeps still and quiet beside client proof. He steps aside while the opening story plays. On phones he peeks in at the end only, and never opens a note himself.
 * The motion library loads after the page is idle. Reduced motion: he changes mood, nothing else.
 */
const NOTES: Record<string, { mood: Mood; line?: string }> = {
  hero: { mood: "waving" },
  written: { mood: "reading" },
  outcomes: { mood: "thinking" },
  testimonials: { mood: "proud" },
  how: { mood: "happy" },
  results: { mood: "reading" },
  founder: { mood: "waving", line: "That's Taha. He's the one you talk to on the call." },
  faq: { mood: "thinking" },
  close: { mood: "celebrating" },
};
const HELLO = "Hi, I'm Penn, BleedAI's AI assistant. I help the team research, write and answer replies.";
const CTA = "One finished piece of work, free.";
const STILL = new Set(["testimonials", "results"]);
type Gsap = typeof import("gsap").gsap;

export default function Penn() {
  const [here, setHere] = useState(false);
  const [key, setKey] = useState("hero");
  const [sleepy, setSleepy] = useState(false);
  const [cta, setCta] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [away, setAway] = useState(false);
  const box = useRef<HTMLDivElement | null>(null), rig = useRef<HTMLSpanElement | null>(null);
  const g = useRef<Gsap | null>(null), keyRef = useRef("hero"), busy = useRef(false), said = useRef(new Set<string>()), timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const n = NOTES[key] ?? NOTES.hero;
  const mood: Mood = sleepy ? "sleeping" : cta ? "waving" : n.mood;

  const say = (line: string | null, ms = 5200) => {
    if (timer.current) clearTimeout(timer.current);
    setNote(line);
    if (line) timer.current = setTimeout(function gone() { if (box.current?.matches(":hover, :focus-within")) timer.current = setTimeout(gone, 1200); else setNote(null); }, ms); // stays while somebody is on it
  };
  const hop = (up = 15) => {
    const gs = g.current, r = rig.current; if (!gs || !r || busy.current) return;
    busy.current = true;
    gs.timeline({ onComplete: () => { busy.current = false; } })
      .to(r, { scaleY: 0.86, scaleX: 1.1, duration: 0.083, ease: "steps(1)" })
      .to(r, { scaleY: 1.07, scaleX: 0.95, y: -up, duration: 0.25, ease: "steps(3)" })
      .to(r, { scaleY: 1, scaleX: 1, y: 0, duration: 0.167, ease: "steps(2)" })
      .to(r, { scaleY: 0.93, scaleX: 1.05, duration: 0.083, ease: "steps(1)" })
      .to(r, { scaleY: 1, scaleX: 1, duration: 0.167, ease: "steps(2)" });
  };

  // he comes when his picture is there: a face without a body is no welcome
  useEffect(() => {
    let off = false; const i = new Image(); i.src = "/images/paper/penn-flat.webp";
    const come = () => { if (off) return; try { setHere(sessionStorage.getItem("penn-hidden") !== "1"); } catch { setHere(true); } };
    if (i.complete && i.naturalWidth) come(); else i.onload = come;
    return () => { off = true; i.onload = null; };
  }, []);

  useEffect(() => {
    if (!here) return;
    const quiet = window.matchMedia("(prefers-reduced-motion: reduce)").matches, phone = window.matchMedia("(max-width: 1023px)").matches;
    const parts = Array.from(document.querySelectorAll<HTMLElement>("[data-penn]"));
    if (phone) setAway(true);
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      let k = (e.target as HTMLElement).dataset.penn!; if (k === "written" && window.scrollY < 120) k = "hero"; if (!e.isIntersecting || k === keyRef.current) return;
      keyRef.current = k; setKey(k); hop();
      const line = NOTES[k]?.line; if (line && window.innerWidth >= 1640 && !said.current.has(k)) { said.current.add(k); say(line); } else say(null);
      setAway(phone ? k !== "close" : k === "written");
    }), { rootMargin: "-45% 0px -45% 0px" });
    parts.forEach((p) => io.observe(p));

    let idle: ReturnType<typeof setTimeout>;
    const wake = () => { setSleepy(false); clearTimeout(idle); idle = setTimeout(() => { setSleepy(true); setNote(null); }, 26000); };
    wake();
    let lastY = window.scrollY, calm: ReturnType<typeof setTimeout>;
    const lean = (deg: number) => { if (rig.current && !quiet) rig.current.style.rotate = `${deg}deg`; };
    const onScroll = () => { wake(); if (keyRef.current === "hero" && window.scrollY > 160 && document.querySelector("[data-penn='written']")) { keyRef.current = "written"; setKey("written"); setAway(true); } const d = window.scrollY - lastY; lastY = window.scrollY; if (!STILL.has(keyRef.current)) lean(Math.round(Math.max(-7, Math.min(7, d * 0.16)))); clearTimeout(calm); calm = setTimeout(() => lean(0), 150); };
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      wake(); if (e.pointerType !== "mouse" || quiet || raf) return;
      raf = requestAnimationFrame(() => { raf = 0; const b = box.current?.getBoundingClientRect(); if (!b) return; const dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height / 2), L = Math.hypot(dx, dy) || 1, k = Math.min(1, L / 260); box.current!.style.setProperty("--px", `${((dx / L) * 24 * k).toFixed(1)}px`); box.current!.style.setProperty("--py", `${((dy / L) * 22 * k).toFixed(1)}px`); });
    };
    let last = 0, off: ReturnType<typeof setTimeout>;
    const onCta = (e: Event) => {
      const t = (e.target as Element | null)?.closest?.("[data-penn-cta]"); if (!t || phone || Date.now() - last < 9000) return;
      last = Date.now(); setCta(true); hop(9); say(CTA, 3600); clearTimeout(off); off = setTimeout(() => setCta(false), 3600);
    };
    window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onCta, { passive: true });
    let gone = false; const w = window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number };
    const load = () => { if (!quiet) import("gsap").then((m) => { if (!gone) g.current = m.gsap; }); };
    if (w.requestIdleCallback) w.requestIdleCallback(load, { timeout: 3000 }); else setTimeout(load, 1500);
    return () => { gone = true; io.disconnect(); window.removeEventListener("scroll", onScroll); window.removeEventListener("pointermove", onMove); document.removeEventListener("pointerover", onCta); [idle, calm, off].forEach(clearTimeout); if (timer.current) clearTimeout(timer.current); if (raf) cancelAnimationFrame(raf); if (g.current && rig.current) g.current.killTweensOf(rig.current); busy.current = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [here]);

  if (!here) return null;
  return (
    <aside ref={box} className="penn-dock" data-away={away ? "1" : "0"} aria-label="Penn, our AI assistant">
      {note && (
        <div className="penn-note">
          <p role="status">{note}</p>
          <button type="button" aria-label="Send Penn away" onClick={() => { setHere(false); try { sessionStorage.setItem("penn-hidden", "1"); } catch {} }}>
            <svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M4 4.3C8 8 12 12 16 15.8M15.8 4C12 8.2 8 12 4.2 16" /></svg>
          </button>
        </div>
      )}
      <button type="button" className="penn-btn" aria-label={note ? "Close Penn's note" : "Hear from Penn, our AI assistant"} onClick={() => { hop(18); say(note ? null : HELLO, 9000); }}>
        <span className="penn-shadow" aria-hidden="true" />
        <span ref={rig} className="penn-rig"><PennFace mood={mood} alt="" /></span>
      </button>
    </aside>
  );
}
