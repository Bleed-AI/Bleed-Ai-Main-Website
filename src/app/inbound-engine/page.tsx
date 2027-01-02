import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import Inbound from "@/components/rb/inbound/Inbound";

// The rebuild of 2 January 2027 (Taha's own notes, campaign-master sprint-2027-01/PAGE-SECTIONS.md version 3). The page before it: /before/inbound-engine/.
export const metadata: Metadata = buildMeta({
  title: "Inbound: Let Buyers Come to You",
  description: "We get you found on ChatGPT, Google and LinkedIn, build landing pages and free apps that get the visitor's name, and answer every lead. For B2B companies with small teams. Start with a free app.",
  path: "/inbound-engine",
  noindex: false,
});
export default function Page() { return <Inbound />; }
