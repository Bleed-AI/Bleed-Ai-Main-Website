import ButtonNote from "@/components/free-build/ButtonNote";
import type { CSSProperties, ReactNode } from "react";
import { Btn, Faq, FinalCta, PageHero, PaperShell, Section, SectionHead, Strip, Tag, TextLink, Ticks, type QA } from "@/components/paper";
import { FREE_BUILD, PRICING_LINK } from "@/lib/offer";
import { lineFor } from "@/lib/service-lines";
import { OUTCOMES, PACKAGES, SLOTS, THEMES, slotById, slotHref } from "@/lib/slots";
import "./services.css";

/**
 * The parts every service page shares. Each page is its own file in ./pages/ and opens with its own object from ./scenes/.
 * Names and titles come from lib/slots.ts, the sentences about each month from lib/service-lines.ts.
 */

export const OUTBOUND_LIST = "Join the outbound list";

export function doorFor(id: string): { href: string; label: string } {
  const s = slotById(id);
  if (s.theme === "outbound") return { href: `${FREE_BUILD.href}?outcome=outbound`, label: OUTBOUND_LIST };
  return { href: s.status === "soon" ? FREE_BUILD.href : `${FREE_BUILD.href}?services=${id}:1`, label: FREE_BUILD.label };
}

/** The title from slots.ts with a few of its words on the red strip. The words in the page stay exactly the same. */
export function StripTitle({ title, on }: { title: string; on: string }) {
  const i = title.indexOf(on);
  if (i < 0) throw new Error(`"${on}" is not in the title "${title}"`);
  const rest = title.slice(i + on.length), mark = /^[,.]/.exec(rest)?.[0] ?? "";
  return <>{title.slice(0, i)}{mark === "," ? <Strip>{on},</Strip> : <span className="whitespace-nowrap"><Strip>{on}</Strip>{mark}</span>}{rest.slice(mark.length)}</>;
}

function Crumbs({ id }: { id: string }) {
  const s = slotById(id), t = THEMES.find((x) => x.id === s.theme)!;
  const schema = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Services", "/services/"], [t.name, `/services/#${t.id}`], [s.name, slotHref(id)]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `https://bleedai.com${path}` })) };
  return (
    <nav aria-label="Breadcrumb" className="sv-crumbs">
      <a href="/services/">Services</a><span aria-hidden="true">/</span><a className="is-mid" href={`/services/#${t.id}`}>{t.name}</a><span className="is-mid" aria-hidden="true">/</span><span aria-current="page">{s.name}</span>{s.status === "soon" && <Tag>Coming soon</Tag>}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </nav>
  );
}

/** The opening. `art` sits on the right; `stack` centres the words and gives the object the full width below. */
export function ServiceHero({ id, on, sub, art, stack }: { id: string; on: string; sub: ReactNode; art: ReactNode; stack?: boolean }) {
  const s = slotById(id), door = doorFor(id);
  return (
    <PageHero stack={stack} above={<Crumbs id={id} />} title={<StripTitle title={s.title} on={on} />} sub={sub} art={art}
      actions={<><Btn href={door.href}>{door.label}</Btn><TextLink href="/book-call/">or book a call</TextLink><ButtonNote list={door.label === OUTBOUND_LIST} soon={s.status === "soon"} /></>} />
  );
}

export type Look = "cal" | "film" | "tabs" | "press" | "post" | "ruler" | "pins" | "receipt" | "sheet" | "grow" | "strips" | "thread";
const TILT = [-0.6, 0.5, -0.4];

export function CostNote({ id }: { id: string }) {
  const { cost } = lineFor(id);
  return cost ? <p><b>One outside cost:</b> {cost}. You pay what it costs us, nothing on top.</p> : null;
}

