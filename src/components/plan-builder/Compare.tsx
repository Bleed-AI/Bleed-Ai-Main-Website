"use client";

import { useEffect, useState } from "react";
import { BASE, TIERS, money } from "./math";

/** What others cost a month, every bar from zero on one scale, with the source on each number. Read October to December 2026.
 *  The hire: median pay of a US marketing manager, $166,790 a year (Bureau of Labor Statistics, May 2025, read 30 December 2026), over twelve.
 *  Our own row follows the plan built above. */
const TOP = 15000;
const ROWS = [
  { what: "One marketing manager, pay only", lo: 13900, hi: 13900, href: "https://www.bls.gov/ooh/management/advertising-promotions-and-marketing-managers.htm", src: "US Bureau of Labor Statistics, May 2025, median pay" },
  { what: "An outbound agency", lo: 4000, hi: 10500, href: "https://www.cleverly.co/blog/cold-email-agencies-for-service-businesses", src: "Cleverly, October 2026" },
  { what: "A content agency", lo: 5000, hi: 15000, href: "https://www.columnfivemedia.com/content-marketing-agency-pricing/", src: "Column Five, October 2026" },
];
const at = (n: number) => `${(n / TOP) * 100}%`;
export default function Compare() {
  const [us, setUs] = useState({ name: TIERS[0].name, sum: BASE });
  useEffect(() => { const on = (e: Event) => setUs((e as CustomEvent).detail); window.addEventListener("pb-plan", on); return () => window.removeEventListener("pb-plan", on); }, []);
  return (
    <ul className="cp">
      {ROWS.map((r) => <li key={r.what}><span>{r.what}</span><i aria-hidden="true"><i style={{ width: at(r.hi) }} className={r.hi > r.lo ? "is-range" : ""} />{r.hi > r.lo && <i style={{ width: at(r.lo) }} />}</i><a className="pp-link" href={r.href} target="_blank" rel="noopener" title={r.src}>{r.hi > r.lo ? `${money(r.lo)} to ${money(r.hi)}` : `about ${money(r.lo)}`}</a></li>)}
      <li className="is-us"><span>BleedAI {us.name}</span><i aria-hidden="true"><i style={{ width: at(us.sum) }} /></i><b>{money(us.sum)}</b></li>
    </ul>
  );
}
