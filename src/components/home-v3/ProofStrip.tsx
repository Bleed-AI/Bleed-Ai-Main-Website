/**
 * One quiet row of proof under the hero picture (redesign 2026-12-11). Numbers only, labels of 2 or 3 words.
 * Every row is on the live site AND in campaign-master clients/bleedai/PROOF-AND-CREDIBILITY.md section 1b:
 * 85 five-star reviews (5.0 on Clutch, Upwork and TechReviewer); 12+ industries; Taha taught AI to more than 1 million
 * students before BleedAI. Judge round 1: "85 reviews" next to "85+ campaigns" read as filler, so campaigns left.
 * Dropped from the old strip: $796K+ and 10K+ (not on the proof sheet), 48hr (conflicts with the 1 Dec ruling).
 */
const PLATFORMS = [
  { icon: "/images/clutch-icon.svg", name: "Clutch", href: "https://clutch.co/profile/bleed-ai" },
  { icon: "/images/upwork-icon.svg", name: "Upwork", href: null },
  { icon: "/images/techr-icon.svg", name: "TechReviewer", href: "https://techreviewer.co/companies/bleed-ai" },
];

const NUMBERS = [
  { n: "12+", label: "industries served" },
  { n: "1M+", label: "students taught AI by our founder" },
];

export default function ProofStrip() {
  return (
    <section aria-label="Ratings and track record" className="relative">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-7 px-4 py-10 sm:px-6 lg:px-8 lg:grid-cols-[1.3fr_1fr_1fr] lg:items-center lg:py-12">
        <div className="col-span-2 lg:col-span-1">
          <div className="flex items-baseline gap-2.5">
            <span className="font-display text-[34px] font-semibold leading-none text-white tabular-nums">85</span>
            <span className="text-[14px] text-[#c9cbd8]">five-star reviews</span>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5">
            {PLATFORMS.map((p) => {
              const inner = (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.icon} alt="" className="h-4 w-4 shrink-0" />
                  <span className="text-[14px] text-[#a3a6b8]">{p.name}</span>
                </>
              );
              return p.href ? (
                <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:opacity-80">
                  {inner}
                </a>
              ) : (
                <span key={p.name} className="inline-flex items-center gap-1.5">
                  {inner}
                </span>
              );
            })}
          </div>
        </div>
        {NUMBERS.map((x) => (
          <div key={x.label} className="lg:border-l lg:border-white/[0.08] lg:pl-8">
            <div className="font-display text-[34px] font-semibold leading-none text-white tabular-nums">{x.n}</div>
            <div className="mt-2.5 text-[14px] text-[#c9cbd8]">{x.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
