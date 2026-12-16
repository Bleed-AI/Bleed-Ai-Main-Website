import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import { ServiceIndex } from "@/components/svc/ServicePage";

// /services/ in the service-company look (2026-12-16, Notion 438ddcc6). The slot-model catalogue
// (components/slot-page/SlotIndex.tsx) is kept in the repo for history.
export const metadata: Metadata = buildMeta({
  title: "Services",
  description: "Everything BleedAI does for B2B companies: AI answer checks, articles, getting cited, LinkedIn posts and outreach, built into one plan around one goal. Your first build is free.",
  path: "/services",
  noindex: false,
});

export default function ServicesIndexPage() {
  return <ServiceIndex />;
}
