"use client";
/** A real count of ours: who four assistants name for managed IT (content/boards/managed-it-providers.json, 20 and 22 December 2026). */
import type { CSSProperties } from "react";
import board from "@/content/boards/managed-it-providers.json";

export default function Count({ rows = 6, play = false, bare = false }: { rows?: number; play?: boolean; bare?: boolean }) {
  return (
    <div className={`${bare ? "is-bare" : "k-sheet"} sc-count ${play ? "is-play" : ""}`}>
      <p className="sc-cap">{bare ? "Managed IT, December 2026" : "Who AI named for managed IT, December 2026"}</p>
      <p className="sc-count-q">&ldquo;Which managed IT provider should a company like ours use?&rdquo;</p>
      <ol>{board.providers.slice(0, rows).map((p, i) => (
        <li key={p.name} style={{ "--i": i, "--p": p.total / board.answers } as CSSProperties}><b>{p.name}</b><span>{p.total} of {board.answers}{i === 0 && !bare ? " AI answers" : " answers"}</span><i aria-hidden="true" /></li>
      ))}</ol>
      <p className="sc-count-low">{board.namesTotal} companies came up. Most of them, hardly ever.</p>
    </div>
  );
}
