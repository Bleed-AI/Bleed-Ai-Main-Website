import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { generateMetadata as buildMeta } from "@/lib/seo";
import Navigation from "@/components/Navigation";
import Shortlisted from "@/components/Shortlisted";
import FooterCompact from "@/components/FooterCompact";
import { itemsSlotCount, money, packageById, priceFor } from "@/lib/slots";
import "../home-light.css";
import "@/components/shortlisted/paper-sub.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["400", "500", "600", "700"] });

const starter = packageById("shortlisted-starter")!;

export const metadata: Metadata = buildMeta({
  title: "Shortlisted by BleedAI",
  description: `Get recommended by ChatGPT, Claude, Perplexity and Google's AI, and get in front of the same buyers on LinkedIn. Done for you, from ${money(
    priceFor(itemsSlotCount(starter.items))
  )} a month, month to month.`,
  path: "/shortlisted",
  noindex: false,
});

export default function ShortlistedPage() {
  return (
    <div className={`${jakarta.variable} bai-jakarta`}>
      <main className="bai bai-light paper-sub relative overflow-x-clip">
        <Navigation light />
        <Shortlisted />
      </main>
      <div className="bai">
        <FooterCompact />
      </div>
    </div>
  );
}
