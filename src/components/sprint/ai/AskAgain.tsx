"use client";
// "Ask again": the 48 real answers behind /who-ai-names/managed-it-providers/, replayed one by one.
// Data: askAgain.json, made by build-data.cjs, which refuses to write if a total differs from the published page.
// Without JavaScript or with reduced motion the board shows the finished count of the first question.
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import data from "./askAgain.json";

const WHO: Record<string, [string, string]> = {
  chatgpt: ["ChatGPT", "/images/brand/chatgpt.png"],
  claude: ["Claude", "/images/brand/claude.png"],
  perplexity: ["Perplexity", "/images/brand/perplexity.png"],
  google: ["Google", "/images/brand/google.png"],
};
const PER = 12, ALL = data.asks.length;
const SHORT = ["Best in the US", "Best in Chicago", "Alongside our own IT person", "Switching provider"];
const VERDICT = [
  "Three names keep coming back. The rest come and go.",
  "Ask about one city and a local firm leads.",
  "Nobody owns this one yet. The top names are in half.",
  "One name was there all 12 times.",
];
const STAYS = 10; // named in 10 or more of the 12: gets the red strip in the count
const day = (d: string) => `${Number(d.slice(8))} December`;
const wait = 1050;

export default function AskAgain({ head, you }: { head: ReactNode; you: ReactNode }) {
  const [i, setI] = useState(PER - 1);
  const [rest, setRest] = useState(true); // the count after 12 asks
  const [playing, setPlaying] = useState(false);
  const [gap, setGap] = useState(false); // the short blank between two answers
  const [seenNow, setSeenNow] = useState(false); // on screen: it waits when it is not
  const [said, setSaid] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const started = useRef(false), taken = useRef(false); // taken: the visitor is driving

  const ask = data.asks[i], q = ask.q, Q = data.questions[q], first = q * PER, n = i - first + 1;

  const go = useCallback((to: number, quick = false) => {
    setRest(false);
    if (quick || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setGap(false); setI(to); return; }
    setGap(true);
    window.setTimeout(() => { setI(to); setGap(false); }, 170);
  }, []);

  // Plays the first question once, when the board is on screen. It stops for good as soon as someone takes over.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setRest(false); setI(0); // motion allowed: open on the first answer, not on the count
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) { started.current = true; window.setTimeout(() => { if (!taken.current) setPlaying(true); }, 1500); }
      setSeenNow(e.isIntersecting);
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || rest || !seenNow) return;
    const t = window.setTimeout(() => {
      if ((i + 1) % PER === 0) { setPlaying(false); setRest(true); } else go(i + 1);
    }, wait);
    return () => window.clearTimeout(t);
  }, [playing, i, rest, go, seenNow]);

  const speak = (k: number) => {
    const a = data.asks[k];
    setSaid(`Answer ${k + 1} of ${ALL}, ${WHO[a.e][0]}, ${day(a.day)}. Named: ${a.names.map((x) => data.questions[a.q].names[x].n).join(", ")}.`);
  };
  const take = (k: number, quick?: boolean) => { started.current = taken.current = true; setPlaying(false); go(k, quick); speak(k); };
  // On a phone the choices sit under the names: bring the new question back into view.
  const toTop = () => { const t = root.current?.querySelector(".av-top"); if (t && t.getBoundingClientRect().top < 60) t.scrollIntoView({ block: "start" }); };
  const again = () => {
    started.current = taken.current = true;
    if (!rest && n === PER) { setPlaying(false); setRest(true); setSaid(`${VERDICT[q]} ${Q.names.length} names in 12 answers, ${Q.once} of them once.`); return; }
    take(rest ? (first + PER) % ALL : i + 1);
  };
  const toggle = () => {
    started.current = taken.current = true;
    if (playing) { setPlaying(false); return; }
    if (rest) go(first, true);
    setPlaying(true);
  };

  const lit = new Set(rest || gap ? [] : ask.names);
  const seen = data.asks.slice(first, i + 1);
  const soFar = new Set(seen.flatMap((a) => a.names)).size;
  const lists = new Set(seen.map((a) => a.names.join())).size;
  const onceNow = ask.names.filter((x) => Q.names[x].c === 1).length;
  const label = rest ? (q === 3 ? "Start again" : "Next question") : n === PER ? "Count them up" : "Ask again";

  return (
    <div ref={root} className="av-board" data-rest={rest} data-gap={gap}>
      <div className="av-open-top">
        <div>{head}</div>
        <div className="av-ctl">
          <button type="button" className="pp-btn" onClick={again}>{label}</button>
          <button type="button" className="av-quiet" onClick={toggle}>{playing ? "Pause" : rest ? "Watch it again" : "Play"}</button>
        </div>
      </div>
      <div className="av-top">
        <p className="av-q"><span className="sr-only">The question: </span>{Q.text}</p>
        <p className="av-by" aria-hidden="true">
          {rest ? (
            <>12 answers, 4 assistants</>
          ) : (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={WHO[ask.e][1]} alt="" width={26} height={26} />
              {WHO[ask.e][0]}, {day(ask.day)}
            </>
          )}
        </p>
      </div>

      <div className="av-stagein">
        <div>
          <div className="av-walls" aria-hidden="true">
            {data.questions.map((w, k) => (
              <p key={k} className="av-wall" data-on={k === q} data-q={k}>
                {w.names.map((x, m) => {
                  const on = k === q && lit.has(m);
                  const met = k === q && !rest ? seen.filter((a) => a.names.includes(m)).length : x.c;
                  return (
                    <span key={x.n} className="av-name" data-lit={on || undefined} data-once={x.c === 1 || undefined} data-stays={(rest && x.c >= STAYS) || undefined}
                      style={{ "--heat": Math.min(met, 10) / 10, "--t": `${(m % 7) * 22}ms`, "--r": `${((m * 37) % 5) - 2}deg` } as CSSProperties}>
                      {x.n}
                      {rest && x.c > 2 && <b>{x.c}</b>}
                    </span>
                  );
                })}
              </p>
            ))}
          </div>
          <p className="av-more" aria-hidden="true">
            {rest ? `and ${Q.once} names that came up only once` : onceNow ? `and ${onceNow} ${onceNow === 1 ? "name" : "names"} we never saw again` : "\u00a0"}
          </p>
        </div>
        {you}
      </div>

      <p className="av-tally">
        {rest ? (
          <><b>{VERDICT[q]}</b> {Q.lists === PER ? "12 answers, no two the same." : `12 answers, ${Q.lists} of them different.`} {Q.once} names came up once.</>
        ) : (
          <><b>Answer {n} of 12.</b> {n === 1 ? `${soFar} names. Now ask again.` : `${lists === n ? "No two the same." : `${lists} of them different.`} ${soFar} names so far.`}</>
        )}
      </p>
      <div className="av-line">
        <div className="av-bars" aria-hidden="true">
          {data.asks.map((a, k) => (
            <i key={k} data-s={k === i && !rest ? "now" : k <= i ? "past" : undefined} style={{ height: `${20 + (a.names.length / 22) * 80}%` }} />
          ))}
        </div>
        <input type="range" min={1} max={ALL} value={i + 1} aria-label="Go to an answer" aria-valuetext={`Answer ${i + 1} of ${ALL}, ${WHO[ask.e][0]}`} onChange={(e) => take(Number(e.target.value) - 1, true)} />
        <div className="av-groups">
          {SHORT.map((s, k) => (
            <button key={s} type="button" aria-pressed={k === q} onClick={() => { take(k * PER); toTop(); }}>{s}</button>
          ))}
        </div>
      </div>
      <div className="av-shelf" aria-hidden="true">
        <span className="av-shelf-l">{rest ? "Best-of lists it read" : !ask.src ? "It showed no sources this time" : ask.list ? "Best-of lists it read this time" : "No best-of list this time"}</span>
        <span className="av-sites">
          {Q.sites.map((s, k) => (
            <span key={s.d} className="av-site" data-lit={(!rest && !gap && ask.sites.includes(k)) || undefined} data-count={rest || undefined}>
              {s.d}
              {rest && <b>{s.c}</b>}
            </span>
          ))}
        </span>
      </div>
      <p className="sr-only" aria-live="polite">{said}</p>
    </div>
  );
}
