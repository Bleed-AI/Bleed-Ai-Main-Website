"use client";
/** Today's real result as a figure: who came up in how many answers, and the visitor's own bar in red. Drawn from the same count as the names sheet. */
import type { CSSProperties } from "react";
import type { NamedData } from "./types";
import { others, verdict } from "./stops/Named";

export default function Today({ data, name, host, rows = 4, title }: { data: NamedData; name: string; host: string; rows?: number; title?: string }) {
  const v = verdict(data, name || host), n = v.said.length;
  if (!n || v.kind === "none" || v.kind === "nobody" || v.kind === "maybe") return null;
  const mine = v.kind === "in" ? data.you?.by ?? v.said.filter((a) => a.you).length : 0;
  const all = [...others(data, v.said, name, host).slice(0, rows).map((r) => ({ ...r, me: false })), { name: name || host, by: mine, me: true }].sort((a, b) => b.by - a.by || Number(a.me) - Number(b.me));
  return (
    <figure className="sc-today">
      <figcaption>{title ?? `Who came up in ${n} AI answers, ${v.today ? "today" : v.date}`}</figcaption>
      <ol>{all.map((r, i) => <li key={r.name} className={r.me ? "is-me" : ""} style={{ "--i": i, "--p": r.by / n } as CSSProperties}><b>{r.name}</b><i aria-hidden="true" /><span>{r.by} of {n}</span></li>)}</ol>
    </figure>
  );
}
