/** Ratings as the platforms show them. Never "five stars on three platforms": PROOF-AND-CREDIBILITY.md, 23 Dec 2026. */
const T = [
  { icon: "/images/clutch-icon.svg", b: "5.0", s: "Clutch", t: ", 5 reviews", href: "https://clutch.co/profile/bleed-ai" },
  { icon: "/images/upwork-icon.svg", b: "4.9", s: "Upwork", t: ", Taha's profile", href: "https://www.upwork.com/freelancers/~01205b53aeda887582" },
  { icon: "/images/techr-icon.svg", b: "", s: "TechReviewer", t: ", listed in its top agencies 2026", href: "https://techreviewer.co/companies/bleed-ai" },
];
export default function Trust() {
  return (
    <div className="sh-trust"><ul>{T.map((x) => (
      <li key={x.s}><a href={x.href} target="_blank" rel="noopener noreferrer">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={x.icon} alt="" width={18} height={18} /><span>{x.b && <b>{x.b} </b>}{x.b && <span className="is-long">on </span>}{x.s}<span className="is-long">{x.t}</span></span></a></li>
    ))}</ul></div>
  );
}
