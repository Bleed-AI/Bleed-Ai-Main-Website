"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Penn walks down the homepage with the visitor (Taha 2026-12-16: "a cool bot that's hanging around on the homepage";
 * 2026-12-17: "the pen thing was good ... could be a lot more lively", campaign-master direction-2026-12 DECISIONS #75).
 * Each homepage section is wrapped in data-penn="<key>". When a section reaches the middle of the screen Penn hops,
 * changes mood and types that section's line. He is always labelled as our AI assistant and is never a chat widget:
 * nothing to type into. The visitor can hide him for the visit.
 *
 * 2026-12-18 (Sophiya's pass, campaign-master direction-2026-12/website-18dec-motion/DESIGN-PLAN.md): Penn is cut out of
 * his cream disc and stands on a ground shadow. GSAP (loaded after the page is idle, never blocking first paint) runs
 * him: blinks, breathes, squash-and-stretch hops, leans into the scroll, turns toward the pointer, jumps when hovered,
 * and waves toward the free build button (any element with data-penn-cta) when a visitor reaches for it.
 * Reduced motion: no GSAP at all; he still changes mood and line.
 */
const NOTES: Record<string, { mood: string; line: string }> = {
  hero: { mood: "waving", line: "Hi, I'm Penn, BleedAI's AI assistant. I'll walk down the page with you." },
  outcomes: { mood: "thinking", line: "Pick the problem you want gone first." },
  demos: { mood: "reading", line: "This is what the work looks like." },
  how: { mood: "happy", line: "Step one is free. Really." },
  plan: { mood: "proud", line: "Four services, and the fourth one is on us." },
  replies: { mood: "happy", line: "Real replies from real buyers." },
  testimonials: { mood: "proud", line: "Our clients, in their own words." },
  results: { mood: "reading", line: "Results from client campaigns." },
  founder: { mood: "waving", line: "That's Taha. He runs your call every month." },
  faq: { mood: "thinking", line: "Once you're a client, ask me anything at any hour. I pass the big things to the team." },
  close: { mood: "celebrating", line: "Tell us what to build. I'll be here." },
};
const CTA_LINE = "This one's free. Tell us what to build.";

// Eyelid boxes [left, top, width, height] on the 256px picture, measured from each picture's eye pixels (18 Dec).
// Only the moods with open eyes blink; the others already have their eyes shut or half shut.
type Box = [number, number, number, number];
const LIDS: Record<string, [Box, Box]> = {
  waving: [[71, 115, 39, 33], [145, 115, 35, 33]],
  thinking: [[72, 114, 38, 36], [145, 113, 38, 32]],
  reading: [[72, 121, 37, 29], [145, 121, 35, 29]],
  neutral: [[71, 114, 39, 35], [144, 113, 38, 35]],
};
const pct = (v: number) => `${(v / 2.56).toFixed(2)}%`;

type Gsap = typeof import("gsap").gsap;

export default function PennGuide() {
  const [key, setKey] = useState("hero");
  const [sleepy, setSleepy] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [typed, setTyped] = useState(0);
  const [noteOpen, setNoteOpen] = useState(true);
  const [ctaWave, setCtaWave] = useState(false);
  const idle = useRef<ReturnType<typeof setTimeout> | null>(null);
  const noteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const still = useRef(true);
  const g = useRef<Gsap | null>(null);
  const body = useRef<HTMLButtonElement | null>(null);
  const rig = useRef<HTMLSpanElement | null>(null);
  const tilt = useRef<HTMLSpanElement | null>(null);
  const breath = useRef<HTMLSpanElement | null>(null);
  const shadow = useRef<HTMLSpanElement | null>(null);
  const lids = useRef<HTMLSpanElement | null>(null);
  const tiltTo = useRef<((v: number) => void) | null>(null);
  const lean = useRef({ scroll: 0, look: 0, point: 0 });
  const busy = useRef(false);
  const mounted = useRef(false);

  const note = NOTES[key] ?? NOTES.hero;
  const mood = sleepy ? "sleeping" : ctaWave ? "waving" : note.mood;
  const line = sleepy ? "Still here when you are." : ctaWave ? CTA_LINE : note.line;

  const applyTilt = () => {
    const l = lean.current;
    tiltTo.current?.(Math.max(-14, Math.min(14, l.scroll + l.look + l.point)));
  };

  /** Squash, rise, land, settle. `big` is the hover jump. */
  const hop = (big = false) => {
    const gs = g.current;
    if (!gs || !rig.current || busy.current) return;
    busy.current = true;
    const up = big ? -26 : -14;
    gs.timeline({ onComplete: () => { busy.current = false; } })
      .to(rig.current, { scaleY: 0.86, scaleX: 1.1, y: 0, duration: 0.09, ease: "power1.out" })
      .to(rig.current, { scaleY: 1.08, scaleX: 0.94, y: up, duration: 0.22, ease: "power2.out" })
      .to(shadow.current, { scale: 0.65, opacity: 0.35, duration: 0.22, ease: "power2.out" }, "<")
      .to(rig.current, { scaleY: 1, scaleX: 1, y: 0, duration: 0.2, ease: "power2.in" })
      .to(shadow.current, { scale: 1, opacity: 1, duration: 0.2, ease: "power2.in" }, "<")
      .to(rig.current, { scaleY: 0.93, scaleX: 1.05, duration: 0.07, ease: "power1.out" })
      .to(rig.current, { scaleY: 1, scaleX: 1, duration: 0.25, ease: "power2.out" });
  };

  /** Three rocks toward a side: -1 = toward something on his left. */
  const wave = (side = -1) => {
    const gs = g.current;
    if (!gs || !tilt.current) return;
    lean.current.point = side * 9;
    applyTilt();
    gs.timeline({ delay: 0.15 })
      .to(breath.current, { rotate: side * 12, duration: 0.16, ease: "sine.inOut" })
      .to(breath.current, { rotate: side * -4, duration: 0.16, ease: "sine.inOut" })
      .to(breath.current, { rotate: side * 12, duration: 0.16, ease: "sine.inOut" })
      .to(breath.current, { rotate: side * -4, duration: 0.16, ease: "sine.inOut" })
      .to(breath.current, { rotate: side * 10, duration: 0.16, ease: "sine.inOut" })
      .to(breath.current, { rotate: 0, duration: 0.3, ease: "power2.out" });
  };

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
          setKey((e.target as HTMLElement).dataset.penn || "hero");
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

    // Lean into the scroll: a tilt that follows scroll speed, then settles.
    let lastY = window.scrollY;
    let settle: ReturnType<typeof setTimeout> | null = null;
    const onScroll = () => {
      wake();
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      lean.current.scroll = Math.max(-9, Math.min(9, dy * 0.3));
      applyTilt();
      if (settle) clearTimeout(settle);
      settle = setTimeout(() => {
        lean.current.scroll = 0;
        applyTilt();
      }, 160);
    };
    // Turn toward the pointer, a little: he watches where you are on the page.
    const onMove = (e: PointerEvent) => {
      wake();
      if (!body.current || e.pointerType !== "mouse") return;
      const r = body.current.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      lean.current.look = Math.max(-6, Math.min(6, dx / 90));
      applyTilt();
    };
    // Wave toward the free build button when a visitor reaches for it (hover or keyboard focus), at most every 8s.
    let lastWave = 0;
    let waveOff: ReturnType<typeof setTimeout> | null = null;
    const onCta = (e: Event) => {
      const t = e.target as Element | null;
      const cta = t && t.closest ? t.closest("[data-penn-cta]") : null;
      if (!cta || !body.current || Date.now() - lastWave < 8000) return;
      lastWave = Date.now();
      const r = cta.getBoundingClientRect();
      const me = body.current.getBoundingClientRect();
      setCtaWave(true);
      wave(r.left + r.width / 2 < me.left ? -1 : 1);
      if (waveOff) clearTimeout(waveOff);
      waveOff = setTimeout(() => {
        setCtaWave(false);
        lean.current.point = 0;
        applyTilt();
      }, 4200);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onCta, { passive: true });
    document.addEventListener("focusin", onCta);

    // GSAP after the page is idle. Nothing here blocks the first paint.
    let blinkCall: { kill: () => void } | null = null;
    let breathTween: { kill: () => void } | null = null;
    let cancelled = false;
    const start = () => {
      if (still.current) return;
      import("gsap").then(({ gsap }) => {
        if (cancelled || !rig.current) return;
        g.current = gsap;
        gsap.set([rig.current, breath.current], { transformOrigin: "50% 100%" });
        gsap.set(tilt.current, { transformOrigin: "50% 90%" });
        tiltTo.current = gsap.quickTo(tilt.current, "rotate", { duration: 0.45, ease: "power3.out" });
        breathTween = gsap.to(breath.current, { scaleY: 1.035, scaleX: 0.985, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
        const blink = () => {
          const el = lids.current;
          if (el && el.dataset.open === "1") {
            const kids = el.children;
            const tl = gsap.timeline();
            tl.to(kids, { scaleY: 1, duration: 0.07, ease: "power1.in" }).to(kids, { scaleY: 0, duration: 0.09, ease: "power1.out", delay: 0.06 });
            if (Math.random() < 0.2) tl.to(kids, { scaleY: 1, duration: 0.07, delay: 0.08 }).to(kids, { scaleY: 0, duration: 0.09, delay: 0.05 });
          }
          blinkCall = gsap.delayedCall(gsap.utils.random(2.6, 5.5), blink);
        };
        blinkCall = gsap.delayedCall(1.2, blink);
        // First hello: a wave toward the page once he has loaded.
        gsap.delayedCall(0.6, () => wave(-1));
        gsap.delayedCall(1.6, () => {
          lean.current.point = 0;
          applyTilt();
        });
      });
    };
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(start, { timeout: 2500 });
    else setTimeout(start, 1200);

    return () => {
      cancelled = true;
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onCta);
      document.removeEventListener("focusin", onCta);
      if (idle.current) clearTimeout(idle.current);
      if (settle) clearTimeout(settle);
      if (waveOff) clearTimeout(waveOff);
      blinkCall?.kill();
      breathTween?.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // A hop every time the section (and so the mood) changes. Not on the first render.
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    hop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // Type the line in, a few letters at a time. On a phone the note folds away after a few seconds so it never sits on the text.
  useEffect(() => {
    // On a phone the first hello would sit on the hero's main button, so it stays folded until the visitor moves on.
    const phone = window.matchMedia("(max-width: 640px)").matches;
    if (phone && key === "hero" && !ctaWave && !sleepy) {
      setNoteOpen(false);
      return;
    }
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [line]);

  if (hidden) return null;
  const lidBoxes = LIDS[mood];

  return (
    <aside aria-label="Penn, our AI assistant" className="penn-guide fixed bottom-4 right-4 z-40 flex items-end gap-2 sm:bottom-6 sm:right-6">
      {noteOpen && (
        <div className="relative mb-6 max-w-[236px] rounded-2xl rounded-br-md border border-white/10 bg-[#f6f1e7] px-4 py-3 text-left shadow-[0_14px_40px_rgba(0,0,0,.45)] sm:max-w-[260px]">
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
        ref={body}
        type="button"
        onClick={() => setNoteOpen((v) => !v)}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") hop(true);
        }}
        className="penn-body relative block h-[70px] w-[70px] shrink-0 sm:h-[92px] sm:w-[92px]"
        aria-label={noteOpen ? "Fold Penn's note" : "Show Penn's note"}
      >
        <span ref={shadow} aria-hidden="true" className="penn-shadow absolute bottom-0 left-1/2 h-[9px] w-[62%] -translate-x-1/2 rounded-[50%]" />
        <span ref={rig} className="absolute inset-x-0 bottom-[3px] top-0 block will-change-transform">
          <span ref={tilt} className="block h-full w-full">
            <span ref={breath} className="relative block h-full w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/penn/cut-${mood}.webp`} alt="Penn, a round red felt character" width={92} height={92} className="penn-img block h-full w-full select-none" draggable={false} />
              <span ref={lids} aria-hidden="true" data-open={lidBoxes ? "1" : "0"} className="absolute inset-0">
                {(lidBoxes ?? []).map(([l, t, w, h], i) => (
                  <i key={`${mood}-${i}`} className="penn-lid absolute" style={{ left: pct(l), top: pct(t), width: pct(w), height: pct(h) }} />
                ))}
              </span>
            </span>
          </span>
        </span>
        {sleepy && (
          <span aria-hidden="true" className="penn-zzz absolute -top-2 right-1 font-display text-[15px] font-bold text-[#f6f1e7]">
            z
          </span>
        )}
      </button>
    </aside>
  );
}
