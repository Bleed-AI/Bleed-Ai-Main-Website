import type { Metadata } from "next";
import PaperShell from "@/components/paper/PaperShell";
import { jakarta } from "@/app/blog/_paper/font";
import AiPage from "@/components/sprint/ai/AiPage";
import { generateMetadata as buildMeta } from "@/lib/seo";

// Same address and title as before; the description lost LinkedIn, which this page no longer sells (sprint January 2027).
export const metadata: Metadata = buildMeta({
  title: "Get recommended by AI",
  description: "Get recommended by ChatGPT, Claude, Perplexity and Google's AI. We count who gets named, write the articles, fix your listings and ask the sites AI quotes. Done for you, month to month.",
  path: "/get-recommended-by-ai",
  noindex: false,
});

export default function Page() {
  return (
    <div className={jakarta.variable}>
      <PaperShell><AiPage /></PaperShell>
    </div>
  );
}
