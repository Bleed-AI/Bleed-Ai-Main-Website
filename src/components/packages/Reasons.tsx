import type { ReactNode } from "react";
import { slotById, slotHref } from "@/lib/slots";
import c from "./Reasons.module.css";

/** What an assistant does on the left, what we do about it on the right, with the service that does it. */
export default function Reasons({ rows }: { rows: { it: string; why: ReactNode; we: ReactNode; id: string }[] }) {
  return (
    <ol className={c.rows}>
      {rows.map((r) => (
        <li key={r.it} className="rv">
          <div><h3>{r.it}</h3><p>{r.why}</p></div>
          <svg className={c.arrow} viewBox="0 0 60 24" aria-hidden="true"><path d="M2 13C16 9 34 10 55 12M45 4C48 7 52 10 56.5 12 52 14.5 49 17.5 46 21" /></svg>
          <div className={c.we}><p>{r.we}</p><a href={slotHref(r.id)} className="pp-link">{slotById(r.id).name}</a></div>
        </li>
      ))}
    </ol>
  );
}
