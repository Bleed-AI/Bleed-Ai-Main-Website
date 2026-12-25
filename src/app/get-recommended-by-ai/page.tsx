import type { Metadata } from "next";
import GeoShell from "@/components/geo/GeoShell";
import GeoLive from "@/components/geo/live/GeoLive";
import { LIVE_FAQ } from "@/components/geo/live/liveData";
import { generateMetadata as buildMeta } from "@/lib/seo";

// SEO is unchanged from the live page: same title, description, path and H1 words (the H1 is in the ported markup).
export const metadata: Metadata = buildMeta({
  title: "Shortlisted by BleedAI",
  description: "Get recommended by ChatGPT, Claude, Perplexity and Google's AI, and get in front of the same buyers on LinkedIn. Done for you, month to month.",
  path: "/get-recommended-by-ai",
  noindex: false,
});

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: LIVE_FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

/** The approved animated page (geo-live-artifact), ported section by section. Generated from the artifact by the port script. */
export default function ShortlistedPage() {
  return (
    <GeoShell>
      <GeoLive />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </GeoShell>
  );
}
