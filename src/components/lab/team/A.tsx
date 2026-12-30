"use client";
import { useState } from "react";
import { css, Film, reduced, Scene } from "../kit/kit";
import { ARTICLES as a, COUNT, FILMS as f, POSTS as p, SPAN, type Kind, type Piece } from "./made";
import "./A.css";

/** THE WALL. Everything three people made for our own marketing in two months, edge to edge. Press a number and only that kind stays lit.
 *  Point at a film and it plays. Counts and how they were counted: made.ts. */
const NOTE: Record<Kind | "all", string> = {
  all: `${SPAN}. Client work isn't on this wall.`,
  articles: "Ten articles on our own site. Each one starts from something we counted ourselves.",
  films: "23 finished films. Written, drawn and cut without a camera.",
  posts: "32 posts on LinkedIn. We made the picture, the slides or the clip for 29 of them.",
};
const LEGEND: [Kind, string][] = [["articles", "articles"], ["films", "films"], ["posts", "LinkedIn posts"]];
/** Rows fill the width exactly: an article is 1.905 wide for 1 high, everything else 0.8. f[0] is the big film. */
const LEFT = [[f[1], f[2]], [f[3], p[0]], [f[4], f[5]]];
const RIGHT = [[a[0], f[6], p[1]], [f[7], p[2], a[1]], [a[2], f[8], f[9]]];
const BELOW = [
  [f[10], a[3], p[3], f[11], p[4], a[4], p[5], f[12]],
  [p[7], f[13], p[6], f[14], a[5], f[15], p[8], f[16]],
  [f[17], a[6], p[9], f[18], p[10], f[19], a[7]],
  [p[11], f[20], p[12], a[8], f[21], p[13], p[14], f[22], p[15]],
  [p[16], p[17], p[18], a[9], p[19], p[20], p[21], p[22]],
];
const PHONE = [[f[1], f[2], f[3]], [a[0], f[6]], [p[0], f[4], p[1]], [f[5], a[1]], [f[8], f[9], p[2]], [a[3], f[10]], [p[3], f[11], f[7]], [f[13], a[4]], [p[8], f[16], f[12]], [a[6], f[15]], [f[17], p[4], f[20]]];

function Tile({ x, i, lit }: { x: Piece; i: number; lit: Kind | null }) {
  const [on, setOn] = useState(false), film = x.kind === "films";
  return (
    <figure className="teamA-t k-lay" data-kind={x.kind} data-off={(lit && lit !== x.kind) || undefined} style={css({ "--i": i })} onPointerEnter={(e) => { if (film && e.pointerType === "mouse" && !reduced()) setOn(true); }} onPointerLeave={() => setOn(false)}>
      <img src={x.src} alt={x.alt} loading="lazy" decoding="async" />
      {on && <video src={x.src.replace(".webp", ".mp4")} muted loop playsInline autoPlay aria-hidden />}
    </figure>
  );
}
const Rows = ({ rows, lit, from = 0 }: { rows: Piece[][]; lit: Kind | null; from?: number }) => <>{rows.map((r, n) => <div className="teamA-row" key={n}>{r.map((x, i) => <Tile key={x.src} x={x} i={from + i} lit={lit} />)}</div>)}</>;

export default function TeamWall() {
  const [lit, setLit] = useState<Kind | null>(null);
  const big = <figure className="teamA-big k-lay" data-off={(lit && lit !== "films") || undefined} style={css({ "--i": 2 })}><Film src="/images/lab/wall/big-credit-score" label="Our film: your email has a credit score" /></figure>;
  return (
    <Scene className="teamA" label="What three people made" at={0.15}>
      <div className="k-in teamA-top">
        <h2 className="k-h2">Three people made this in two months. <span className="k-soft">And it&apos;s only our own marketing.</span></h2>
        <p className="k-p">AI does most of the drafting. We decide what&apos;s worth making, check it, and send back the rest.</p>
      </div>
      <div className="k-in teamA-legend">
        <div className="teamA-nums" role="group" aria-label="Show one kind">
          {LEGEND.map(([k, w]) => <button key={k} type="button" aria-pressed={lit === k} data-off={(lit && lit !== k) || undefined} onClick={() => setLit(lit === k ? null : k)}><b>{COUNT[k]}</b> {w}</button>)}
        </div>
        <p className="k-cap k-swap" key={lit ?? "all"} aria-live="polite">{NOTE[lit ?? "all"]}</p>
      </div>
      <div className="teamA-wall is-wide">
        <div className="teamA-first"><div className="teamA-col"><Rows rows={LEFT} lit={lit} /></div>{big}<div className="teamA-col"><Rows rows={RIGHT} lit={lit} from={3} /></div></div>
        <Rows rows={BELOW} lit={lit} />
      </div>
      <div className="teamA-wall is-phone">{big}<Rows rows={PHONE} lit={lit} /></div>
    </Scene>
  );
}
