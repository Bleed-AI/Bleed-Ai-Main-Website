import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { generateMetadata as buildMeta } from "@/lib/seo";
import Navigation from "@/components/Navigation";
import FooterCompact from "@/components/FooterCompact";
import PricingStyles from "@/components/pricing/PricingStyles";
import PricingHero from "@/components/pricing/PricingHero";
import PricingCards from "@/components/pricing/PricingCards";
import ComparePlans from "@/components/pricing/ComparePlans";
import BuilderToggle from "@/components/pricing/BuilderToggle";
import SlotBuilder from "@/components/pricing/SlotBuilder";
import SmallPrintFaq from "@/components/pricing/SmallPrintFaq";
import { money, SLOT_PRICE } from "@/lib/slots";
import "../home-light.css";
import "@/components/pricing/pricing-paper.css";

// Paper cut-out theme (branch paper-sub-pricing, 2026-12-24). Theme only: words, prices, sections and metadata are unchanged.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = buildMeta({
  title: "Pricing",
  description: `${money(SLOT_PRICE)} a service, every 4th service free. Pick a package, start from a ready plan or build your own, and swap any service, any month, to what's working. Month to month.`,
  path: "/pricing",
  noindex: false,
});

export default function PricingPage() {
  return (
    <div className={`${jakarta.variable} bai-jakarta`}>
      <main className="bai bai-light pr-paper relative overflow-x-clip">
        <PricingStyles />
        <Navigation light />
        <div className="pr-body">
        <PricingHero />
        <PricingCards />
        <ComparePlans />
        <BuilderToggle>
          <SlotBuilder />
        </BuilderToggle>
        <SmallPrintFaq />
        </div>
      </main>
      <div className="bai">
        <FooterCompact />
      </div>
    </div>
  );
}
