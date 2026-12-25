import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { generateMetadata as buildMeta } from "@/lib/seo";
import Navigation from "@/components/Navigation";
import InboundEngine from "@/components/inbound/InboundEngine";
import FooterCompact from "@/components/FooterCompact";
import "../home-light.css";
import "@/components/shortlisted/paper-sub.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = buildMeta({
  title: "Inbound Engine by BleedAI",
  description: `Turn your website into a lead source: a homepage that converts, articles that rank, a tool on your site that collects leads, and LinkedIn posts sending buyers to it. Month to month.`,
  path: "/inbound-engine",
  noindex: false,
});

export default function InboundEnginePage() {
  return (
    <div className={`${jakarta.variable} bai-jakarta`}>
      <main className="bai bai-light paper-sub relative overflow-x-clip">
        <Navigation light />
        <InboundEngine />
      </main>
      <div className="bai">
        <FooterCompact />
      </div>
    </div>
  );
}
