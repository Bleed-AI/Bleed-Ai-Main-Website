"use client";

import { useEffect, useState } from "react";

/** Phone only (Sophiya 2026-12-27): dots under the home tiles swipe row; the active dot follows the scroll, a tap jumps to that tile. */
export default function TileDots({ count, target }: { count: number; target: string }) {
  const [on, setOn] = useState(0);

  useEffect(() => {
    const row = document.getElementById(target);
    if (!row) return;
    const onScroll = () => {
      const tiles = Array.from(row.children) as HTMLElement[];
      const x = row.scrollLeft + 20;
      let best = 0;
      tiles.forEach((t, k) => {
        if (Math.abs(t.offsetLeft - x) < Math.abs(tiles[best].offsetLeft - x)) best = k;
      });
      setOn(best);
    };
    row.addEventListener("scroll", onScroll, { passive: true });
    return () => row.removeEventListener("scroll", onScroll);
  }, [target]);

  const go = (k: number) => {
    const row = document.getElementById(target);
    const t = row?.children[k] as HTMLElement | undefined;
    if (row && t) row.scrollTo({ left: t.offsetLeft - 20, behavior: "smooth" });
  };

  return (
    <div className="ph-only tile-dots" role="tablist" aria-label="Services">
      {Array.from({ length: count }, (_, k) => (
        <button key={k} type="button" role="tab" aria-selected={k === on} aria-label={`Service ${k + 1} of ${count}`} onClick={() => go(k)}>
          <span />
        </button>
      ))}
    </div>
  );
}
