"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { FREE_BUILD } from "@/lib/offer";
import "./kit.css";

export const css = (o: Record<string, string | number>) => o as CSSProperties;
export const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A section of the lab. Plays its moves once, the first time it is well on screen; without script or with reduced motion it is simply there. */
export function Scene({ room, className = "", at = 0.25, id, label, children }: { room?: "ink" | "paperroom" | "redroom"; className?: string; at?: number; id?: string; label?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement | null>(null), [go, setGo] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el || reduced() || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); io.disconnect(); } }, { rootMargin: `0px 0px -${Math.round(at * 100)}% 0px` });
    io.observe(el); return () => io.disconnect();
  }, [at]);
  return <section ref={ref} id={id} aria-label={label} className={`k ${room ? `k-${room}` : ""} ${go ? "k-go" : ""} ${className}`}>{children}</section>;
}
/** True while the element is on screen: for loops, so nothing runs out of sight. */
export function useSeen<T extends HTMLElement>(margin = "0px") {
  const ref = useRef<T | null>(null), [seen, setSeen] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return; const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { rootMargin: margin }); io.observe(el); return () => io.disconnect(); }, [margin]);
  return { ref, seen };
}
export const FreeButton = ({ kind = "", children }: { kind?: "" | "is-ink" | "is-white" | "is-line"; children?: ReactNode }) => <a className={`k-btn ${kind}`} href={FREE_BUILD.href} data-penn-cta="">{children ?? FREE_BUILD.label}</a>;
export const Example = () => <span className="k-cap">Example</span>;

/** A muted film loop that plays only on screen and never with reduced motion. src without extension: <src>.mp4 and <src>.webp. */
export function Film({ src, label, className = "", play = true }: { src: string; label: string; className?: string; play?: boolean }) {
  const { ref, seen } = useSeen<HTMLVideoElement>("-10%");
  useEffect(() => { const v = ref.current; if (!v) return; if (seen && play && !reduced()) v.play().catch(() => {}); else v.pause(); }, [seen, play, ref]);
  return <video ref={ref} className={className} src={`${src}.mp4`} poster={`${src}.webp`} aria-label={label} muted loop playsInline preload="none" />;
}
