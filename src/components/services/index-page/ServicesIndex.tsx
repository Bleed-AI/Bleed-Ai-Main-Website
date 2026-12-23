import type { CSSProperties } from "react";
import { Btn, FinalCta, PageHero, PaperShell, Section, SectionHead, Strip, Tag, TextLink } from "@/components/paper";
import { FREE_BUILD, PRICING_LINK } from "@/lib/offer";
import { lineFor } from "@/lib/service-lines";
import { OUTCOMES, SLOTS, THEMES, slotHref, type Slot, type ThemeId } from "@/lib/slots";
import sizes from "./thumbs.json";
import c from "./ServicesIndex.module.css";

/** The whole menu. Every picture is the object that service's own page opens with. */
const SIZES = sizes as unknown as Record<string, [number, number] | undefined>;
const FIRST: Record<ThemeId, string> = { linkedin: "linkedin-posts", website: "ai-search", outbound: "email-campaign" };
/** Where the small pictures look: zoom, then the point to keep, across and down in percent. */
const CROP: Record<string, [number, number, number]> = {
  "lead-magnet-posts": [1.12, 45, 25], "post-engagers": [1.85, 100, 12], "network-growth": [1.55, 100, 100], "competitor-engagers": [1.1, 50, 0],
  video: [1.95, 96, 18], "video-repurpose": [1.75, 82, 8], "smart-engagement": [1.8, 4, 62], articles: [1.55, 100, 24], citations: [1.3, 0, 92],
  "lead-magnet-app": [1.8, 96, 84], "page-revamp": [1.45, 45, 16], "buyer-list": [1.15, 40, 60], "linkedin-outreach": [2.05, 2, 26],
  "direct-mail": [1.4, 52, 28], "website-visitors": [1.75, 6, 22], "job-signals": [1.35, 8, 92], reactivation: [1.12, 50, 70],
};
const PILE = ["direct-mail", "citations", "ai-search", "job-signals", "linkedin-posts"];

function Thumb({ id, eager }: { id: string; eager?: boolean }) {
  const [w, h] = SIZES[id] ?? [640, 440];
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/images/services/thumbs/${id}.webp`} alt="" width={w} height={h} loading={eager ? "eager" : "lazy"} decoding="async" />;
}

function Row({ s, big, i }: { s: Slot; big?: boolean; i: number }) {
  const [z, x, y] = CROP[s.id] ?? [1, 50, 0];
  return (
    <li className={`${big ? c.big : c.row} rv`}>
      <a href={slotHref(s.id)}>
        <span className={c.pic} style={{ "--rot": `${[-1.1, 0.9, -0.6, 1.2][i % 4]}deg`, ...(big ? {} : { "--z": z, "--at": `${x}% ${y}%` }) } as CSSProperties}><span><Thumb id={s.id} /></span></span>
        <span className={c.txt}>
          <span className={c.name}>{s.name}{s.status === "soon" && <Tag>Coming soon</Tag>}</span>
          <h3>{s.title}</h3>
          <span className={c.month}>{lineFor(s.id).month}</span>
        </span>
      </a>
    </li>
  );
}

export default function ServicesIndex() {
  return (
    <PaperShell>
      <PageHero
        title={<>Pick your services. <Strip>Swap any</Strip> of them, any month.</>}
        sub="Twenty kinds of work, one team and one monthly plan. You don't need to know which ones you need: we start with the few that fit and change the mix every month."
        actions={<><Btn href={FREE_BUILD.href}>{FREE_BUILD.label}</Btn><TextLink href={PRICING_LINK.href}>{PRICING_LINK.label}</TextLink></>}
        art={<div className={c.fan} aria-hidden="true">{PILE.map((id, i) => <span key={id} className={c[`f${i}`]}><b>{SLOTS.find((s) => s.id === id)!.name}</b><Thumb id={id} eager /></span>)}</div>}
      />

      <Section id="start-from">
        <SectionHead title="Know what you want to happen? Start there." />
        <ul className={c.wants}>
          {OUTCOMES.map((o) => <li key={o.id} className="rv"><a href={o.href}><b>{o.title}</b><span>{o.summary}</span></a></li>)}
        </ul>
      </Section>

      {THEMES.map((t, k) => {
        const all = SLOTS.filter((s) => s.theme === t.id), lead = all.find((s) => s.id === FIRST[t.id])!, rest = all.filter((s) => s !== lead);
        return (
          <Section key={t.id} id={t.id} tone={k === 1 ? "paper" : "white"} seed={k * 5 + 2} className="scroll-mt-16">
            <SectionHead title={t.name} sub={t.blurb} />
            <ul className={c.list}><Row s={lead} big i={k} />{rest.map((s, i) => <Row key={s.id} s={s} i={i} />)}</ul>
          </Section>
        );
      })}

      <FinalCta />
    </PaperShell>
  );
}
