import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FinalCta, PaperShell, Section, Strip, TextLink, Ticks } from "@/components/paper";
import Sample from "@/components/tools/Samples";
import ToolFrame from "@/components/tools/ToolFrame";
import { TOOLS } from "@/components/tools/tools";
import c from "@/components/tools/tools.module.css";
import { generateMetadata as buildMeta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => TOOLS.map((t) => ({ tool: t.id }));

export async function generateMetadata({ params }: { params: Promise<{ tool: string }> }): Promise<Metadata> {
  const { tool } = await params;
  const t = TOOLS.find((x) => x.id === tool);
  return t ? buildMeta({ title: t.title, description: t.description, path: `/free-tools/${t.id}`, noindex: false }) : {};
}

export default async function Page({ params }: { params: Promise<{ tool: string }> }) {
  const { tool } = await params;
  const t = TOOLS.find((x) => x.id === tool);
  if (!t) notFound();
  const [before, after] = t.name.split(t.on);
  return (
    <PaperShell>
      <header className={`pp-in ${c.hero}`}>
        <div className={c.words}>
          <h1 className="pp-h1">{before}<Strip>{t.on}</Strip>{after}</h1>
          <p className="pp-sub mt-5">{t.sub}</p>
          <div className={c.get}><h2>What comes out</h2><Ticks items={t.gives} /></div>
          <Sample id={t.id} />
          <p className={c.ask}>It&apos;s free. It asks for your name, work email and company first.</p>
        </div>
        <div><div className={c.box}><ToolFrame app={t.app} name={t.name} /></div></div>
      </header>
      <Section id="next"><div className={`${c.next} rv`}><p>{t.next.line}</p><TextLink href={t.next.href}>{t.next.label}</TextLink></div></Section>
      <FinalCta />
    </PaperShell>
  );
}
