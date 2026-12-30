// True ratings only, as each platform shows them (campaign-master PROOF-AND-CREDIBILITY.md section 1b, read 2026-12-23).
// Never five stars for all three: Upwork is 4.9 on Taha's own profile, and TechReviewer lists us but has no reviews.
const BADGES = [
  { icon: "/images/clutch-icon.svg", name: "5.0 on Clutch", note: "5 reviews", href: "https://clutch.co/profile/bleed-ai" },
  { icon: "/images/upwork-icon.svg", name: "4.9 on Upwork", note: "70 reviews, Taha's profile", href: "https://www.upwork.com/freelancers/~01205b53aeda887582" },
  { icon: "/images/techr-icon.svg", name: "Listed on TechReviewer", note: "Top agencies 2026", href: "https://techreviewer.co/companies/bleed-ai" },
];

export default function TrustStrip() {
  return (
    <section className="relative bg-white pb-12 pt-2 lg:pb-16">
      <div className="rv mx-auto flex max-w-5xl flex-col items-center gap-4 px-5">
        <div className="grid w-full grid-cols-3 gap-2 sm:flex sm:justify-center sm:gap-3">
          {BADGES.map((p) => (
            <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" className="trust-tag flex flex-col items-center gap-1 text-center sm:inline-flex sm:flex-row sm:gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.icon} alt="" width={20} height={20} className="ink-mark h-5 w-5 shrink-0" />
              <span className="text-[14px] font-medium leading-tight text-[#0E0E10] sm:text-[15px]">{p.name}</span>
              <span className="text-[13px] leading-tight text-[#5B5B66] sm:text-[13.5px]">{p.note}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
