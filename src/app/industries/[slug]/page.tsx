import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import { generateMetadata as buildMeta } from "@/lib/seo";
import IndustryPage from "@/components/records/IndustryPage";
import type { Industry } from "@/components/records/industry";

const DIR = path.join(process.cwd(), "src/content/industries");

function getIndustry(slug: string): Industry | null {
  const file = path.join(DIR, `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8")) as Industry;
}

export function generateStaticParams() {
  const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith(".json")) : [];
  return files.map((f) => ({ slug: f.replace(/\.json$/, "") }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = getIndustry(slug);
  return buildMeta({
    title: data?.title ?? "Industries",
    description: data ? `${data.title}. ${data.buyers}` : "Outbound built for your industry.",
    path: `/industries/${slug}`,
    noindex: true,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = getIndustry(slug);
  if (!data) notFound();
  return <IndustryPage data={data} />;
}
