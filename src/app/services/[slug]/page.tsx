import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { generateMetadata as buildMeta } from "@/lib/seo";
import Navigation from "@/components/Navigation";
import FooterCompact from "@/components/FooterCompact";
import SlotPage, { servicePriceSentence } from "@/components/slot-page/SlotPage";
import { SLOTS } from "@/lib/slots";
import { Plus_Jakarta_Sans } from "next/font/google";
import "../../home-light.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["400", "500", "600", "700"] });

export function generateStaticParams() {
  return SLOTS.map((s) => ({ slug: s.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = SLOTS.find((x) => x.id === slug);
  if (!s) return {};
  return buildMeta({
    title: `${s.name}: ${s.title}`,
    // Price first, as text, so a snippet or an AI answer carries it (campaign-master Notion 41addcc6-efa6-812c).
    description: `${servicePriceSentence(s)} Every month: ${s.monthly.replace(/\.\s*$/, "")}. ${s.tooltip}`,
    path: `/services/${s.id}`,
    noindex: false,
  });
}

export default async function SlotRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!SLOTS.some((x) => x.id === slug)) notFound();
  return (
    <div className={`${jakarta.variable} bai-jakarta`}>
      <main className="bai bai-light relative overflow-x-clip">
        <Navigation light />
        <SlotPage id={slug} />
      </main>
      <div className="bai">
        <FooterCompact />
      </div>
    </div>
  );
}
