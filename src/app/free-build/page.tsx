import type { Metadata } from "next";
import { PaperShell } from "@/components/paper";
import { generateMetadata as buildMeta } from "@/lib/seo";
import Free from "@/components/rb/free/Free";

// The door every free start leads to (Taha, 2 January 2027, campaign-master sprint-2027-01 DECISIONS S100, S105, S106). The page before it: /before/free-build/.
export const metadata: Metadata = buildMeta({
  title: "Your free start: one finished piece of work",
  description: "Pick one: an outbound campaign, a lead magnet app, a week of LinkedIn, an animated film, or who AI names instead of you. We make it free, before you pay anything.",
  path: "/free-build",
});
export default function Page() { return <PaperShell className="rb rb-free"><Free /></PaperShell>; }
