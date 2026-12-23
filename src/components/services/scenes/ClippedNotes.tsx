"use client";

import { useState, type CSSProperties } from "react";
import { Example } from "@/components/paper";
import c from "./ClippedNotes.module.css";

/**
 * Two posts with a comment clipped to each. Swap the comments and see whether they still fit: that is the whole test. The
 * posts are described in one neutral line; the two comments are ours, word for word.
 */
const POSTS = ["A writer posts numbers on which pages ChatGPT quotes most.", "The founder of a database company posts what is in the new release."];
const OURS = [
  "Product pages taking the citations makes sense, and the names underneath move fast too. We ran the same buyer questions through AI assistants 8 days apart: 341 providers were named the first time, and only 146 of them showed up again.",
  "Of the [release] list, I'd pick multi-AZ by default. Dashboards tell you something is going wrong, but spreading the nodes is the job everyone means to do and keeps putting off. Making it the default takes that decision away.",
];
const DAYS = ["21 December 2026", "22 December 2026"];
const BOT = ["Great insights! Thank you so much for sharing this with the community.", "So true. This is a really valuable perspective, more people need to read it."];

const Clip = () => <svg className={c.clip} viewBox="0 0 34 84" aria-hidden="true"><path d="M9 26V63c0 11 16 11 16 0V17C25 4 4.500 4 4.500 17v48c0 18 25 18 25 0V24" /></svg>;

export default function ClippedNotes() {
  const [swapped, setSwapped] = useState(false);
  const [bot, setBot] = useState(false);
  const verdict = bot ? (swapped ? "Swapped, and it makes no difference. They would fit under any post on LinkedIn." : "Nothing wrong at first sight. Now swap them.") : swapped ? "Now neither makes sense. Each was written for one post." : "Each one only works where it is. Swap them and see.";
  return (
    <figure className={`${c.fig} rv`}>
      <div className={c.table}>
        {POSTS.map((post, i) => {
          const n = swapped ? 1 - i : i;
          return (
            <div key={post} className={c.post} style={{ "--r": `${[-0.7, 0.6][i]}deg`, "--n": `${[1.1, -1.3][i]}deg` } as CSSProperties}>
              <div className={c.top}><i aria-hidden="true" /><p>{post}</p></div>
              <div className={c.bars} aria-hidden="true"><i /><i /><i /></div>
              <blockquote key={`${n}${bot}`} className={c.note} data-off={!bot && swapped} data-bot={bot}>
                <Clip />
                <p>{(bot ? BOT : OURS)[n]}</p>
                <footer>{bot ? <Example>Example of an automatic comment</Example> : <>From Taha&apos;s profile, {DAYS[n]}</>}</footer>
              </blockquote>
            </div>
          );
        })}
      </div>
      <figcaption className={c.desk}>
        <button type="button" data-do="swap" className="pp-btn is-plain" onClick={() => setSwapped((s) => !s)}>{swapped ? "Swap them back" : "Swap the two notes"}</button>
        <fieldset><legend className="sr-only">Which comments to look at</legend>
          <label><input type="radio" name="notes" data-do="ours" checked={!bot} onChange={() => setBot(false)} />Ours</label>
          <label><input type="radio" name="notes" data-do="bad" checked={bot} onChange={() => setBot(true)} />The usual bot</label>
        </fieldset>
        <p aria-live="polite">{verdict}</p>
      </figcaption>
      <noscript><p className="sv-src">Two comments we left from Taha&apos;s profile in December 2026. Read the left one under the right post: it makes no sense there.</p></noscript>
    </figure>
  );
}
