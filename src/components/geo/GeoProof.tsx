import Testimonials from "@/components/Testimonials";

/** Real proof only. Every line is taken word for word from campaign-master clients/bleedai/PROOF-AND-CREDIBILITY.md (sections 1b and 3),
 *  which records where it was read and what may be said. Nothing here is invented. */

const BADGES = [
  { icon: "/images/clutch-icon.svg", text: "5.0 on Clutch", sub: "5 reviews", href: "https://clutch.co/profile/bleed-ai" },
  { icon: "/images/upwork-icon.svg", text: "4.9 on Upwork", sub: "70 reviews, Taha's profile", href: null },
  { icon: "/images/techr-icon.svg", text: "TechReviewer Top agency 2026", sub: "listed, not a review score", href: "https://techreviewer.co/companies/bleed-ai" },
];

/** A strip of true ratings. Never a rating for a platform that does not show one. */
export function GeoTrustStrip() {
  return (
    <section className="pp-sec" style={{ paddingTop: "clamp(28px, 4vw, 48px)" }} aria-label="Ratings">
      <div className="pp-in rv flex flex-wrap items-center justify-center gap-3">
        {BADGES.map((b) => {
          const inner = (<>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={b.icon} alt="" width={20} height={20} className="ink-mark h-5 w-5 shrink-0" /><span className="text-[15px] font-semibold text-[#0E0E10]">{b.text}</span><span className="text-[13px] text-[#5B5B66]">{b.sub}</span></>);
          return b.href
            ? <a key={b.text} href={b.href} target="_blank" rel="noopener noreferrer" className="trust-tag inline-flex items-center gap-2.5">{inner}</a>
            : <span key={b.text} className="trust-tag inline-flex items-center gap-2.5">{inner}</span>;
        })}
      </div>
    </section>
  );
}

/** The client video testimonials and wall, the same component the homepage uses. */
export function GeoProofBand() {
  return (
    <section className="pp-sec" aria-label="What clients say">
      <div className="proof-light bg-white">
        <div className="rv mx-auto max-w-[900px] px-5 pb-2 text-center"><h2 className="pp-h2">What happens when we run it.</h2></div>
        <Testimonials compact />
      </div>
    </section>
  );
}

/** One huge real quote, like the homepage's. */
export function GeoBigQuote() {
  return (
    <section className="pp-sec" aria-label="A client quote">
      <figure className="rv pull-quote mx-auto max-w-5xl px-5 py-10 text-center lg:py-14">
        <blockquote className="text-[34px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#0E0E10] sm:text-[48px] lg:text-[64px]">
          &ldquo;<span className="pq-mark">Over 100 opportunities</span> in December alone. The targeting was precise - these were real companies that matched our ICP exactly.&rdquo;
        </blockquote>
        <figcaption className="mt-6 text-[16px] text-[#5B5B66]">Martijn Versteeg, Group Effort</figcaption>
      </figure>
    </section>
  );
}
