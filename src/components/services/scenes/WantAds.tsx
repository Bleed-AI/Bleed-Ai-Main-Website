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
const RINGS = [
  "M22 30C52 4 158 -4 186 34 206 66 150 97 92 95 36 94 -2 74 8 42 15 20 60 5 122 7",
  "M172 18C120 -6 24 4 9 44 -4 80 62 99 118 95 170 91 203 68 191 38 182 17 130 6 74 12",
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
