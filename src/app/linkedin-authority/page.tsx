import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import { Plus_Jakarta_Sans } from "next/font/google";
import Navigation from "@/components/Navigation";
import SiteFooterPaper from "@/components/SiteFooterPaper";
import "../home-light.css";
import "../paper.css";
import LinkedInConcept from "@/components/linkedin/LinkedInConcept";
import { outcomeById } from "@/lib/slots";

// 2026-12-24: the page is the approved landing concept (campaign-master landing-concepts/linkedin), ported section by section.
// Markup, styles and motion are generated into src/components/linkedin/gen; the FAQ below is the visible FAQ's twin for schema
// and must stay word for word the same as the concept's FAQ.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["400", "500", "600", "700"] });

const outcome = outcomeById("linkedin-authority");

export const metadata: Metadata = buildMeta({
  title: `${outcome.name}: ${outcome.title}`,
  description:
    "Buyers in your market know your name before you ever pitch them. Posts in your voice, a network made of buyers, and every person who engages followed up.",
  path: "/linkedin-authority",
  noindex: false,
});

const faqs = [
  {
    q: "Will it sound like me?",
    a: "Yes. We learn your voice from your past posts, your calls and a short kickoff, and every post is written to sound like you on a good day. If a line does not sound like you, it does not go out.",
  },
  {
    q: "Do I approve every post?",
    a: "Yes. You see each post before it is published and can edit or drop it. Nothing goes out under your name without your yes.",
  },
  {
    q: "Will it look automated?",
    a: "No. Posts are written for your market, with designed images and carousels, not templates. Connection requests and follow-ups go to people who fit your buyer, at a careful pace, with notes written for them.",
  },
  {
    q: "What does it need from me?",
    a: "One short call to start, so we learn your voice and your buyer. After that, about 10 minutes a week to approve posts, and someone to take the conversations we hand you.",
  },
  {
    q: "Is my LinkedIn account safe?",
    a: "We stay well under LinkedIn's limits and ramp up slowly, the way a careful person would.",
  },
  {
    q: "What if LinkedIn is not working for us?",
    a: "Then we swap it. Each service is a full service on its own, and any of them can change at the start of a month, to articles, AI search or outbound, without a new contract.",
  },
];

const ld = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "LinkedIn Authority",
    description: "Posts in your voice, a network made of buyers, and every person who engages followed up.",
    url: "https://bleedai.com/linkedin-authority/",
    provider: { "@type": "Organization", name: "BleedAI", url: "https://bleedai.com" },
  },
];

export default function LinkedinAuthorityPage() {
  return (
    <div className={`${jakarta.variable} bai-jakarta pp`}>
      <div className="bai bai-light">
        <Navigation light />
      </div>
      <main id="main">
        <LinkedInConcept />
      </main>
      <SiteFooterPaper fact="For B2B companies it runs outbound, LinkedIn, AI search, citations, branding and more, month to month." />
      {ld.map((o, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(o) }} />
      ))}
    </div>
  );
}
