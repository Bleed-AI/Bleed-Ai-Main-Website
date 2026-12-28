import Tip from "./Tip";
import { BASE, money } from "./math";

/** What others publish for one channel, drawn to scale. The source sits behind the small i. Checked October to December 2026. */
const TOP = 15000;
const ROWS: { what: string; lo: number; hi?: number; says?: string; src: string; href: string; more: string }[] = [
  { what: "A content agency", lo: 5000, hi: 15000, src: "Column Five, October 2026", href: "https://www.columnfivemedia.com/content-marketing-agency-pricing/", more: "What B2B content agencies charge a month." },
  { what: "An outbound agency", lo: 4000, hi: 10500, src: "Cleverly, October 2026", href: "https://www.cleverly.co/blog/cold-email-agencies-for-service-businesses", more: "For an agency that covers email, LinkedIn and calls." },
  { what: "An AI search agency", lo: 6850, says: "about $6,850", src: "First Page Sage, October 2026", href: "https://firstpagesage.com/reports/geo-aeo-pricing-statistics/", more: "The middle of quotes from 214 agencies." },
  { what: "A LinkedIn ghostwriter", lo: 2000, hi: 5000, src: "Sproutworth, October 2026", href: "https://www.sproutworth.com/linkedin-ghostwriting-for-b2b-saas-founders/", more: "For funded software companies." },
];
const at = (n: number) => `${(n / TOP) * 100}%`;
export default function Compare() {
  return (
    <ul className="cmp">
      <li className="cmp-s" aria-hidden="true"><span /><span className="cmp-t">{[0, 5000, 10000, 15000].map((n) => <i key={n} style={{ left: at(n) }}>{money(n)}</i>)}</span><span /></li>
      {ROWS.map((r) => (
        <li key={r.what}>
          <span className="cmp-w">{r.what}<Tip about={r.what}><b>{r.more}</b><a className="pp-link" href={r.href} target="_blank" rel="noopener">{r.src}</a></Tip></span>
          <span className="cmp-t" aria-hidden="true"><i style={r.hi ? { left: at(r.lo), width: at(r.hi - r.lo) } : { left: `calc(${at(r.lo)} - 7px)`, width: 14 }} /></span>
          <span className="cmp-n">{r.says ?? `${money(r.lo)} to ${money(r.hi!)}`}</span>
        </li>
      ))}
      <li className="is-us">
        <span className="cmp-w">BleedAI, any mix of these</span>
        <span className="cmp-t" aria-hidden="true"><i style={{ left: at(BASE), width: at(BASE) }} /></span>
        <span className="cmp-n">from {money(BASE)}</span>
      </li>
    </ul>
  );
}
