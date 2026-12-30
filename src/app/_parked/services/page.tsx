import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { generateMetadata as buildMeta } from "@/lib/seo";
import Navigation from "@/components/Navigation";
import FooterCompact from "@/components/FooterCompact";
import SlotIndex from "@/components/slot-page/SlotIndex";
import "@/app/home-light.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = buildMeta({
  title: "Every service",
  description: "Every marketing service BleedAI runs, grouped by LinkedIn, website and AI search, and outbound. Each one is a full service on its own. Pick what you want most. Move the work to what's working, any month, at the same price.",
  path: "/services",
  noindex: false,
});

export default function ServicesIndexPage() {
  return (
    <div className={`${jakarta.variable} bai-jakarta`}>
      <main className="bai bai-light relative overflow-x-clip">
        <Navigation light />
        <SlotIndex />
      </main>
      <div className="bai">
        <FooterCompact />
      </div>
    </div>
  );
}
