"use client";

import { useEffect, useRef, useState } from "react";
import { PENN_NOTES } from "@/lib/site-copy";

/**
 * Penn walks down the page with the visitor (Taha 2026-12-16: "a cool bot that's hanging around on the homepage,
 * going about different ways as you scroll down"). Each section carries data-penn="<key>"; when it reaches the
 * middle of the screen Penn changes mood, hops and shows that section's one line. Penn never offers a chat and is
 * always labelled as our AI assistant. He dozes off after 25 seconds without a scroll. Reduced motion: no hops.
 * The visitor can hide him; the choice is remembered for the visit only.
 */
export default function Penn() {
  const [key, setKey] = useState("hero");
  const [hop, setHop] = useState(0);
  const [sleepy, setSleepy] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [noteOpen, setNoteOpen] = useState(true);
  const [side, setSide] = useState<"right" | "left">("right");
  const idle = useRef<ReturnType<typeof setTimeout> | null>(null);
  const noteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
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
            if (prev !== k) {
              setHop((h) => h + 1);
              const side = (e.target as HTMLElement).dataset.pennSide;
              setSide(side === "left" ? "left" : "right");
            }
            return k;
          });
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));

    const wake = () => {
      setSleepy(false);
      if (idle.current) clearTimeout(idle.current);
      idle.current = setTimeout(() => setSleepy(true), 25000);
    };
    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("pointermove", wake, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", wake);
      window.removeEventListener("pointermove", wake);
      if (idle.current) clearTimeout(idle.current);
    };
  }, []);

  // On a phone the note shows for a few seconds after each change, then folds away so it never sits on the text.
  useEffect(() => {
    setNoteOpen(true);
    if (noteTimer.current) clearTimeout(noteTimer.current);
    if (window.matchMedia("(max-width: 640px)").matches) {
      noteTimer.current = setTimeout(() => setNoteOpen(false), 3500);
    }
  }, [key]);

  // In the hero the big felt Penn already waves from the team card, so the walking Penn joins after it.
  if (hidden || key === "hero") return null;
  const note = PENN_NOTES[key] ?? PENN_NOTES.hero;
  const mood = sleepy ? "sleeping" : note.mood;
  const line = sleepy ? "Still here when you are." : note.line;
  const left = side === "left";

  return (
    <aside
      aria-label="Penn, our AI assistant"
      className={`fixed bottom-4 z-40 flex items-end gap-3 transition-[left,right] duration-700 sm:bottom-6 ${
        left ? "left-4 flex-row-reverse sm:left-6" : "right-4 sm:right-6"
      }`}
    >
      {noteOpen && (
        <div className="slip relative mb-2 max-w-[250px] px-4 py-3 text-left" role="status" aria-live="polite">
          <p className="m-0 text-[14px] font-medium leading-snug text-[var(--ink)]">{line}</p>
          <p className="m-0 mt-1 text-[12px] text-[var(--ink3)]">Penn, our AI assistant</p>
          <button
            type="button"
            onClick={() => {
              setHidden(true);
              try {
                sessionStorage.setItem("penn-hidden", "1");
              } catch {}
            }}
            className="absolute -top-2 right-1 flex h-7 w-7 items-center justify-center rounded-full border border-[var(--line)] bg-white text-[var(--ink3)] hover:text-[var(--ink)]"
            aria-label="Hide Penn"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
      <button
        type="button"
        onClick={() => setNoteOpen((v) => !v)}
        className="shrink-0 rounded-full"
        aria-label={noteOpen ? "Fold Penn's note" : "Show Penn's note"}
      >
        <img
          key={hop}
          src={`/images/penn/face-${mood}.webp`}
          alt="Penn, a round red felt character"
          width={76}
          height={76}
          className="penn-hop h-[58px] w-[58px] rounded-full shadow-[0_10px_28px_rgba(21,18,15,.18)] sm:h-[76px] sm:w-[76px]"
        />
      </button>
    </aside>
  );
}
