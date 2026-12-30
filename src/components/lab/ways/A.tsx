"use client";
import { useRef, type MouseEvent, type ReactNode } from "react";
import { AiAnswer, EmailThread } from "../exhibits";
import { css, Scene } from "../kit/kit";
import Calc from "./Calc";
import { FilmPost, SUBJECT, THREAD } from "./own";
import { WAYS, type WayId } from "./ways";
import "./labels.css";
import "./A.css";

/** FOUR SHEETS. Four full-width sheets; each one slides over the last as you scroll. The row of names stays put and the lit one changes. */
const ROOM: Record<WayId, "" | "ink" | "paperroom"> = { outbound: "paperroom", authority: "", ai: "ink", inbound: "paperroom" };
const SHOW: Record<WayId, ReactNode> = { outbound: <EmailThread subject={SUBJECT} messages={THREAD.slice(0, 2)} count="1 of 26" />, authority: <FilmPost />, ai: <AiAnswer short />, inbound: <Calc /> };
const NOTE: Record<WayId, string> = { outbound: "", authority: "A real post by Taha, 28 December 2026.", ai: "A real answer from ChatGPT, 20 December 2026. None of these companies paid us.", inbound: "Go on, drag the sliders." };
export default function WaysSheets() {
  const box = useRef<HTMLDivElement | null>(null);
  const go = (e: MouseEvent, i: number) => {
    const b = box.current; if (!b || innerWidth <= 900) return; e.preventDefault();
    const s = [...b.children] as HTMLElement[], y = b.getBoundingClientRect().top + scrollY + s.slice(0, i).reduce((a, x) => a + x.offsetHeight, 0) - 57;
    scrollTo({ top: y, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  return (
    <div className="waysA">
      <Scene className="waysA-head" label="What we do"><div className="k-in"><h2 className="k-h1">Four ways buyers find you. <span className="k-soft">One team on all of them.</span></h2></div></Scene>
      <div className="waysA-pile" ref={box}>
        {WAYS.map((w, i) => (
          <Scene key={w.id} id={`way-${w.id}`} room={ROOM[w.id] || undefined} label={w.name} at={0.35} className={`waysA-sheet is-${w.id}`}>
            <div className="k-in">
              <nav className="waysA-names" aria-label="The four ways">{WAYS.map((x, k) => <a key={x.id} href={`#way-${x.id}`} aria-current={x.id === w.id ? "true" : undefined} tabIndex={x.id === w.id ? -1 : 0} onClick={(e) => go(e, k)}>{x.name}</a>)}</nav>
              <div className="waysA-in">
                <div className="waysA-say"><p className="waysA-name">{w.name}</p><h3 className="k-h2">{w.says}</h3><p className="k-p waysA-more">{w.more}</p><p className="k-p waysA-brief">{w.brief}</p><a className="k-link" href={w.href}>See {w.name}</a></div>
                <div className="waysA-show">{w.id === "authority" && <i className="k-red k-slide" style={css({ "--from": "140px" })} aria-hidden="true" />}<div className="k-lay waysA-piece" style={css({ "--i": 1 + (i === 1 ? 1 : 0) })}>{SHOW[w.id]}</div>{NOTE[w.id] && <p className="k-cap">{NOTE[w.id]}</p>}</div>
              </div>
            </div>
          </Scene>
        ))}
      </div>
    </div>
  );
}
