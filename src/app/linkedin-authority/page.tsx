import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import { Plus_Jakarta_Sans, Shantell_Sans } from "next/font/google";
import Navigation from "@/components/Navigation";
import SiteFooterPaper from "@/components/SiteFooterPaper";
import "../home-light.css";
import "../paper.css";
import AuthorityPage from "@/components/sprint/authority/AuthorityPage";
import { FAQS } from "@/components/sprint/authority/faqs";

// Authority and branding (sprint of 30 December 2026). Same address as before. The page before it was LinkedInConcept.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["400", "500", "600", "700", "800"] });
// The handwriting of our own films, for red pen notes only.
const hand = Shantell_Sans({ subsets: ["latin"], variable: "--font-hand", display: "swap", weight: ["500"] });

const description = "Posts and animated films for your LinkedIn profile and your company page, every week, made from what you already know. You talk, we make it, you say yes.";

export const metadata: Metadata = buildMeta({
  title: "LinkedIn Posts and Films for Founders and Company Pages",
  description,
  path: "/linkedin-authority",
  noindex: false,
});

const ld = [
  { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.text } })) },
  { "@context": "https://schema.org", "@type": "Service", name: "Authority and branding", description, url: "https://bleedai.com/linkedin-authority/", provider: { "@type": "Organization", name: "BleedAI", url: "https://bleedai.com" } },
];

export default function LinkedinAuthorityPage() {
  return (
    <div className={`${jakarta.variable} ${hand.variable} bai-jakarta pp`}>
      <a href="#main" className="pp-skip">Skip to content</a>
      <div className="bai bai-light">
        <Navigation light />
      </div>
      <main id="main" className="bai bai-light"><AuthorityPage /></main>
      <SiteFooterPaper fact="For B2B companies it runs outbound, LinkedIn, AI search, citations, branding and more, month to month." />
      {ld.map((o, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(o) }} />
      ))}
    </div>
  );
}
