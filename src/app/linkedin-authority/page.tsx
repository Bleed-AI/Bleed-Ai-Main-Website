import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import Authority from "@/components/rb/authority/Authority";

// The rebuild of 2 January 2027 (Taha's own notes, campaign-master sprint-2027-01/PAGE-SECTIONS.md version 3). The page before it: /before/linkedin-authority/.
export const metadata: Metadata = buildMeta({
  title: "LinkedIn posts, films and comments for founders",
  description: "You talk for 30 minutes. We write the LinkedIn posts, draw the short films and comment where your buyers read, so they know your name before they need you. Start with a free week.",
  path: "/linkedin-authority",
  noindex: false,
});
export default function Page() { return <Authority />; }
