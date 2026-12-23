import type { Metadata } from "next";
import ServicesIndex from "@/components/services/index-page/ServicesIndex";
import { generateMetadata as buildMeta } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "Every service",
  description: "Every marketing service BleedAI runs, grouped by LinkedIn, website and AI search, and outbound. Each one is a full service on its own. Pick your services. Swap any service, any month, to what's working.",
  path: "/services",
  noindex: false,
});

export default function Page() {
  return <ServicesIndex />;
}
