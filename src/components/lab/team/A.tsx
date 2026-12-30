"use client";
import { useState } from "react";
import { css, Film, reduced, Scene } from "../kit/kit";
import { ARTICLES, COUNT, FILMS, POSTS, type Kind, type Piece } from "./made";
import "./A.css";

/** THE WALL. Sixteen large pieces of the 65 that three people made for our own marketing in two months, edge to edge, on one screen.
 *  Press a number and only that kind stays lit. Point at a film and it plays. Counts and how they were counted: made.ts. */
const NOTE: Record<Kind | "all", string> = {
  all: "Sixteen of the 65, 31 October to 30 December 2026. No client work here.",
  articles: "Ten articles on our own site. Each one starts from something we counted ourselves.",
  films: "23 finished films. Written, drawn and cut without a camera.",
  posts: "32 posts on LinkedIn. We made the picture, the slides or the clip for 29 of them.",
};
const LEGEND: [Kind, string][] = [["articles", "articles"], ["films", "films"], ["posts", "LinkedIn posts"]];
const ALL = [...FILMS, ...ARTICLES, ...POSTS], pick = (n: string): Piece => { const x = ALL.find((p) => p.src.endsWith(`/${n}.webp`)); if (!x) throw new Error(`No piece ${n}`); return x; };
/** Rows fill the width exactly: an article is 1.905 wide for 1 high, everything else 0.8. */
const row = (...n: string[]) => n.map(pick);
const RIGHT = [row("a-cold-email-length-microsoft-spam", "two-words", "p-night-shift", "same-question-100", "whos-good"), row("microsoft-share", "a-chatgpt-same-question-different-answers", "old-podcast", "p-pt-software", "knock-a-song")];
const BELOW = row("a-how-many-follow-up-emails", "circle-back", "a-what-sources-does-chatgpt-use", "per-meeting", "a-what-people-reply-to-cold-emails");
const P_RIGHT = row("two-words", "microsoft-share"), P_BELOW = [row("a-cold-email-length-microsoft-spam", "same-question-100"), row("whos-good", "a-chatgpt-same-question-different-answers"), row("a-what-sources-does-chatgpt-use", "circle-back")];

function Tile({ x, i, lit }: { x: Piece; i: number; lit: Kind | null }) {
  const [on, setOn] = useState(false), film = x.kind === "films";
  return (
    <figure className="teamA-t k-lay" data-kind={x.kind} data-off={(lit && lit !== x.kind) || undefined} style={css({ "--i": i })} onPointerEnter={(e) => { if (film && e.pointerType === "mouse" && !reduced()) setOn(true); }} onPointerLeave={() => setOn(false)}>
      <img src={x.src} alt={x.alt} decoding="async" />
      {on && <video src={x.src.replace(".webp", ".mp4")} muted loop playsInline autoPlay aria-hidden />}
    </figure>
  );
}
const Row = ({ r, lit, from = 0 }: { r: Piece[]; lit: Kind | null; from?: number }) => <div className="teamA-row">{r.map((x, i) => <Tile key={x.src} x={x} i={from + i} lit={lit} />)}</div>;

export default function TeamWall() {
  const [lit, setLit] = useState<Kind | null>(null);
  const big = <figure className="teamA-big k-lay" data-off={(lit && lit !== "films") || undefined}><Film src="/images/lab/wall/big-credit-score" label="Our film: your email has a credit score" /></figure>;
  return (
    <Scene className="teamA" label="What three people made" at={0.15}>
      <div className="k-in teamA-top">
        <h2 className="k-h2">Three people made this in two months.</h2>
        <div>
          <div className="teamA-nums" role="group" aria-label="Show one kind">
            {LEGEND.map(([k, w]) => <button key={k} type="button" aria-pressed={lit === k} data-off={(lit && lit !== k) || undefined} onClick={() => setLit(lit === k ? null : k)}><b>{COUNT[k]}</b> {w}</button>)}
          </div>
          <p className="k-cap k-swap" key={lit ?? "all"} aria-live="polite">{NOTE[lit ?? "all"]}</p>
        </div>
      </div>
      <div className="teamA-wall is-wide"><div className="teamA-first">{big}<div className="teamA-col">{RIGHT.map((r, n) => <Row key={n} r={r} lit={lit} from={1 + n} />)}</div></div><Row r={BELOW} lit={lit} from={3} /></div>
      <div className="teamA-wall is-phone"><div className="teamA-first">{big}<div className="teamA-col">{P_RIGHT.map((x, n) => <Row key={n} r={[x]} lit={lit} from={1 + n} />)}</div></div>{P_BELOW.map((r, n) => <Row key={n} r={r} lit={lit} from={2 + n} />)}</div>
    </Scene>
  );
}
