import { PenStars } from "./Pen";

/** Who worked with us, then what they said in public. Logos in one ink; every company here is quoted further down or was before. */
const CLIENTS = [
  { name: "Group Effort", src: "/images/home/clients/group-effort.webp", w: 254, h: 96, show: 38 },
  { name: "SupporterHub", src: "/images/home/clients/supporterhub.webp", w: 495, h: 72, show: 21 },
  { name: "More Conversions", src: "/images/home/clients/more-conversions.webp", w: 187, h: 120, show: 44 },
  { name: "Rebus AI", src: "/images/home/clients/rebus-ai.webp", w: 296, h: 96, show: 32 },
  { name: "Minute Call" }, { name: "JAMS Media" }, { name: "Umbrella" },
] as { name: string; src?: string; w?: number; h?: number; show?: number }[];
const RATINGS = [
  { icon: "/images/clutch-icon.svg", name: "Clutch", score: "5.0", from: "5 reviews", href: "https://clutch.co/profile/bleed-ai", stars: 5 },
  { icon: "/images/upwork-icon.svg", name: "Upwork", score: "4.9", from: "70 reviews", href: "https://www.upwork.com/freelancers/~01205b53aeda887582", stars: 5 },
];

export default function TrustStrip() {
  return (
    <section className="hm-trust" aria-label="Clients and reviews">
      <div className="pp-in rv">
        <p className="hm-trust-t">Trusted by teams</p>
        <ul className="hm-logos">
          {CLIENTS.map((c) => (
            <li key={c.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {c.src && <img src={c.src} alt={c.name} width={c.w} height={c.h} style={{ height: c.show, width: "auto" }} />}
              {!c.src && <span>{c.name}</span>}
            </li>
          ))}
        </ul>
        <div className="hm-rate">
          {RATINGS.map((r) => (
            <a key={r.name} href={r.href} target="_blank" rel="noopener noreferrer" className="pp-tag">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={r.icon} alt="" width={20} height={20} className="ink-mark" />
              <span>{r.name}</span>
              <PenStars />
              <b>{r.score}</b>
              <span className="hm-from">from {r.from}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
