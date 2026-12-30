"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";

/* ---------- the visitor's own company name, typed once, used in every picture on the page. Stays in this browser tab. ---------- */
const Ctx = createContext<{ name: string; set: (s: string) => void }>({ name: "", set: () => {} });
const KEY = "sh-name";
export function NameProvider({ children }: { children: ReactNode }) {
  const [name, setName] = useState("");
  useEffect(() => {
    try {
      setName(sessionStorage.getItem(KEY) || "");
    } catch {}
  }, []);
  const set = useCallback((s: string) => {
    const v = s.replace(/\s+/g, " ").slice(0, 22);
    setName(v);
    try {
      sessionStorage.setItem(KEY, v);
    } catch {}
  }, []);
  return <Ctx.Provider value={{ name, set }}>{children}</Ctx.Provider>;
}
export function useName(fallback = "Your company") {
  const { name } = useContext(Ctx);
  return name.trim() || fallback;
}
export function You({ fallback = "Your company" }: { fallback?: string }) {
  return <>{useName(fallback)}</>;
}
export function NameField({ id, label, dark }: { id: string; label: string; dark?: boolean }) {
  const { name, set } = useContext(Ctx);
  return (
    <div className={`sh-name ${dark ? "is-dark" : ""}`}>
      <label htmlFor={id}>{label}</label>
      <input id={id} type="text" value={name} maxLength={22} placeholder="Your company" autoComplete="off" spellCheck={false} onChange={(e) => set(e.target.value)} />
    </div>
  );
}

/* ---------- one clock for every scene: steps forward while it is on screen, stops off screen, finished frame with reduced motion ---------- */
export function useScene<T extends HTMLElement>(ref: RefObject<T | null>, waits: number[], opts: { loop?: number; threshold?: number } = {}) {
  const last = waits.length;
  const [step, setStep] = useState(0);
  const [still, setStill] = useState(false);
  const seen = useRef(false);
  const [on, setOn] = useState(false);
  const { loop, threshold = 0.35 } = opts;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      setStep(last);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      seen.current = e.isIntersecting;
      setOn(e.isIntersecting);
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, last, threshold]);
  useEffect(() => {
    if (still || !on) return;
    if (step >= last && !loop) return;
    const t = setTimeout(() => setStep((s) => (s >= last ? 0 : s + 1)), step >= last ? loop : waits[step]);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on, step, still, last, loop]);
  return { step, setStep, still, on, done: step >= last };
}

export const css = (o: Record<string, string | number>) => o as CSSProperties;

