"use client";

import { useEffect, useState } from "react";
import { useOnceInView } from "@/components/outbound/useOnceInView";

// Moving visual for /linkedin-authority/: after the post goes out, the likes count up and comments arrive.
// The 148 likes and 37 comments match the example post above it; the names are invented and tagged Example.
const LIKES = 148;
const COMMENTS = [
  { who: "Maria Ruiz", text: "We still reconcile in spreadsheets. Saving this." },
  { who: "Tom Becker", text: "The approve by amount idea is the one we needed." },
  { who: "Priya Raman", text: "Sending this to our controller today." },
];

export default function EngageBurst() {
  const { ref, seen, reduced } = useOnceInView<HTMLDivElement>(0.4);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!seen) return;
    if (reduced) {
      setN(LIKES);
      return;
    }
    let raf = 0;
    let start = 0;
    const step = (t: number) => {
      if (!start) start = t;
      const p = Math.min((t - start) / 1400, 1);
      setN(Math.round(LIKES * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, reduced]);

  return (
    <div ref={ref} className={`ps-sheet burst ${seen ? "go" : ""}`}>
      <div className="flex items-center justify-between gap-3">
        <div className="count">
          {seen ? n : LIKES}
          <small>likes</small>
        </div>
        <span className="ps-ex">Example</span>
      </div>
      {COMMENTS.map((c, i) => (
        <div key={c.who} className="cm" style={{ ["--d" as string]: `${500 + i * 450}ms` }}>
          <b>{c.who}</b> {c.text}
        </div>
      ))}
    </div>
  );
}
