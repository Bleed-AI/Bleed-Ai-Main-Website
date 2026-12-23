import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import FreeBuildPage from "@/components/free-build/FreeBuildPage";

// An older address of the free build page. The canonical points to /free-build/.
export const metadata: Metadata = buildMeta({
  title: "Get your first build free",
  description: "Tell us who you are and what you want built. BleedAI makes one finished thing for your company, free, before you pay anything.",
  path: "/free-build",
});

export default function Page() {
  return <FreeBuildPage path="/trial/" />;
}