/** What lands every month and how the first three go, drawn as the thing this page is about. */
export function Months({ id, look, seed = 3 }: { id: string; look: Look; seed?: number }) {
  const l = lineFor(id);
  return (
    <Section id="months" tone="paper" seed={seed}>
      <SectionHead title="The first three months" sub={l.month} />
      <ol className={`sv-plan is-${look}${look === "film" || look === "receipt" || look === "sheet" ? " rv" : ""}`}>
        {l.months!.map((items, i) => (
          <li key={i} className={look === "film" || look === "receipt" || look === "sheet" ? undefined : "rv"} style={{ "--d": `${i * 90}ms`, "--rot": `${TILT[i]}deg`, "--i": i } as CSSProperties}>
            {look === "cal" && <span className="sv-rings" aria-hidden="true"><i /><i /></span>}
            {look === "post" && <span className="sv-stamp" aria-hidden="true"><b>{i + 1}</b><svg viewBox="0 0 92 46"><path d="M2 8c10-6 18 6 28 0s18 6 28 0 18 6 28 0M2 20c10-6 18 6 28 0s18 6 28 0 18 6 28 0M2 32c10-6 18 6 28 0s18 6 28 0 18 6 28 0" /></svg></span>}
            <h3>Month {i + 1}</h3>
            <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul>
          </li>
        ))}
      </ol>
      {(l.larger || l.cost) && <div className="sv-notes">{l.larger && <p><b>In the <TextLink href={PRICING_LINK.href}>larger plan</TextLink>:</b> {l.larger}.</p>}<CostNote id={id} /></div>}
    </Section>
  );
}

/** One row of plain facts: what we need, what we can't promise, and what this works best with. */
export function Fit({ id, need, wont, line }: { id: string; need: ReactNode[]; wont: ReactNode[]; line: ReactNode }) {
  const s = slotById(id), t = THEMES.find((x) => x.id === s.theme)!;
  const parent = s.parent ? slotById(s.parent) : null, kids = SLOTS.filter((x) => x.parent === id);
  const near = [...(parent ? [parent] : []), ...kids];
  const rest = SLOTS.filter((x) => x.theme === s.theme && x.id !== id && !near.includes(x));
  const outs = OUTCOMES.filter((o) => PACKAGES.some((p) => p.outcome === o.id && p.items.some((i) => i.slot === id)));
  return (
    <Section id="fit">
      <div className="sv-fit">
        <div className="rv"><h2>What we need from you</h2><Ticks items={need} /></div>
        <div className="rv" style={{ "--d": "70ms" } as CSSProperties}><h2>What we can&apos;t promise</h2><Ticks no items={wont} /></div>
        <div className="rv" style={{ "--d": "140ms" } as CSSProperties}>
          <h2>Works best with</h2>
          <p>{line}</p>
          <p>It comes inside one monthly plan. We pick the mix with you and can change it any month. <TextLink href={PRICING_LINK.href}>{PRICING_LINK.label}</TextLink></p>
        </div>
      </div>
      <nav className="sv-near" aria-label="Related services">
        {outs.length > 0 && <p><span>Part of</span>{outs.map((o) => <a key={o.id} href={o.href}>{o.name}</a>)}</p>}
        <p><span>More in {t.name}</span>{[...near, ...rest].map((k) => <a key={k.id} href={slotHref(k.id)}>{k.name}</a>)}</p>
      </nav>
    </Section>
  );
}

export function Questions({ items, title = "Questions people ask." }: { items: QA[]; title?: string }) {
  return <Section id="faq" width="text"><SectionHead title={title} align="center" /><div className="mt-8"><Faq schema items={items} /></div></Section>;
}

/** Shell plus the ending. Everything between is the page's own. */
export function ServiceShell({ id, children }: { id: string; children: ReactNode }) {
  const outbound = slotById(id).theme === "outbound";
  return (
    <PaperShell className={`sv sv-${id}`}>
      {children}
      <FinalCta link={outbound ? { href: "/book-call/", label: "or book a call about outbound" } : undefined} />
    </PaperShell>
  );
}
