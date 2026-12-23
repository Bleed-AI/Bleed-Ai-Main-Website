"use client";

import { useEffect, useState, type ReactNode } from "react";
import c from "./DeskCalendar.module.css";

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

/** The red bound edge with its rings. */
export const Rings = () => <div className={c.bind} aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</div>;

/** The month as a paper sheet. Blank squares until the browser knows the date. */
export function PaperMonth() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  const lead = now ? (new Date(now.getFullYear(), now.getMonth(), 1).getDay() + 6) % 7 : 0;
  const last = now ? new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() : 31;
  return (
    <div className={c.paper} aria-hidden="true">
      <p className={c.month}>{now ? now.toLocaleDateString("en-US", { month: "long" }) : "This month"}</p>
      <div className={c.grid}>
        {DAYS.map((d, i) => <b key={i}>{d}</b>)}
        {Array.from({ length: 42 }, (_, i) => {
          const day = i - lead + 1, real = day >= 1 && day <= last;
          return <span key={i} className={real ? (now && day === now.getDate() ? c.today : "") : c.none}>{now && real ? day : ""}</span>;
        })}
      </div>
    </div>
  );
}

/** The tear-off pad as a card: words on one side, the month on the other. */
export function MonthPad({ children }: { children: ReactNode }) {
  return <div className={c.desk}><Rings /><div className={`${c.sheet} ${c.pad}`}><div>{children}</div><PaperMonth /></div></div>;
}
