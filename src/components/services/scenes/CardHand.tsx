"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { TextLink } from "@/components/paper";
import c from "./CardHand.module.css";

/**
 * A seven slide carousel as a hand of paper cards. The top card flicks away and goes to the back: button, arrow keys, swipe or a tap.
 * Without scripts the cards lie next to each other in a row that scrolls.
 */
const LADDER: [words: number, inbox: string][] = [[54, "85.2%"], [58, "89.8%"], [77, "55.9%"], [84, "9.5%"], [153, "3.1%"], [173, "0.0%"]];
const CARDS: { look: "white" | "cream" | "red" | "ink"; body: ReactNode }[] = [
  { look: "white", body: <><p className={c.title}>Your cold email is probably <b>too long</b> for Outlook.</p><p className={c.low}>We measured it.</p></> },
  { look: "red", body: <><p className={c.num}>89.8%</p><p className={c.low}>of emails reached Microsoft inboxes at 58 words, against 0% at 173 words.</p></> },
  {
    look: "white",
    body: (
      <>
        <p className={c.head}>The full ladder (Microsoft inboxes)</p>
        <ul className={c.ladder}>{LADDER.map(([w, r]) => <li key={w}><i aria-hidden="true" style={{ "--w": r } as CSSProperties} /><span>{w} words</span><b>{r}</b></li>)}</ul>
      </>
    ),
  },
  { look: "cream", body: <><p className={c.head}>Google?</p><p className={c.num}>79.6% to 98.5%</p><p className={c.low}>inbox at every length. Only Microsoft punishes long emails.</p></> },
  { look: "white", body: <><p className={c.title}>It was <b>not</b> the words.</p><p className={c.low}>We stripped every salesy word and kept it at 153 words: 3%. We kept all of them at 54 words: 85%. Length was the switch.</p></> },
  { look: "cream", body: <><p className={c.head}>What we do now</p><ul className={c.todo}><li>Check how many of your leads are on Outlook</li><li>Over 30%? Keep every email under 77 words</li><li>Count the signature, it renders inside the body</li><li>Count every step, not just email 1</li></ul></> },
  { look: "ink", body: <><p className={c.title}>The full test, and the <b>checks we run</b> on every email.</p><p className={c.low}>Link in the post.</p></> },
];
const N = CARDS.length;

export default function CardHand() {
  const [top, setTop] = useState(0);
  const [move, setMove] = useState<{ card: number; to: "back" | "front"; side: number; n: number } | null>(null);
  const drag = useRef<{ x: number; dx: number; el: HTMLElement } | null>(null);
  const dragged = useRef(false);

  const next = (side = 1) => { setMove((m) => ({ card: top, to: "back", side, n: (m?.n ?? 0) + 1 })); setTop((top + 1) % N); };
  const prev = () => { const t = (top + N - 1) % N; setMove((m) => ({ card: t, to: "front", side: 1, n: (m?.n ?? 0) + 1 })); setTop(t); };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); next(); }
    if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
  };
  const down = (e: PointerEvent<HTMLLIElement>) => { if (e.button) return; drag.current = { x: e.clientX, dx: 0, el: e.currentTarget }; dragged.current = false; e.currentTarget.setPointerCapture(e.pointerId); };
  const moveTo = (e: PointerEvent) => {
    const d = drag.current; if (!d) return;
    d.dx = e.clientX - d.x; if (Math.abs(d.dx) > 6) dragged.current = true;
    d.el.style.setProperty("--dx", `${d.dx}px`); d.el.dataset.held = "";
  };
  const up = () => {
    const d = drag.current; if (!d) return; drag.current = null;
    delete d.el.dataset.held;
    if (Math.abs(d.dx) > 56) {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) d.el.style.setProperty("--dx", "0px"); // no flick, so nothing else resets it
      next(d.dx > 0 ? 1 : -1);
    } else { d.el.style.setProperty("--dx", "0px"); if (!dragged.current) next(); }
  };
  const cancel = () => { const d = drag.current; drag.current = null; if (d) { delete d.el.dataset.held; d.el.style.setProperty("--dx", "0px"); } };

  return (
    <figure className={c.fig}>
      <div className={c.hold} role="group" aria-roledescription="carousel" aria-label="The seven cards of the post. Use the left and right arrow keys." tabIndex={0} onKeyDown={onKey}>
        <ol className={c.deck} data-fresh={move ? undefined : ""}>
          {CARDS.map((k, i) => {
            const p = (i - top + N) % N, mine = move?.card === i ? move : null;
            return (
              <li key={i} className={c.card} data-look={k.look} data-top={p === 0 || undefined} data-move={mine ? `${mine.to}${mine.n % 2}` : undefined}
                style={{ "--p": p, "--z": N - p, "--side": mine?.side ?? 1 } as CSSProperties}
                {...(p === 0 ? { onPointerDown: down, onPointerMove: moveTo, onPointerUp: up, onPointerCancel: cancel } : {})}
                onAnimationEnd={(e) => e.currentTarget.style.setProperty("--dx", "0px")}>
                <div className={c.body}>{k.body}</div>
                <p className={c.foot}><span>Taha Anwar · Bleed AI</span><span>{i + 1} / {N}</span></p>
              </li>
            );
          })}
        </ol>
      </div>
      <figcaption className={c.cap}>
        <div className={c.turn}>
          <button type="button" onClick={prev} aria-label="Previous card"><svg viewBox="0 0 24 14" aria-hidden="true"><path d="M22.5 7.4C17 6.6 10 7.3 2 7M7.4 1.6C5.8 3.8 4 5.6 1.7 7 4 8.4 5.6 10.2 7.1 12.4" /></svg></button>
          <button type="button" onClick={() => next()} aria-label="Next card"><svg viewBox="0 0 24 14" aria-hidden="true"><path d="M1.5 7.4C7 6.6 14 7.3 22 7M16.6 1.6C18.2 3.8 20 5.6 22.3 7 20 8.4 18.4 10.2 16.9 12.4" /></svg></button>
          <span aria-live="polite">Card {top + 1} of {N}</span>
        </div>
        <p>Rebuilt from our post of 2 November 2026, a little shorter. <TextLink href="https://www.linkedin.com/posts/taha-outbound_your-cold-email-is-probably-too-long-for-activity-7523029411617583106-JMbo">See it on LinkedIn</TextLink></p>
      </figcaption>
    </figure>
  );
}
