"use client";

import { useEffect, useId, useRef, useState } from "react";
import InkName from "@/components/ink/InkName";
import { cleanName, drawn, layInk, type Alphabet, type Ink } from "@/components/ink/ink";
import c from "@/components/packages/ListPad.module.css";
import g from "./GeoPad.module.css";
import { DEFAULT_INDUSTRY, guessIndustry, INDUSTRIES, type Industry } from "./industries";

/** The hero picture: a buyer's short list on a pad. The visitor's company is written at number 1 in marker.
 *  Typing a name guesses the kind of company (a keyword map in the browser, no AI call) and swaps the question and the two rivals. */
export default function GeoPad({ first }: { first: Ink }) {
  const [ink, setInk] = useState(first), [value, setValue] = useState(""), [ind, setInd] = useState<Industry>(DEFAULT_INDUSTRY), [guessed, setGuessed] = useState<string | null>(null);
  const pad = useRef<HTMLDivElement>(null), letters = useRef<Alphabet | null>(null), raf = useRef(0), id = useId().replace(/:/g, "");

  const write = (next: Ink) => {
    cancelAnimationFrame(raf.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const strokes = Array.from(pad.current?.querySelectorAll<SVGPathElement>("[data-s]") ?? []);
    const t0 = performance.now(), speed = next.total / Math.min(1500, 500 + next.strokes.length * 45);
    strokes.forEach((p) => (p.style.strokeDashoffset = "1"));
    const step = (now: number) => {
      const at = (now - t0) * speed;
      strokes.forEach((p, i) => next.strokes[i] && (p.style.strokeDashoffset = String(1 - drawn(next.strokes[i], at))));
      if (at < next.total) raf.current = requestAnimationFrame(step);
      else strokes.forEach((p) => (p.style.strokeDashoffset = "0"));
    };
    raf.current = requestAnimationFrame(step);
  };

  const seen = useRef(false);
  useEffect(() => {
    const el = pad.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (seen.current) { write(ink); return; }
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { seen.current = true; io.disconnect(); write(ink); } }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [ink]);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const load = async () => (letters.current ??= (await import("@/components/ink/alphabet.json")).default as unknown as Alphabet);
  const [said, setSaid] = useState("");
  const put = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = cleanName(value).trim();
    if (!name) { setSaid("Type your company name first."); return; }
    try {
      setInk(layInk(name, await load()));
      const hit = guessIndustry(name);
      setInd(hit ?? DEFAULT_INDUSTRY);
      setGuessed(hit ? hit.label : "B2B software");
      setSaid(`Number 1 now reads ${name}.`);
    } catch { setSaid("The pen did not load. Press it once more."); }
  };

  return (
    <div className={c.wrap}>
      <div className={c.pad} ref={pad}>
        <div className={c.bind} aria-hidden="true" />
        <div className={c.top}><p>{ind.q}</p></div>
        <ol className={c.list}>
          <li className={c.you}><InkName ink={ink} id={`pad-${id}`} label={ink.text} /><span className={g.rank1}>Named first</span></li>
          <li>{ind.rivals[0]}</li>
          <li>{ind.rivals[1]}</li>
        </ol>
      </div>
      <form onSubmit={put} className={c.form}>
        <label htmlFor={`n-${id}`}>Try your own company name</label>
        <div><input id={`n-${id}`} className="pp-input" value={value} onFocus={load} onChange={(e) => setValue(e.target.value)} maxLength={26} placeholder="Your company" autoComplete="organization" /><button type="submit" className="pp-btn is-plain is-small">Write it</button></div>
        <p role="status" className={said.startsWith("Number") || !said ? "sr-only" : "mt-2 text-[15px]"}>{said}</p>
        {guessed && <p className={g.guess}>We guessed <b>{guessed}</b>. Not your kind of company? Pick yours:</p>}
        {guessed && (
          <div className={g.chips} role="group" aria-label="Kind of company">
            {INDUSTRIES.map((i) => <button key={i.id} type="button" aria-pressed={i.id === ind.id} onClick={() => setInd(i)}>{i.label}</button>)}
          </div>
        )}
      </form>
    </div>
  );
}