/* ---------- paper people: the same cream paper as the hand, clothes in ink, red or grey ---------- */
export type Look = { hair?: "bun" | "short" | "bob" | "bald" | "curl" | "cap"; tone?: string; hairTone?: string; top?: string; arms?: "down" | "pull" | "point" | "up" | "desk"; face?: "calm" | "smile" | "wow" | "flat"; flip?: boolean; legs?: boolean };
const SKIN = "#EADBC3";
export function Person({ hair = "short", tone = SKIN, hairTone = "#17171A", top = "#17171A", arms = "down", face = "calm", flip, legs = true, className = "", style }: Look & { className?: string; style?: CSSProperties }) {
  const sleeve = { stroke: top, strokeWidth: 9, strokeLinecap: "round" as const, fill: "none" };
  const hand = (x: number, y: number) => <circle cx={x} cy={y} r="5.2" fill={tone} />;
  return (
    <svg className={`sh-person ${className}`} viewBox={legs ? "0 0 90 150" : "0 0 90 100"} aria-hidden="true" focusable="false" style={flip ? { ...style, scale: "-1 1" } : style}>
      {legs && (
        <g>
          <path d="M34 92L33 138L42 138L45 98L48 138L57 138L56 92Z" fill={top === "#17171A" ? "#6A6558" : "#17171A"} />
          <path d="M31 137h12v6H28c0-3 1-5 3-6ZM47 137h12c2 1 3 3 3 6H47Z" fill="#0E0E10" />
        </g>
      )}
      {(arms === "up" || arms === "pull") && <path d={arms === "up" ? "M30 60C22 50 20 40 18 30" : "M33 60C44 56 54 50 64 45"} {...sleeve} />}
      <path d="M29 56C31 50 38 48 45 48S59 50 61 56L63 100L27 101Z" fill={top} />
      <path d="M40 40h10v11c-2 3-8 3-10 0Z" fill={tone} style={{ filter: "brightness(.93)" }} />
      <path d="M45 10C56 10 62 18 61 28C60 39 53 45 45 45S30 39 29 28C28 18 34 10 45 10Z" fill={tone} />
      {hair === "short" && <path d="M28 27C26 12 36 5 46 6C58 6 64 14 62 26C59 21 55 18 50 18C42 19 34 18 31 21C30 23 29 25 28 27Z" fill={hairTone} />}
      {hair === "bun" && <path d="M28 28C26 14 35 7 41 7C39 0 51 -1 50 7C58 8 64 16 62 28C59 20 54 17 45 17S31 20 28 28Z" fill={hairTone} />}
      {hair === "bob" && <path d="M26 41C23 20 30 6 45 6S67 20 64 41L57 42C60 32 58 24 54 19C46 23 38 22 34 20C31 26 31 34 33 42Z" fill={hairTone} />}
      {hair === "curl" && <path d="M27 27C22 24 25 16 30 16C28 9 36 6 40 9C43 3 52 4 53 9C59 7 64 13 61 18C67 20 65 27 62 28C60 22 56 19 50 20C44 17 37 21 32 20C30 22 29 25 27 27Z" fill={hairTone} />}
      {hair === "cap" && <path d="M28 23C28 11 36 6 45 6S62 11 62 21L73 23C73 26 71 27 68 27L28 25Z" fill={hairTone} />}
      {face === "wow" ? (
        <g fill="#0E0E10"><g fill="#fff"><circle cx="39" cy="28" r="5.4" /><circle cx="52" cy="28" r="5.4" /></g><circle cx="40" cy="28" r="2.2" /><circle cx="53" cy="28" r="2.2" /><path d="M34.5 19.5q4.5-3 9 0M47.5 19.5q4.5-3 9 0" fill="none" stroke="#17171A" strokeWidth="1.7" strokeLinecap="round" /><ellipse cx="46" cy="38.4" rx="2.8" ry="3.2" /></g>
      ) : (
        <g fill="#0E0E10"><g fill="#fff"><circle cx="39" cy="28.5" r="4.8" /><circle cx="52" cy="28.5" r="4.8" /></g><circle cx="40" cy="28.7" r="2.1" /><circle cx="53" cy="28.7" r="2.1" /><path d="M35 21.6q4-2.5 8 0M48 21.6q4-2.5 8 0" fill="none" stroke="#17171A" strokeWidth="1.6" strokeLinecap="round" />
          <path d={face === "smile" ? "M40 35.5C43 39 48 39 51 35.5" : face === "flat" ? "M41 37H50" : "M42 36.6C44.5 38 47 38 49 36.6"} stroke="#0E0E10" strokeWidth="1.7" fill="none" strokeLinecap="round" />
        </g>
      )}
      {arms === "down" && <><path d="M31 60C27 70 27 80 28 88" {...sleeve} /><path d="M59 60C63 70 63 80 62 88" {...sleeve} />{hand(28, 92)}{hand(62, 92)}</>}
      {arms === "point" && <><path d="M31 60C27 70 27 80 28 88" {...sleeve} />{hand(28, 92)}<path d="M59 60C68 56 76 48 82 40" {...sleeve} />{hand(84, 37)}</>}
      {arms === "up" && <>{hand(17.5, 26)}<path d="M60 60C68 50 70 40 72 30" {...sleeve} />{hand(72.5, 26)}</>}
      {arms === "pull" && <>{hand(68, 43)}<path d="M57 62C64 60 70 57 76 53" {...sleeve} />{hand(80, 51)}</>}
      {arms === "desk" && <><path d="M31 60C27 70 32 78 42 80" {...sleeve} /><path d="M59 60C63 70 58 78 50 80" {...sleeve} />{hand(45, 81)}{hand(52, 81)}<path d="M25 68h40l2 24H23Z" fill="#CFC8B8" /><circle cx="45" cy="79" r="2.6" fill="#C4161C" /></>}
    </svg>
  );
}

/** A cut paper speech bubble. */
export function Say({ children, tail = "left", red, className = "", style }: { children: ReactNode; tail?: "left" | "right" | "none"; red?: boolean; className?: string; style?: CSSProperties }) {
  return <span className={`sh-say ${red ? "is-red" : ""} t-${tail} ${className}`} style={style}>{children}</span>;
}
