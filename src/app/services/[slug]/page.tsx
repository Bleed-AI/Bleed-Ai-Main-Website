import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { generateMetadata as buildMeta } from "@/lib/seo";
import ServicePage from "@/components/svc/ServicePage";
import { SLOTS } from "@/lib/slots";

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
    // No per-service price printed (direction call V6, 2026-12-11); the plan price is said on a call.
    description: `Every month: ${s.monthly.replace(/\.\s*$/, "")}. ${s.tooltip}`,
    path: `/services/${s.id}`,
    noindex: false,
  });
}

export default async function SlotRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!SLOTS.some((x) => x.id === slug)) notFound();
  return <ServicePage id={slug} />;
}
