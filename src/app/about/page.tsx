import type { Metadata } from "next";
import { generateMetadata as genMeta, organizationSchema } from "@/lib/seo";
import { FinalCta, PaperShell, Section, SectionHead } from "@/components/paper";
import { TornEdge } from "@/components/paper/Pieces";
import Office from "@/components/about/Office";
import WhoDoesWhat from "@/components/about/WhoDoesWhat";

// About (round 2, 2026-12-30, campaign-master sprint-2027-01/pages/rest-of-site.md). One location story everywhere, Taha's
// ruling 2026-11-07: "we're a Wyoming-registered LLC and the team works remotely".
export const metadata: Metadata = genMeta({
  title: "About us: three people, and a very full bin",
  description:
    "BleedAI is three people: Taha, Sophiya and Shahwaiz. AI does the drafting and the counting, they decide what never goes out. Who we are, who does what on your work, and how to talk to us.",
  path: "/about",
  keywords: ["about BleedAI", "Bleed AI team", "Taha Anwar", "done-for-you marketing team"],
});

const schema = { "@context": "https://schema.org", "@type": "AboutPage", url: "https://bleedai.com/about/", mainEntity: { ...organizationSchema, "@context": undefined, numberOfEmployees: { "@type": "QuantitativeValue", value: 3 } } };

/** Sophiya's and Shahwaiz's lines wait for their own yes (campaign-master pages/rest-of-site.md, section 4). */
const PEOPLE: [string, string][] = [
  ["Taha Anwar", "Founder and engineer. Taught AI to more than a million students before this. He's who you meet on the first call."],
  ["Sophiya Imran", "Client strategy and the commercial side. Every post of ours needs her yes before it goes out."],
  ["Shahwaiz", "Builds our client app, and runs the sending domains, the mailboxes and the automations."],
];

/** Count again on go-live day. Emails: PROOF-AND-CREDIBILITY.md 1c (17 Apr to 22 Dec 2026, for clients and for us). Articles: src/content/blog. Films: research D, service 12. */
const SO_FAR: [string, string][] = [["120,000", "people written to, give or take"], ["14", "articles published"], ["22", "films finished"]];

export default function AboutPage() {
  return (
    <PaperShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="ab-night">
        <div className="pp-in">
          <div className="ab-top">
            <h1 className="pp-h1">Three people, and a very full bin.</h1>
            <p>AI does the drafting and the counting here. What&apos;s left for the three of us is deciding what never goes out. Take the fourth chair. These five are real.</p>
          </div>
          <Office />
          <div className="ab-people">
            {PEOPLE.map(([n, r]) => <div key={n}><h2>{n}</h2><p>{r}</p></div>)}
          </div>
        </div>
        <TornEdge tone="ink" side="bottom" seed={12} />
      </header>

      <Section>
        <SectionHead title="Since April, the same three people." />
        <div className="ab-sofar">{SO_FAR.map(([n, l]) => <div key={l} className="rv"><b>{n}</b><span>{l}</span></div>)}</div>
        <SectionHead title="Whose hands is it in?" />
        <div className="mt-6"><WhoDoesWhat /></div>
      </Section>

      <Section>
        <div className="ab-talk">
          <div className="ab-pic">
            <span aria-hidden="true" className="pp-tape" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/taha-anwar-640.webp" alt="Taha Anwar at his desk" width={640} height={854} loading="lazy" />
          </div>
          <div>
            <h2 className="pp-h2">Talk to one of the three.</h2>
            <ul className="ab-ways">
              <li><a href="/book-call/"><b>15 minutes with Taha</b><span>The one in the picture.</span></a></li>
              <li><a href="mailto:contact@bleedai.com"><b>contact@bleedai.com</b><span>For anything that isn&apos;t a call.</span></a></li>
              <li><a href="https://www.linkedin.com/in/taha-outbound" target="_blank" rel="noopener noreferrer"><b>Taha on LinkedIn</b><span>What we test, and what went wrong.</span></a></li>
            </ul>
            <p className="ab-plain">BleedAI works for founder-led companies of about 10 to 50 people with nobody in marketing. Started in 2021, registered in Wyoming, USA. We work remotely.</p>
          </div>
        </div>
      </Section>
      <FinalCta />
    </PaperShell>
  );
}
