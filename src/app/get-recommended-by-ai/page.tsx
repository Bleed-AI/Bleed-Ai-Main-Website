import type { Metadata } from "next";
import Ai from "@/components/rb/ai/Ai";
import { generateMetadata as buildMeta } from "@/lib/seo";

// The rebuild of 2 January 2027. Same address, title and questions schema as before, for search. The page before it: /before/get-recommended-by-ai/.
export const metadata: Metadata = buildMeta({
  title: "Get recommended by AI",
  description: "Get recommended by ChatGPT, Claude, Perplexity and Google's AI. We count who gets named, write the articles, fix your listings and ask the sites AI quotes. Done for you, month to month.",
  path: "/get-recommended-by-ai",
  noindex: false,
});
export default function Page() { return <Ai />; }
