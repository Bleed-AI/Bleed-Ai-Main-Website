/** Ratings as the platforms show them. Never "five stars on three platforms": PROOF-AND-CREDIBILITY.md, 23 Dec 2026. */
const T = [
  { icon: "/images/clutch-icon.svg", b: "5.0", t: "on Clutch", href: "https://clutch.co/profile/bleed-ai" },
  { icon: "/images/upwork-icon.svg", b: "4.9", t: "on Upwork, Taha's profile", href: "https://www.upwork.com/freelancers/~01205b53aeda887582" },
  { icon: "/images/techr-icon.svg", b: "Top agency 2026", t: "on TechReviewer", href: "https://techreviewer.co/companies/bleed-ai" },
];
export default function Trust() {
  return (
    <div className="sh-trust"><ul>{T.map((x) => (
      <li key={x.t}><a href={x.href} target="_blank" rel="noopener noreferrer">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={x.icon} alt="" width={18} height={18} /><b>{x.b}</b> {x.t}</a></li>
    ))}</ul></div>
  );
}
