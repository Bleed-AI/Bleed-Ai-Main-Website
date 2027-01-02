import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import FreeBuildPage from "@/components/free-build/FreeBuildPage";

// The door every "Get your first build free" button leads to (Taha 2026-12-16 and 2026-12-17, DECISIONS #18 #33 #75).
export const metadata: Metadata = buildMeta({
  title: "Get your first build free",
  description: "Tell us who you are and what you want built. BleedAI makes one finished thing for your company, free, before you pay anything.",
  path: "/free-build",
  noindex: true,
});

export default function Page() {
  return <FreeBuildPage path="/before/free-build/" />;
}
