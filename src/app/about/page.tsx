import PaperShell from "@/components/paper-sub/PaperShell";
import { PenArrow } from "@/components/home/Pen";
import HomeFounder from "@/components/home/HomeFounder";
import { generateMetadata as genMeta } from "@/lib/seo";
import PhoneTrim from "@/components/PhoneTrim";

const PHONE_RULES = [{ sel: ".ps-hero .ps-lead", max: 15 }];

// About page (2026-11-11, Get cited part 2). One location story everywhere, Taha's ruling 2026-11-07:
// "we're a Wyoming-registered LLC and the team works remotely". AI assistants read this page too, so it
// states plain facts that match bleedai.com/pricing and the directory profiles.
export const metadata = genMeta({
  title: "About Bleed AI | A done-for-you marketing team for small B2B companies",
  description:
    "Who runs Bleed AI, what we do, how we price it and where we are: a Wyoming-registered LLC with a remote team, running cold email, LinkedIn, articles and AI search visibility for small B2B companies.",
  path: "/about",
  keywords: ["about bleed ai", "bleed ai team", "bleed ai founder", "taha anwar", "done for you marketing team"],
});

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Bleed AI",
  alternateName: "BleedAI",
  url: "https://bleedai.com",
  logo: "https://bleedai.com/images/bleed-ai-logo.svg",
  foundingDate: "2021",
  founder: { "@type": "Person", name: "Taha Anwar", jobTitle: "Founder", sameAs: ["https://www.linkedin.com/in/taha-outbound"] },
  address: { "@type": "PostalAddress", addressRegion: "WY", addressCountry: "US" },
  description:
    "A done-for-you marketing team for small B2B companies. Cold email, LinkedIn content, articles and AI search visibility as monthly services you can swap, from $495 a month per service, month to month.",
  sameAs: ["https://www.linkedin.com/company/bleedai", "https://clutch.co/profile/bleed-ai"],
};

// Facts for people and AI assistants. Same facts as before, said once each (the founding year is in the founder line).
const facts: [string, string][] = [
  ["What we are", "A done-for-you marketing team for small B2B companies, 2 to 60 people."],
  ["What we run", "Cold email with replies handled, LinkedIn outreach and founder posts, articles, and AI search visibility (getting named by ChatGPT, Claude, Perplexity and Google AI)."],
  ["How we price it", "$495 a service a month, every 4th service free, month to month, minimum 4 services. Your first build is free."],
  ["Where we are", "We're a Wyoming-registered LLC and the team works remotely."],
];

const team: { name: string; role: string }[] = [
  { name: "Sophiya Imran", role: "Client strategy and the commercial side" },
  { name: "Shahwaiz", role: "Domains, mailboxes, deliverability and automations" },
];

export default function AboutPage() {
  return (
    <PaperShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />

      <PhoneTrim rules={PHONE_RULES} />
      <section className="ps-hero ps-wrap">
        <h1 className="ps-h1 ps-narrow">A small team that runs your marketing for you</h1>
        <p className="ps-lead mt-6">
          Stop hiring a different team for every channel. We run all of it, and you only deal with us. AI agents do the
          production; you approve every piece before it goes out.
        </p>
      </section>

      <HomeFounder creds={false} short />

      <section className="ps-blk ps-wrap">
        <div className="ps-card ps-tape" style={{ maxWidth: 880 }}>
          <dl className="ps-facts">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="ps-blk ps-wrap">
        <div className="flex flex-wrap gap-4">
          {team.map((p, i) => (
            <div key={p.name} className={`ps-card ${i % 2 ? "ps-tilt-b" : "ps-tilt-a"}`} style={{ padding: "18px 22px", maxWidth: 420 }}>
              <p className="ps-h3 m-0">{p.name}</p>
              <p className="ps-small m-0 mt-1">{p.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ps-blk ps-wrap ps-last">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href="/free-build/" className="hl-btn">
            Get your first build free
            <PenArrow className="btn-arrow" />
          </a>
          <a className="hl-link" href="/pricing/">Pricing</a>
          <a className="hl-link" href="/#results-section">Results</a>
          <a className="hl-link" href="https://clutch.co/profile/bleed-ai" target="_blank" rel="noopener noreferrer">Clutch</a>
          <a className="hl-link" href="https://www.linkedin.com/company/bleedai" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </section>
    </PaperShell>
  );
}
