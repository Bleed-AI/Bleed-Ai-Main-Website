import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { generateMetadata as buildMeta } from "@/lib/seo";
import InboundPage from "@/components/sprint/inbound/InboundPage";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = buildMeta({
  title: "Inbound: Turn Your Website Into a Lead Source",
  description: "A landing page that asks for the call, a calculator your buyers will use, giveaway posts that bring them to it, and up to one new article a week. Try the calculator and see the lead it sends.",
  path: "/inbound-engine",
  noindex: false,
});

export default function InboundEnginePage() {
  return <div className={jakarta.variable}><InboundPage /></div>;
}
