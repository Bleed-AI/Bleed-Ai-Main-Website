import { money } from "./math";

/** What others cost a month, every bar from zero on one scale, with the source on each number. Read October to December 2026.
 *  The hire: median pay of a US marketing manager, $166,790 a year (Bureau of Labor Statistics, May 2025, read 30 December 2026), over twelve. */
const TOP = 15000;
const ROWS = [
  { what: "One marketing manager, pay only", lo: 13900, hi: 13900, href: "https://www.bls.gov/ooh/management/advertising-promotions-and-marketing-managers.htm", src: "US Bureau of Labor Statistics, May 2025, median pay" },
  { what: "An outbound agency", lo: 4000, hi: 10500, href: "https://www.cleverly.co/blog/cold-email-agencies-for-service-businesses", src: "Cleverly, October 2026" },
  { what: "A content agency", lo: 5000, hi: 15000, href: "https://www.columnfivemedia.com/content-marketing-agency-pricing/", src: "Column Five, October 2026" },
];
const at = (n: number) => `${(n / TOP) * 100}%`;
export default function Compare({ ours, name }: { /** the plan we put beside them */ ours: number; name: string }) {
  return (
    <ul className="cp">
      {ROWS.map((r) => <li key={r.what}><span>{r.what}</span><i aria-hidden="true"><i style={{ width: at(r.hi) }} className={r.hi > r.lo ? "is-range" : ""} />{r.hi > r.lo && <i style={{ width: at(r.lo) }} />}</i><a className="pp-link" href={r.href} target="_blank" rel="noopener" title={r.src}>{r.hi > r.lo ? `${money(r.lo)} to ${money(r.hi)}` : `about ${money(r.lo)}`}</a></li>)}
      <li className="is-us"><span>BleedAI {name}, all of it in one</span><i aria-hidden="true"><i style={{ width: at(ours) }} /></i><b>{money(ours)}</b></li>
    </ul>
  );
}
