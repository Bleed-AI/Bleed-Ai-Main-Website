"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Penn walks down the homepage with the visitor (Taha 2026-12-16: "a cool bot that's hanging around on the homepage";
 * 2026-12-17: "the pen thing was good ... could be a lot more lively", campaign-master direction-2026-12 DECISIONS #75).
 * Each homepage section is wrapped in data-penn="<key>". When a section reaches the middle of the screen Penn hops,
 * changes mood and types that section's line. Between changes he bobs, leans into the scroll, wiggles when hovered,
 * and dozes off after 25 seconds without a scroll. He is always labelled as our AI assistant and is never a chat
 * widget: nothing to type into. The visitor can hide him for the visit. Reduced motion: no bob, hop, lean or typing.
 */
const NOTES: Record<string, { mood: string; line: string }> = {
  hero: { mood: "waving", line: "Hi, I'm Penn, BleedAI's AI assistant. I'll walk down the page with you." },
  outcomes: { mood: "thinking", line: "Pick the problem you want gone first." },
  demos: { mood: "reading", line: "This is what the work looks like." },
  how: { mood: "happy", line: "Step one is free. Really." },
  plan: { mood: "proud", line: "Four services that work together, in one plan." },
  replies: { mood: "happy", line: "Real replies from real buyers." },
  testimonials: { mood: "proud", line: "Our clients, in their own words." },
  results: { mood: "reading", line: "Results from client campaigns." },
  founder: { mood: "waving", line: "That's Taha. He runs your call every month." },
  faq: { mood: "thinking", line: "Once you're a client, ask me anything at any hour. I pass the big things to the team." },
  close: { mood: "celebrating", line: "Tell us what to build. I'll be here." },
};

export default function PennGuide() {
  const [key, setKey] = useState("hero");
  const [hop, setHop] = useState(0);
  const [sleepy, setSleepy] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [typed, setTyped] = useState(0);
  const [lean, setLean] = useState(0);
  const [noteOpen, setNoteOpen] = useState(true);
  const idle = useRef<ReturnType<typeof setTimeout> | null>(null);
  const noteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const still = useRef(false);

  useEffect(() => {
    still.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      if (sessionStorage.getItem("penn-hidden") === "1") setHidden(true);
    } catch {}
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
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));

    // Lean into the scroll: a small tilt that follows scroll speed, then settles.
    let lastY = window.scrollY;
    let settle: ReturnType<typeof setTimeout> | null = null;
    const onScroll = () => {
      wake();
      if (still.current) return;
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      setLean(Math.max(-10, Math.min(10, dy * 0.35)));
      if (settle) clearTimeout(settle);
      settle = setTimeout(() => setLean(0), 160);
    };
    const wake = () => {
      setSleepy(false);
      if (idle.current) clearTimeout(idle.current);
      idle.current = setTimeout(() => setSleepy(true), 25000);
    };
    wake();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", wake, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", wake);
      if (idle.current) clearTimeout(idle.current);
      if (settle) clearTimeout(settle);
    };
  }, []);

  const note = NOTES[key] ?? NOTES.hero;
  const line = sleepy ? "Still here when you are." : note.line;

  // Type the line in, a few letters at a time. On a phone the note folds away after a few seconds so it never sits on the text.
  useEffect(() => {
    setNoteOpen(true);
    if (still.current) {
      setTyped(line.length);
    } else {
      setTyped(0);
      let n = 0;
      const t = setInterval(() => {
        n += 2;
        setTyped(Math.min(n, line.length));
        if (n >= line.length) clearInterval(t);
      }, 28);
      if (noteTimer.current) clearTimeout(noteTimer.current);
      if (window.matchMedia("(max-width: 640px)").matches) noteTimer.current = setTimeout(() => setNoteOpen(false), 4500);
      return () => clearInterval(t);
    }
  }, [line]);

  if (hidden) return null;
  const mood = sleepy ? "sleeping" : note.mood;

  return (
    <aside aria-label="Penn, our AI assistant" className="penn-guide fixed bottom-4 right-4 z-40 flex items-end gap-3 sm:bottom-6 sm:right-6">
      {noteOpen && (
        <div className="relative mb-3 max-w-[236px] rounded-2xl rounded-br-md border border-white/10 bg-[#f6f1e7] px-4 py-3 text-left shadow-[0_14px_40px_rgba(0,0,0,.45)] sm:max-w-[260px]">
          <p className="m-0 min-h-[2.6em] text-[14px] font-medium leading-snug text-[#1b1512]" role="status" aria-live="polite">
            <span aria-hidden="true">{line.slice(0, typed)}</span>
            <span className="sr-only">{line}</span>
          </p>
          <p className="m-0 mt-1 text-[11.5px] text-[#6d625a]">Penn, our AI assistant</p>
          <button
            type="button"
            onClick={() => {
              setHidden(true);
              try {
                sessionStorage.setItem("penn-hidden", "1");
              } catch {}
            }}
            className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border border-black/10 bg-white text-[#6d625a] shadow hover:text-[#1b1512]"
            aria-label="Hide Penn"
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" aria-hidden="true">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
      <button
        type="button"
        onClick={() => setNoteOpen((v) => !v)}
        className="penn-body relative shrink-0 rounded-full"
        aria-label={noteOpen ? "Fold Penn's note" : "Show Penn's note"}
        style={{ transform: `rotate(${lean}deg)` }}
      >
        <span className="penn-bob block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={hop}
            src={`/images/penn/face-${mood}.webp`}
            alt="Penn, a round red felt character"
            width={84}
            height={84}
            className="penn-hop h-[62px] w-[62px] rounded-full shadow-[0_12px_30px_rgba(0,0,0,.5)] ring-2 ring-[#B1130F]/60 sm:h-[84px] sm:w-[84px]"
          />
        </span>
        {sleepy && (
          <span aria-hidden="true" className="penn-zzz absolute -top-3 right-0 font-display text-[15px] font-bold text-[#f6f1e7]">
            z
          </span>
        )}
      </button>
    </aside>
  );
}
