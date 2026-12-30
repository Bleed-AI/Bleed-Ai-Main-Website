import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import InboundPage from "@/components/sprint/inbound/InboundPage";

export const metadata: Metadata = buildMeta({
  title: "Inbound: Turn Your Website Into a Lead Source",
  description: "A landing page that asks for the call, a calculator or quiz your buyers will use, giveaway posts that bring them to it, and up to one new article a week. Try the example and see the lead it sends.",
  path: "/inbound-engine",
  noindex: false,
});

export default function InboundEnginePage() {
  return <InboundPage />;
}
