"use client";

// The thread of the page: between the first card and the last, a small one stays in the margin and keeps count.
// Only where there is a margin (wide screens). Never over the text.

import { useEffect, useState } from "react";
import { EXAMPLE, useLead } from "./lead";
import { Value } from "./Value";
import { timeWords, useSeenSoFar } from "./watch";

export default function Tag() {
  const s = useSeenSoFar();
  const l = useLead();
  const [on, setOn] = useState(false);
  useEffect(() => {
    const f = () => {
      const a = document.getElementById("try")?.getBoundingClientRect(), z = document.getElementById("first")?.getBoundingClientRect();
      setOn(!!a && !!z && a.top < window.innerHeight * 0.4 && z.top > window.innerHeight * 0.72);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const name = l.name && l.name !== EXAMPLE.name ? l.name.split(/\s/)[0].slice(0, 24) : "";
  const t = s.secs < 60 ? s.secs - (s.secs % 5) : s.secs - (s.secs % 10); // a calm clock
  return (
    <div className={`ib-tagslip ${on ? "is-on" : ""}`} aria-hidden="true">
      <small>{name ? "Still here" : "Who is that?"}</small>
      <span className="t"><Value text={timeWords(t)} /></span>
      <span className="n">{name || "not known"}</span>
    </div>
  );
}
