import type { ReactNode } from "react";
import { Scene } from "../kit/kit";
import { FREE_BUILD, SERVICES } from "@/lib/offer";
import { freeBuildHref } from "@/lib/free-build";
import "./logo.css";
/* eslint-disable @next/next/no-img-element */

/** The menu of the site with a logo handed to it: same words and heights, on the lab's content edge, with the flat button. */
function Menu({ logo, old = false }: { logo: ReactNode; old?: boolean }) {
  return (
    <div className={`logo-menu ${old ? "is-old" : ""}`}><div>
      <span className="logo-home">{logo}</span>
      <nav aria-label={old ? "The menu today" : "The menu with this logo"}>{SERVICES.map((s) => <a key={s.id} href={s.href}>{s.name}</a>)}<a href="/pricing/">Pricing</a><a className={old ? "pp-btn is-small" : "logo-btn"} href={freeBuildHref()}>{FREE_BUILD.short}</a></nav>
      <svg className="logo-burger" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
    </div></div>
  );
}
/** One proposal, looked at everywhere a logo has to work. lock(h, ink) draws the whole logo at a height; icon(px) the small square. */
export default function Show({ name, lock, icon }: { name: string; lock: (h: number, dark?: boolean) => ReactNode; icon: (px: number) => ReactNode }) {
  return (
    <Scene label={`Logo proposal: ${name}`} className="logo">
      <h2 className="sr-only">Logo proposal: {name}</h2>
      <Menu logo={lock(30)} />
      <div className="logo-big">{lock(168)}</div>
      <div className="k-in">
        <div className="logo-two"><div>{lock(64)}</div><div className="is-ink">{lock(64, true)}</div></div>
        <div className="logo-row">
          <div className="logo-tab"><span>{icon(16)}<b>BleedAI</b><i aria-hidden="true">×</i></span><span className="is-off"><i className="logo-dot" aria-hidden="true" /><b>Inbox (3)</b></span></div>
          <div className="logo-sizes">{[64, 40, 24, 16].map((n) => <span key={n}>{icon(n)}</span>)}</div>
          <div className="logo-small">{lock(20)}</div>
        </div>
        <p className="k-cap logo-now">Today, for comparison</p>
      </div>
      <Menu old logo={<img src="/images/bleed-ai-logo-ink.svg" alt="BleedAI, the logo today" width={160} height={48} />} />
    </Scene>
  );
}
