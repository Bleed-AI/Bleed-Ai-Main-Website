import type { Metadata } from "next";
import { generateMetadata as buildMeta, organizationSchema } from "@/lib/seo";
import About from "@/components/rb/about/About";

// The rebuild of 2 January 2027. The page before it: /before/about/. Location line: Taha's ruling of 7 November 2026.
export const metadata: Metadata = buildMeta({
  title: "About us: three people, two agents",
  description: "BleedAI is Taha, Sophiya and Shahwaiz, with two agents, Elara and Penn. Who you talk to, who does what on your work, and the story behind it.",
  path: "/about",
  keywords: ["about BleedAI", "Bleed AI team", "Taha Anwar", "done-for-you marketing team"],
});
const schema = { "@context": "https://schema.org", "@type": "AboutPage", url: "https://bleedai.com/about/", mainEntity: { ...organizationSchema, "@context": undefined, numberOfEmployees: { "@type": "QuantitativeValue", value: 3 } } };
export default function Page() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /><About /></>;
}
