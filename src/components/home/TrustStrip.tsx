import { PenStars } from "./Pen";

// Real profiles from the old hero (HomeHero.tsx). Upwork has no public profile link on the site today.
// Marks are shown as plain ink (CSS: brightness 0), never in brand colours.
const BADGES = [
  { icon: "/images/clutch-icon.svg", name: "Clutch", href: "https://clutch.co/profile/bleed-ai" },
  { icon: "/images/upwork-icon.svg", name: "Upwork", href: null },
  { icon: "/images/techr-icon.svg", name: "TechReviewer", href: "https://techreviewer.co/companies/bleed-ai" },
];

// Client names exactly as they appear on the homepage testimonials (Testimonials.tsx): the three video clients' companies
// and the wall's named companies. Plain ink wordmarks, no logos.
const CLIENTS = ["Group Effort", "Minute Call", "SupporterHub", "Capital Live Scan", "More Conversions"];

export default function TrustStrip() {
  return (
    <section className="relative bg-white pb-12 pt-2 lg:pb-16">
      <div className="rv mx-auto flex max-w-5xl flex-col items-center gap-6 px-5">
        <div className="flex flex-col items-center gap-3">
          <span className="text-[13px] font-medium text-[#5B5B66]">Trusted by teams at</span>
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[17px] font-semibold tracking-[-0.01em] text-[#0E0E10]">
            {CLIENTS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 whitespace-nowrap">
          {BADGES.map((p, k) => {
            const inner = (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.icon} alt="" width={20} height={20} className="ink-mark h-5 w-5 shrink-0" />
                <span className="text-[15px] font-medium text-[#0E0E10]">{p.name}</span>
                <PenStars delay={k * 200} />
              </>
            );
            return p.href ? (
              <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" className="trust-tag inline-flex items-center gap-2.5">
                {inner}
              </a>
            ) : (
              <span key={p.name} className="trust-tag inline-flex items-center gap-2.5">
                {inner}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
