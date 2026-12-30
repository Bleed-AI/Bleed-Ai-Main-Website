import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { generateMetadata as buildMeta } from "@/lib/seo";
import { outcomeById } from "@/lib/slots";
import OutboundPage from "@/components/sprint/outbound/OutboundPage";

// Outbound, sprint January 2027 (Taha 30 Dec 2026). Markup lives in src/components/sprint/outbound/. The waiting list is gone:
// the ask is 25 buyers, free, through the free build form. The older concept stays in src/components/outbound/ until Sophiya says otherwise.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["400", "500", "600", "700"] });
const outcome = outcomeById("outbound");

export const metadata: Metadata = buildMeta({
  title: `${outcome.name}: ${outcome.title}`,
  description:
    "Meetings with buyers you picked. We find the companies that fit, write to the person who decides by email and LinkedIn, and answer every email reply. See 25 of your buyers free.",
  path: "/outbound",
  noindex: false,
});

export default function Page() {
  return <div className={jakarta.variable}><OutboundPage /></div>;
}
