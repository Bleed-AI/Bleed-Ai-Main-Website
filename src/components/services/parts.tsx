import type { CSSProperties, ReactNode } from "react";
import { Btn, Faq, FinalCta, PageHero, PaperShell, Section, SectionHead, Strip, Tag, TextLink, Ticks, type QA } from "@/components/paper";
import { FREE_BUILD, PRICING_LINK } from "@/lib/offer";
import { OUTCOMES, PACKAGES, HYBRID_PACKAGE, SLOTS, THEMES, slotById, slotHref } from "@/lib/slots";
import "./services.css";

/**
 * The parts every service page shares. Each page is its own file in ./pages/ and opens with its own object from ./scenes/.
 * Names, titles, monthly lines and months come from lib/slots.ts.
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
  return <>{title.slice(0, i)}<span className="whitespace-nowrap"><Strip>{on}</Strip>{mark}</span>{rest.slice(mark.length)}</>;
}

function Crumbs({ id }: { id: string }) {
  const s = slotById(id), t = THEMES.find((x) => x.id === s.theme)!;
  const schema = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Services", "/services/"], [t.name, `/services/#${t.id}`], [s.name, slotHref(id)]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `https://bleedai.com${path}` })) };
  return (
    <nav aria-label="Breadcrumb" className="sv-crumbs">
      <a href="/services/">Services</a><span aria-hidden="true">/</span><a href={`/services/#${t.id}`}>{t.name}</a><span aria-hidden="true">/</span><span aria-current="page">{s.name}</span>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </nav>
  );
}

/** The opening. `art` sits on the right; `stack` centres the words and gives the object the full width below. */
export function ServiceHero({ id, on, sub, art, stack }: { id: string; on: string; sub: ReactNode; art: ReactNode; stack?: boolean }) {
  const s = slotById(id), door = doorFor(id), soon = s.status === "soon";
  return (
    <PageHero stack={stack} above={<Crumbs id={id} />} title={<StripTitle title={s.title} on={on} />} sub={sub} art={art}
      actions={<><Btn href={door.href}>{door.label}</Btn>{soon ? <Tag>Coming soon</Tag> : <TextLink href="/book-call/">or book a call</TextLink>}</>} />
  );
}

const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
/** "a; b; c." becomes three lines. */
const lines = (t: string) => t.replace(/\.\s*$/, "").split(/;\s+/).map(cap);

/** What lands every month, and how the first three go: three pages off a wall calendar. */
export function Months({ id, seed = 3, title }: { id: string; seed?: number; title: string }) {
  const s = slotById(id);
  return (
    <Section id="months" tone="paper" seed={seed}>
      <SectionHead title={title} sub={`${s.monthly.replace(/\.\s*$/, "")}.`} />
      {s.months && (
        <ol className="sv-cal">
          {([1, 2, 3] as const).map((n) => (
            <li key={n} className="sv-leaf rv" style={{ "--d": `${(n - 1) * 90}ms`, "--rot": `${[-0.7, 0.5, -0.3][n - 1]}deg` } as CSSProperties}>
              <span className="sv-rings" aria-hidden="true"><i /><i /></span>
              <h3><span>Month</span> {n}</h3>
              <Ticks items={lines(s.months![n])} />
            </li>
          ))}
        </ol>
      )}
      {(s.pro || s.passThrough) && (
        <ul className="sv-notes">
          {s.pro && <li><b>Bigger version:</b> {s.pro.replace(/^Pro:\s*/i, "")}.</li>}
          {s.passThrough && <li><b>One outside cost:</b> {s.passThrough.label.replace(/, at cost$/i, "").toLowerCase().replace("linkedin", "LinkedIn")}. You pay what it costs us, nothing on top.</li>}
        </ul>
      )}
    </Section>
  );
}

/** Two honest columns: what we need from you, and what nobody should promise you. */
export function Straight({ need, wont, title }: { need: ReactNode[]; wont: ReactNode[]; title: string }) {
  return (
    <Section id="straight">
      <SectionHead title={title} />
      <div className="mt-10 grid gap-x-16 gap-y-12 md:grid-cols-2">
        <div className="rv"><h3 className="pp-h3 mb-5">What we need from you</h3><Ticks items={need} /></div>
        <div className="rv" style={{ "--d": "80ms" } as CSSProperties}><h3 className="pp-h3 mb-5">What we won&apos;t promise</h3><Ticks no items={wont} /></div>
      </div>
    </Section>
  );
}

/** Where this service sits: what it builds on, what builds on it, the packages that use it, and its neighbours. */
export function GoesWith({ id, line, title }: { id: string; line: ReactNode; title: string }) {
  const s = slotById(id), t = THEMES.find((x) => x.id === s.theme)!;
  const parent = s.parent ? slotById(s.parent) : null, kids = SLOTS.filter((x) => x.parent === id);
  const near = [...(parent ? [parent] : []), ...kids];
  const rest = SLOTS.filter((x) => x.theme === s.theme && x.id !== id && !near.includes(x));
  const outs = OUTCOMES.filter((o) => PACKAGES.some((p) => p.outcome === o.id && p.items.some((i) => i.slot === id)));
  const hybrid = !outs.length && HYBRID_PACKAGE.items.some((i) => i.slot === id);
  return (
    <Section id="goes-with">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <SectionHead title={title} sub={line} />
          <p className="mt-6 text-[16.5px] leading-[1.6]">You don&apos;t buy it alone and you don&apos;t have to pick it yourself. We run what moves the number and change the mix any month. <TextLink href={PRICING_LINK.href}>{PRICING_LINK.label}</TextLink></p>
        </div>
        <div className="sv-with rv">
          {parent && <p><span>Builds on</span><a href={slotHref(parent.id)}>{parent.name}</a></p>}
          {kids.length > 0 && <p><span>Add on top</span>{kids.map((k) => <a key={k.id} href={slotHref(k.id)}>{k.name}</a>)}</p>}
          {outs.length > 0 && <p><span>Part of</span>{outs.map((o) => <a key={o.id} href={o.href}>{o.name}</a>)}</p>}
          {hybrid && <p><span>Part of</span><a href="/services/">{HYBRID_PACKAGE.name}</a></p>}
          <p><span>More in {t.name}</span>{rest.map((k) => <a key={k.id} href={slotHref(k.id)}>{k.name}</a>)}</p>
        </div>
      </div>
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
