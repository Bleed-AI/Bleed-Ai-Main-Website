"use client";

import { useEffect, useState } from "react";
import { PENN_NOTES } from "@/lib/site-copy";

/**
 * Penn travels down the page with the visitor on wide screens (Taha 2026-12-16: "a cool bot that's hanging around on
 * the homepage, going about different ways as you scroll down"). He rides the left page margin, outside the text:
 * his height follows how far down the page you are, he hops and changes mood as each section (data-penn) arrives,
 * and his line for that section sits under him. No bubble, no close button, nothing to click: he is a character, not
 * a chat widget (round 1 and 2 judges). Below 1420px there is no margin, so PennBeat shows him inline instead.
 * Hidden in the hero and at the close, where the big felt Penn is already on the page. Reduced motion: no hop.
 */
export default function PennTravel() {
  const [key, setKey] = useState("hero");
  const [hop, setHop] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-penn]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const k = (e.target as HTMLElement).dataset.penn || "hero";
          setKey((prev) => {
            if (prev !== k) setHop((h) => h + 1);
            return k;
          });
        }
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const note = PENN_NOTES[key];
  const away = !note || key === "hero" || key === "close";
  const mood = note?.mood ?? "waving";
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed z-30 hidden w-[112px] flex-col items-center text-center transition-[opacity,top] duration-700 ease-out min-[1420px]:flex ${
        away ? "opacity-0" : "opacity-100"
      }`}
      style={{ left: "max(12px, calc((100vw - 1200px) / 2 - 116px))", top: `calc(${16 + progress * 52}vh)` }}
    >
      <img key={hop} src={`/images/penn/face-${mood}.webp`} alt="" width={108} height={108} className="penn-hop h-[108px] w-[108px]" />
      {note && !away && (
        <div className={`mt-2 ${key === "build" ? "rounded-lg bg-white px-2 py-1.5" : ""}`}>
          <p className="m-0 text-[12.5px] font-medium leading-snug text-[var(--ink)]">{note.line}</p>
          <p className="m-0 mt-1 text-[11.5px] text-[var(--ink3)]">Penn, our AI assistant</p>
        </div>
      )}
    </div>
  );
}
