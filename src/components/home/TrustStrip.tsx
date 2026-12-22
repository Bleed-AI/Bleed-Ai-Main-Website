import { PenRule, PenStars } from "./Pen";

// Real profiles from the old hero (HomeHero.tsx). Upwork has no public profile link on the site today.
// Marks are shown as plain ink (CSS: brightness 0), never in brand colours.
const BADGES = [
  { icon: "/images/clutch-icon.svg", name: "Clutch", href: "https://clutch.co/profile/bleed-ai" },
  { icon: "/images/upwork-icon.svg", name: "Upwork", href: null },
  { icon: "/images/techr-icon.svg", name: "TechReviewer", href: "https://techreviewer.co/companies/bleed-ai" },
];

export default function TrustStrip() {
  return (
    <section className="relative bg-white">
      <PenRule className="absolute inset-x-0 top-0" />
      <div className="rv mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 py-8 lg:flex-row lg:justify-center lg:gap-10">
        <span className="whitespace-nowrap text-[15px] font-semibold text-[#0E0E10]">Rated 5.0 on</span>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 whitespace-nowrap">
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
              <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 transition-opacity hover:opacity-70">
                {inner}
              </a>
            ) : (
              <span key={p.name} className="inline-flex items-center gap-2.5">
                {inner}
              </span>
            );
          })}
        </div>
        <span className="whitespace-nowrap text-[14px] text-[#5B5B66]">85+ five-star reviews &middot; 12+ industries</span>
      </div>
      <PenRule className="absolute inset-x-0 bottom-0" />
    </section>
  );
}
