import c from "./WantAds.module.css";

/**
 * Eight small ads on one page of a newspaper. The visitor says what they sell and a red pen circles the ads that would matter.
 * Plain radio buttons and CSS: it works without scripts.
 */
type Sells = "outreach" | "marketing" | "coaching" | "bids";
const ADS: { role: string; firm: string; age: string; look?: "box" | "ink" | "double" | "wide"; for?: Sells }[][] = [
  [
    { role: "Business Development Representative", firm: "Commuter bus operator", age: "4 days ago", look: "box", for: "outreach" },
    { role: "Head of Demand Generation", firm: "Skills assessment software", age: "Yesterday", for: "marketing" },
    { role: "Senior Director, Sales", firm: "Home solar equipment maker", age: "7 days ago", look: "double", for: "coaching" },
    { role: "Account Executive, Public Sector", firm: "Supplier cyber risk platform", age: "2 days ago", look: "wide", for: "bids" },
  ],
  [
    { role: "National Director of Sales and Business Development", firm: "Medicine manufacturer", age: "Yesterday", look: "wide", for: "coaching" },
    { role: "Senior Demand Generation Manager", firm: "Clinical trial software", age: "5 days ago", look: "box", for: "marketing" },
    { role: "Director of Sales Engineering and Solution Design", firm: "Healthcare data platform", age: "2 days ago", look: "ink" },
    { role: "Business Development Representative", firm: "Restaurant equipment and electrical services", age: "4 days ago", for: "outreach" },
  ],
];
const SELL: { id: Sells; label: string; count: string; why: string }[] = [
  { id: "outreach", label: "Sales outreach software", count: "2 of 8", why: "are hiring somebody to go and find new customers. That person needs something to work with." },
  { id: "marketing", label: "Marketing analytics", count: "2 of 8", why: "are putting somebody in charge of bringing in leads. They will be asked to show what works." },
  { id: "coaching", label: "Sales coaching", count: "2 of 8", why: "are about to get a new sales leader, with a team to get to know." },
  { id: "bids", label: "Bid writing", count: "1 of 8", why: "wants to sell to government, and that means tenders." },
];
// loops with nearly square corners, so the line goes round the words and not through them
const RINGS = [
  "M30 1C82 -5 150 -5 184 2C203 7 206 30 204 54C202 86 195 99 168 101C112 105 52 105 20 99C-1 94 -4 70 -3 44C-2 16 3 5 40 -2",
  "M176 0C120 -6 48 -5 16 3C-2 9 -5 34 -4 58C-3 88 6 99 34 101C90 105 150 104 182 98C203 92 205 66 204 42C202 15 196 4 158 -3",
];

export default function WantAds() {
  return (
    <figure className={`${c.fig} rv`}>
      <fieldset className={c.ask}>
        <legend>Circle the jobs that matter if I sell</legend>
        <div>
          {SELL.map((s, i) => (
            <label key={s.id}><input type="radio" name="sell" value={s.id} defaultChecked={i === 0} /><span>{s.label}</span></label>
          ))}
        </div>
      </fieldset>
      <div className={c.paper}>
        <p className={c.mast}><b>Help wanted</b><span>Real jobs, as posted in the week before 29 June 2026</span></p>
        <div className={c.cols}>
          {ADS.map((col, k) => (
            <ul key={k}>
              {col.map((a, i) => (
                <li key={a.role + a.firm} className={`${c.ad} ${a.look ? c[a.look] : ""}`} data-for={a.for}>
                  <b>{a.role}</b><span>{a.firm}</span><i>{a.age}</i>
                  {a.for && <svg className={c.ring} viewBox="-6 -8 212 114" preserveAspectRatio="none" aria-hidden="true"><path pathLength={1} d={RINGS[(i + k) % 2]} /></svg>}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <figcaption className={c.note} aria-live="polite">
        {SELL.map((s) => <p key={s.id} data-for={s.id}><b>{s.count}</b> <span>{s.why}</span></p>)}
      </figcaption>
    </figure>
  );
}
