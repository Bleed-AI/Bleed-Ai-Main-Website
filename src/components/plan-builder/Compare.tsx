import { money } from "./math";

/** One line on what others publish, drawn to scale, with the source on each number. Read October to December 2026. */
const TOP = 15000;
const ROWS = [
  { what: "An outbound agency", lo: 4000, hi: 10500, href: "https://www.cleverly.co/blog/cold-email-agencies-for-service-businesses", src: "Cleverly, October 2026" },
  { what: "A content agency", lo: 5000, hi: 15000, href: "https://www.columnfivemedia.com/content-marketing-agency-pricing/", src: "Column Five, October 2026" },
];
const at = (n: number) => `${(n / TOP) * 100}%`;
export default function Compare({ strong }: { strong: number }) {
  return (
    <ul className="cp">
      {ROWS.map((r) => <li key={r.what}><span>{r.what}</span><i aria-hidden="true"><i style={{ left: at(r.lo), width: at(r.hi - r.lo) }} /></i><a className="pp-link" href={r.href} target="_blank" rel="noopener" title={r.src}>{money(r.lo)} to {money(r.hi)}</a></li>)}
      <li className="is-us"><span>BleedAI Strong, both in one</span><i aria-hidden="true"><i style={{ left: `calc(${at(strong)} - 7px)`, width: 14 }} /></i><b>{money(strong)}</b></li>
    </ul>
  );
}
