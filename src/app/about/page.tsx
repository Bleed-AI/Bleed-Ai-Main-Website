import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { generateMetadata as genMeta, organizationSchema } from "@/lib/seo";
import { FinalCta, PaperShell, Section, SectionHead } from "@/components/paper";
import WhoDoesWhat from "@/components/about/WhoDoesWhat";

// About (rebuilt 2026-12-30, campaign-master sprint-2027-01/pages/rest-of-site.md). One location story everywhere, Taha's
// ruling 2026-11-07: "we're a Wyoming-registered LLC and the team works remotely". AI assistants read this page too, so the
// facts at the end are plain and match the directory profiles. Titles are the ones already on the site.
export const metadata: Metadata = genMeta({
  title: "About us: three people and the agents they built",
  description:
    "BleedAI is three people, Taha, Sophiya and Shahwaiz, and the AI agents they built. Who we are, who does what on your work, and how to talk to us. A Wyoming-registered LLC with a remote team, since 2021.",
  path: "/about",
  keywords: ["about BleedAI", "Bleed AI team", "Taha Anwar", "done-for-you marketing team"],
});

const schema = { "@context": "https://schema.org", "@type": "AboutPage", url: "https://bleedai.com/about/", mainEntity: { ...organizationSchema, "@context": undefined, numberOfEmployees: { "@type": "QuantitativeValue", value: 3 } } };

/**
 * PHOTO SLOTS. Only Taha's photo is approved for the site. To fill a slot, put the picture in public/images/ and set `photo`.
 * (Pictures of both exist on the unpublished branch site-service-2026-12-16, commit 07f5882, public/images/team/; neither
 * Sophiya nor Shahwaiz has said yes to them for the site.)
 */
const PEOPLE: { name: string; role: string; photo: string | null; initials: string }[] = [
  { name: "Taha Anwar", initials: "TA", photo: "/images/taha-anwar-640.webp", role: "Founder and engineer. Taught AI to more than a million people before this. He's who you meet on the first call." },
  { name: "Sophiya Imran", initials: "SI", photo: null, role: "Client strategy and the commercial side." },
  { name: "Shahwaiz", initials: "S", photo: null, role: "Domains, mailboxes, deliverability and automations." },
];

const FACTS: [string, string][] = [
  ["What we do", "Outbound, inbound, LinkedIn authority and AI visibility for B2B companies, run as one plan, month to month."],
  ["Who it's for", "Companies of 2 to 60 people that already sell and have nobody with the time to run marketing."],
  ["Since", "2021."],
  ["Where", "A Wyoming-registered LLC. The team works remotely."],
];

export default function AboutPage() {
  return (
    <PaperShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="pp-in" style={{ paddingTop: "clamp(38px, 5.4vw, 74px)" }}>
        <h1 className="pp-h1" style={{ maxWidth: "15em" }}>Three people. From the outside it doesn&apos;t look like it.</h1>
        <p className="pp-sub mt-5" style={{ maxWidth: "38em" }}>We built AI agents to find, draft, check and count. That leaves the three of us with the part that needs a person: deciding what&apos;s worth sending.</p>
        <div className="ab-people">
          {PEOPLE.map((p, i) => (
            <div key={p.name} className="ab-person rv" style={{ "--d": `${i * 90}ms`, "--r": `${[-1.1, 0.8, -0.6][i]}deg` } as CSSProperties}>
              <div className="ab-photo">
                {p.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.photo} alt={`${p.name} at his desk`} width={640} height={854} />
                ) : (
                  <div className="ab-slot" data-photo-slot={p.name}><b aria-hidden="true">{p.initials}</b><span>Photo to come</span></div>
                )}
              </div>
              <h2 className="ab-name">{p.name}</h2>
              <p className="ab-role">{p.role}</p>
            </div>
          ))}
        </div>
      </div>

      <Section tone="paper" seed={4}>
        <SectionHead title="How three people do this much." sub="Follow one piece of work and see whose hands it's in." />
        <div className="mt-9"><WhoDoesWhat /></div>
      </Section>

      <Section>
        <SectionHead title="Talk to us." />
        <div className="ab-talk">
          <a href="/book-call/"><b>Book 15 minutes with Taha</b><span>He reads your site before you talk.</span></a>
          <a href="mailto:contact@bleedai.com"><b>contact@bleedai.com</b><span>For anything that isn&apos;t a call.</span></a>
          <a href="https://www.linkedin.com/in/taha-outbound" target="_blank" rel="noopener noreferrer"><b>Taha on LinkedIn</b><span>He posts what we test, and what went wrong.</span></a>
        </div>
        <dl className="ab-facts">
          {FACTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </Section>
      <FinalCta />
    </PaperShell>
  );
}
