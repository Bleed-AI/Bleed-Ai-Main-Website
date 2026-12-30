import { notFound } from "next/navigation";
import Stage from "@/components/lab/Stage";
import { SECTIONS, sectionOf } from "@/components/lab/registry";
export const dynamicParams = false;
export function generateStaticParams() { return SECTIONS.flatMap((s) => s.versions.map((v) => ({ section: s.id, version: v.id }))); }
export default async function LabVersion({ params }: { params: Promise<{ section: string; version: string }> }) {
  const { section, version } = await params;
  if (!sectionOf(section)?.versions.some((v) => v.id === version)) notFound();
  return <Stage section={section} version={version} />;
}
