"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import InkName from "@/components/ink/InkName";
import { cleanName, drawn, layInk, tipAt, type Alphabet, type Ink } from "@/components/ink/ink";

const TIP = { x: 13, y: 13, w: 560 }; // where the marker tip sits in hand.webp

/** The label on the sample: the paper hand writes the visitor's own address on it as soon as they have typed one. */
export default function ForYou({ site }: { site: string }) {
  const [ink, setInk] = useState<Ink | null>(null);
  const letters = useRef<Alphabet>(undefined), box = useRef<HTMLDivElement>(null), hand = useRef<HTMLImageElement>(null), raf = useRef(0);
  const name = cleanName(site.trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/[/?#].*$/, "")).trim();

  useEffect(() => {
    if (!/^[^\s]+\.[^\s.]{2,}$/.test(name)) return setInk(null);
    let live = true;
    // wait for them to stop typing, so the hand writes once
    const t = setTimeout(async () => {
      try {
        letters.current ??= (await import("@/components/ink/alphabet.json")).default as unknown as Alphabet;
        if (live) setInk(layInk(name, letters.current));
      } catch { /* the label simply stays as it is */ }
    }, 650);
    return () => { live = false; clearTimeout(t); };
  }, [name]);

  const pose = useCallback((I: Ink, v: number) => {
    const el = box.current, h = hand.current, svg = el?.querySelector<SVGSVGElement>("svg.ink");
    if (!el || !h || !svg) return;
    const t = v * I.total;
    svg.querySelectorAll<SVGPathElement>("[data-s]").forEach((p) => {
      const d = drawn(I.strokes[Number(p.dataset.s)], t);
      p.style.opacity = d > 0.002 ? "1" : "0";
      p.style.strokeDashoffset = String(1 - d);
    });
    const w = svg.clientWidth, ht = svg.clientHeight, k = Math.min(w / (I.width + 80), ht / I.height), p = tipAt(I, t), f = h.offsetWidth / TIP.w;
    const x = svg.parentElement!.offsetLeft + (p.x + 40) * k, y = svg.parentElement!.offsetTop + (ht - I.height * k) / 2 + (p.y - I.top) * k - (p.down ? 0 : 5);
    h.style.transform = `translate(${x - TIP.x * f}px, ${y - TIP.y * f}px)`;
  }, []);

  useEffect(() => {
    if (!ink) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const h = hand.current;
    if (still || !h) return pose(ink, 1);
    const dur = Math.min(2600, 700 + ink.strokes.length * 55);
    let t0 = 0;
    h.dataset.on = "1";
    const step = (now: number) => {
      t0 ||= now;
      const v = Math.min(1, (now - t0) / dur);
      pose(ink, v);
      if (v < 1) raf.current = requestAnimationFrame(step);
      else h.dataset.on = "0";
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [ink, pose]);

  return (
    <div className="fb-for" ref={box}>
      <span>{ink ? "The next one is for" : "The next one is for you"}</span>
      {ink && <span className="fb-for-n" style={{ aspectRatio: `${ink.width + 80} / ${ink.height}` }}><InkName ink={ink} id="fb-ink" label={ink.text} /></span>}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={hand} className="fb-hand" data-on="0" src="/images/paper/hand.webp" alt="" width={560} height={578} />
    </div>
  );
}
