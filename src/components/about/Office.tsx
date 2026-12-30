"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Glyph from "@/components/sprint/home/Glyph";
import { Person, Say, type Look } from "@/components/sprint/home/kit";
import { SLIPS } from "./slips";
import "./about.css";

/**
 * The office from the inside, the same three people as in the building on the home page. Our AI fills the wall with work,
 * a slip lands in front of the visitor, and they take the fourth chair: send it, or bin it. Then they hear what we did.
 * People without an approved photo are always drawn like this, never an empty frame (campaign-master pages/ROUND-2.md).
 */
const TEAM: { name: string; look: Look }[] = [
  { name: "Taha", look: { hair: "short", top: "#C4161C" } },
  { name: "Sophiya", look: { hair: "bun", hairTone: "#5A3423", tone: "#C99F78", top: "#17171A" } },
  { name: "Shahwaiz", look: { hair: "curl", tone: "#8E6245", top: "#6A6558" } },
];
const SCREENS = ["list", "email", "chart", "article", "reply", "post", "aicheck", "animate", "page", "calc"];
type Fate = "bin" | "send";
/** Where the thrown paper balls lie: x, y, turn. The first ones are always there. */
const BALLS = [[4, -9, 0], [30, -13, 40], [58, -10, 80], [14, -30, 20], [44, -34, 130], [28, -52, 60], [-46, 74, 10], [-22, 82, 100], [70, -27, 30], [36, -68, 70], [56, -54, 15]];

export default function Office() {
  const room = useRef<HTMLDivElement>(null), slip = useRef<HTMLDivElement>(null), bin = useRef<HTMLDivElement>(null), out = useRef<HTMLDivElement>(null), next = useRef<HTMLButtonElement>(null);
  const [at, setAt] = useState(0);
  const [fly, setFly] = useState<Fate | null>(null);
  const [mine, setMine] = useState<Fate | null>(null);
  const [marks, setMarks] = useState<boolean[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  // The button that was pressed goes away, so the keyboard moves on to the next one. Never on arrival.
  const touched = useRef(false);
  useEffect(() => {
    if (!touched.current) return;
    (mine ? next.current : room.current?.querySelector<HTMLElement>("[data-first]"))?.focus({ preventScroll: true });
  }, [mine, at]);
  const s = SLIPS[at], over = at >= SLIPS.length;
  const same = !over && mine === s.fate;
  const good = marks.filter(Boolean).length;
  const thrown = SLIPS.slice(0, at + (mine ? 1 : 0)).filter((x) => x.fate === "bin").length;

  const sent = SLIPS.slice(0, at + (mine ? 1 : 0)).filter((x) => x.fate === "send").length;

  const decide = (f: Fate) => {
    if (fly || mine || over) return;
    touched.current = true;
    const done = () => {
      setFly(null);
      setMine(f);
      setMarks((m) => [...m, f === SLIPS[at].fate]);
    };
    const a = slip.current?.getBoundingClientRect(), b = (f === "bin" ? bin : out).current?.getBoundingClientRect();
    if (!a || !b || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return done();
    slip.current!.style.setProperty("--tx", `${b.left + b.width / 2 - a.left - a.width / 2}px`);
    slip.current!.style.setProperty("--ty", `${b.top + (f === "bin" ? 0 : b.height / 2) - a.top - a.height / 2}px`);
    setFly(f);
    timer.current = setTimeout(done, 620);
  };
  const go = () => {
    setMine(null);
    setAt((n) => n + 1);
  };
  const again = () => {
    touched.current = true;
    setMarks([]);
    setMine(null);
    setAt(0);
  };

  return (
    <div className="of" ref={room}>
      <div className="of-wall" aria-hidden="true">
        {SCREENS.map((g, i) => <span key={g} className="of-screen" style={{ "--i": i } as CSSProperties}><Glyph id={g} /><i /></span>)}
      </div>

      <div className="of-play">
        <div className="of-tally" aria-hidden="true">{SLIPS.map((x, i) => <i key={x.text} className={marks[i] === undefined ? (i === at ? "is-now" : "") : marks[i] ? "is-same" : "is-not"} />)}</div>
        {over ? (
          <div className="of-slip is-end" role="status">
            <p className="of-from">You and us</p>
            <p className="of-text">{good} of {SLIPS.length} the same.</p>
            <p className="of-why">{good >= 4 ? "That chair is yours whenever you want it." : good >= 2 ? "We argue about these too." : "You'd have made our week a lot louder."} This is what the three of us do all day.</p>
            <div className="of-acts"><a href="/free-build/" className="pp-btn is-small" data-first="">See what we&apos;d make you</a><button type="button" className="pp-btn is-plain is-small" onClick={again}>Again</button></div>
          </div>
        ) : (
          <div className={`of-slip ${fly ? `is-${fly}` : ""} ${mine ? "is-told" : ""}`} ref={slip} key={at}>
            <p className="of-from">{s.from}</p>
            <p className={`of-text ${mine && s.fate === "bin" ? "is-cut" : ""}`}>{s.text}</p>
            {mine ? (
              <>
                <p className="of-why" role="status"><b>{s.fate === "bin" ? (same ? "We binned it too." : "We binned it.") : same ? "We sent it too." : "We sent it."}</b> {s.why}</p>
                <div className="of-acts"><button ref={next} type="button" className="pp-btn is-small" onClick={go}>{at + 1 < SLIPS.length ? "Next one" : "How did I do?"}</button></div>
              </>
            ) : (
              <div className="of-acts">
                <button type="button" className="pp-btn is-plain is-small" onClick={() => decide("send")} data-first="">Send it</button>
                <button type="button" className="pp-btn is-small" onClick={() => decide("bin")}>Bin it</button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="of-front" aria-hidden="true">
        <div className="of-out" ref={out}>{Array.from({ length: sent }, (_, i) => <i key={i} />)}<b>Out</b></div>
        {TEAM.map((p, i) => {
          const speaks = !!mine && !over && s.who === i;
          return (
            <div key={p.name} className="of-seat">
              {speaks && <Say red={same} tail="left">{s.fate === "bin" ? "Bin." : "Send."}</Say>}
              <Person {...p.look} legs={false} arms={(speaks && same) || (over && good >= 4) ? "up" : "desk"} face={mine && !same ? "wow" : mine || over ? "smile" : "calm"} />
              <span className="of-plate">{p.name}</span>
            </div>
          );
        })}
        <div className="of-seat is-you"><i className="of-chair" /><span className="of-plate">You</span></div>
        <div className="of-desk" />
        <div className="of-bin" ref={bin}>
          {BALLS.slice(0, 8 + thrown).map(([x, y, r], i) => <i key={i} className={i >= 8 ? "is-new" : ""} style={{ left: `${x}%`, top: `${y}%`, rotate: `${r}deg` }} />)}
          <svg viewBox="0 0 100 110"><path d="M6 14H94L84 108H16Z" fill="#3A3A42" /><path d="M2 8H98V18H2Z" fill="#55555F" /><path d="M22 28L27 98M42 28L44 98M60 28L58 98M79 28L74 98" stroke="#55555F" strokeWidth="4" /></svg>
        </div>
      </div>
    </div>
  );
}
