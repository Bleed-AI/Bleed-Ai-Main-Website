"use client";
import { useState } from "react";
import { SECTIONS } from "./registry";
import { toQuery, usePicks } from "./picks";

/** Every section with its versions side by side. Pictures are public/images/lab/<section>-<version>.webp (scripts/lab-shots.cjs). */
export default function Board() {
  const { picks, choose, reset } = usePicks(), [copied, setCopied] = useState("");
  const link = () => `${location.origin}/lab/home/together/?pick=${toQuery(picks)}`;
  const copy = async () => { try { await navigator.clipboard.writeText(link()); setCopied("Link copied"); } catch { setCopied(link()); } };
  return (
    <main className="lo">
      <header className="lo-top">
        <h1>Homepage options</h1>
        <p>Each section in page order. Sophiya&apos;s version comes first, then ours. Open one to see it move, choose the one you like, then look at them together. Nothing here is live.</p>
        <div className="lo-do"><a className="lo-main" href="/lab/home/together/">See my choices as one page</a><a href="/lab/home/together/?pick=hers&look=1&penn=0">Sophiya&apos;s page as it is</a><button type="button" onClick={copy}>Copy a link to my choices</button><button type="button" onClick={reset}>Back to Claude&apos;s picks</button></div>
        <p className="lo-look">Headline letter and logo for our versions: <a href="?look=2">new</a> or <a href="?look=1">today&apos;s</a>. Press one, then open any version.</p>
        <p className="lo-say" role="status">{copied}</p>
        <nav className="lo-jump" aria-label="Sections">{SECTIONS.map((s) => <a key={s.id} href={`#${s.id}`}>{s.name}</a>)}</nav>
      </header>
      {SECTIONS.map((s, i) => (
        <section key={s.id} id={s.id} className="lo-sec">
          {i === 0 && <p className="lo-part">Claude&apos;s page, in this order</p>}
          {s.off && !SECTIONS[i - 1]?.off && <p className="lo-part">More sections, not on Claude&apos;s page. Choose a version to add it</p>}
          <div className="lo-head"><h2>{s.name}{s.fresh && <i>New</i>}</h2><p>{s.job}</p>{s.note && <p className="lo-note">{s.note}</p>}</div>
          <ul>{s.versions.map((v) => { const on = picks[s.id] === v.id; return (
            <li key={v.id} data-on={on || undefined}>
              <a href={`/lab/home/${s.id}/${v.id}/`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/lab/${s.id}-${v.id}.webp`} alt="" width={720} height={450} decoding="async" />
                <b>{v.hers ? v.name : `${v.id}. ${v.name}`}{v.pick && <i>Claude&apos;s pick</i>}</b><span>{v.idea}</span>
              </a>
              <button type="button" aria-pressed={on} onClick={() => choose(s.id, v.id)}>{on ? "Chosen" : "Choose"}</button>
            </li>); })}
            {!s.alone && <li className="lo-none" data-on={!picks[s.id] || undefined}><button type="button" aria-pressed={!picks[s.id]} onClick={() => choose(s.id, "")}>{picks[s.id] ? "Leave this section out" : "Left out"}</button></li>}
          </ul>
        </section>
      ))}
    </main>
  );
}
