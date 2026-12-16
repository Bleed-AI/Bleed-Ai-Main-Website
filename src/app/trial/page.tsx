import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import FreeBuildPage from "@/components/svc/FreeBuildPage";

// The old /trial/ address (cold emails and old posts link here). The 2 free weeks are retired (Taha 2026-12-16,
// DECISIONS #18 #33): this address now shows the free build page. The old trial page is in git history (main, 484282b).
export const metadata: Metadata = buildMeta({
  title: "Get your first build free",
  description: "Tell us who you are and what you want built. BleedAI makes one finished thing for your company, free, before you pay anything.",
  path: "/free-build",
});

export default function Page() {
  return <FreeBuildPage path="/trial/" />;
}
