import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import Outbound from "@/components/rb/outbound/Outbound";

// The rebuild of 2 January 2027 (Taha's own notes, campaign-master sprint-2027-01/PAGE-SECTIONS.md version 3). The page before it: /before/outbound/.
export const metadata: Metadata = buildMeta({
  title: "Outbound: email and LinkedIn that end in a call",
  description: "We find your buyers, write to them on email and LinkedIn, and answer until there is a call. For B2B companies with small teams. Start with a free campaign.",
  path: "/outbound",
  noindex: false,
});
export default function Page() { return <Outbound />; }
