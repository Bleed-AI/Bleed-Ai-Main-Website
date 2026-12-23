import Reveal from "@/components/Reveal";
import ProofBlock from "@/components/home/ProofBlock";
import HomeMotion from "@/components/home/HomeMotion";
import {
  HYBRID_PACKAGE,
  OUTCOMES,
  PACKAGES,
  SLOT_PRICE,
  SLOTS,
  THEMES,
  TRIAL,
  customiseHref,
  itemsSlotCount,
  money,
  priceFor,
  slotById,
  type PackageItem,
  unitLabel,
  type Slot,
} from "@/lib/slots";
import ServiceSample from "./ServiceSample";
import { PaperChip } from "./PaperBits";
import { GiftCard, ServiceFaq, type Faq } from "./PaperGift";
import "./slot-paper.css";

// The outbound pages button while outbound is waitlist only (rulings #32 and #38), as on /outbound.
const OUTBOUND_LIST = "Join the outbound list";

function passThroughText(s: Slot): string | null {
  const p = s.passThrough;
  if (!p) return null;
  return p.unit === "month" ? `${money(p.amount)} a month` : `${money(p.amount)} a target`;
}

/** "LinkedIn posts from BleedAI: $495 a month, month to month." No verb, so plural names read right.
 *  Sticker price only (no trial, no free service). */
export function servicePriceSentence(s: Slot): string {
  const price = money(SLOT_PRICE * s.weight);
  const pass = passThroughText(s);
  const extra = pass ? `, plus ${pass} passed through at cost` : "";
  const soon = s.status === "soon" ? " (coming soon)" : "";
  return `${s.name} from BleedAI${soon}: ${price} a month${extra}, month to month.`;
}

function stripPro(t: string): string {
  const r = t.replace(/^Pro:\s*/i, "");
  return r.charAt(0).toUpperCase() + r.slice(1);
}

interface PkgRef {
  id: string;
  name: string;
  pitch: string;
  items: PackageItem[];
  outcomeName: string | null;
  outcomeHref: string | null;
}

function packagesWith(id: string): PkgRef[] {
  const out: PkgRef[] = [];
  for (const p of PACKAGES) {
    if (!p.items.some((x) => x.slot === id)) continue;
    const o = OUTCOMES.find((x) => x.id === p.outcome);
    out.push({ id: p.id, name: p.name, pitch: p.pitch, items: p.items, outcomeName: o?.name ?? null, outcomeHref: o?.href ?? null });
  }
  if (HYBRID_PACKAGE.items.some((x) => x.slot === id)) {
    out.push({ id: HYBRID_PACKAGE.id, name: HYBRID_PACKAGE.name, pitch: HYBRID_PACKAGE.pitch, items: HYBRID_PACKAGE.items, outcomeName: null, outcomeHref: null });
  }
  return out;
}

function Arrow() {
  return (
    <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  );
}

function PlanCard({ p, sid }: { p: PkgRef; sid: string }) {
  const n = itemsSlotCount(p.items);
  return (
    <div className="sp-card flex flex-col">
      {p.outcomeName && p.outcomeHref ? (
        <a href={p.outcomeHref} className="sp-ul mb-1 text-[14px]">{p.outcomeName}</a>
      ) : (
        <span className="mb-1 text-[14px] font-semibold text-[color:var(--sub)]">Mixed plan</span>
      )}
      <h3 className="sp-h3">{p.name}</h3>
      <p className="sp-small mt-1">{p.pitch}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {p.items.map((it) => {
          const on = it.slot === sid;
          return (
            <span key={it.slot} className={`sp-tag ${on ? "sp-tag-on" : ""}`} style={{ fontSize: 12, fontWeight: on ? 600 : 500, padding: "4px 10px" }}>
              {(it.qty ?? 1) > 1 ? `${it.qty} x ` : ""}
              {slotById(it.slot).name}
            </span>
          );
        })}
      </div>
      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <span className="text-[14px] text-[color:var(--ink)]">
          <span className="text-[20px] font-semibold">{money(priceFor(n))}</span>
          <span className="text-[color:var(--sub)]"> a month, {unitLabel(n)}</span>
        </span>
        <a href={customiseHref(p.id)} className="sp-link" style={{ minHeight: 44, display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>Customise &rarr;</a>
      </div>
    </div>
  );
}

export default function SlotPage({ id }: { id: string }) {
  const s = slotById(id);
  const theme = THEMES.find((t) => t.id === s.theme)!;
  const parent = s.parent ? slotById(s.parent) : null;
  const children = SLOTS.filter((x) => x.parent === s.id);
  const siblings = SLOTS.filter((x) => x.theme === s.theme && x.id !== s.id && x.id !== parent?.id && !children.some((c) => c.id === x.id));
  const pkgs = packagesWith(s.id);
  const soon = s.status === "soon";
  const pass = passThroughText(s);
  const addHref = `/pricing/?slots=${s.id}:1#builder`;
  // Outbound is waitlist only until its live switch is on (rulings #32 and #38): no free weeks promised on its pages.
  const waitlist = s.theme === "outbound";
  const trialHref = waitlist ? `${TRIAL.href}?outcome=outbound` : soon ? TRIAL.href : `${TRIAL.href}?services=${s.id}:1`;
  // One plain, quotable sentence with the name and the sticker price, built as a single string so it is
  // one text node in the HTML (AI assistants quote provider pages; campaign-master Notion 41addcc6-efa6-812c).
  const priceSentence = servicePriceSentence(s);

  // Short casual answers. Every fact is already on the live site (FaqLight.tsx, the old service page, pricing-structure).
  const faqs: Faq[] = [
    { q: "What do I get every month?", a: s.monthly },
    { q: "Do I approve the work?", a: "Yep. Our AI agents do most of the production, and you approve every piece before it goes out." },
    { q: "Can I swap it later?", a: "Yep. Swap it for any other service next month. Same team, same bill." },
    { q: "Is there a contract?", a: "Nope. Month to month, cancel whenever." },
    waitlist
      ? { q: "When does outbound open?", a: "In small groups. Join the list and we tell you when your inboxes are ready." }
      : soon
        ? { q: "Why does it say Soon?", a: "We are still finishing it, so you cannot run it yet. Start with a live service today, and ask about this one on your call." }
        : { q: "What is the free first build?", a: "One finished piece of work, free, for B2B companies that already sell. If the service works for you, keep it at the founding price. If it doesn't, swap it for another." },
  ];

  return (
    <>
      {/* One line, one button, the work moving beside it */}
      <section className="sp-hero">
        <div className="sp-in grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
          <div className="min-w-0">
            <nav aria-label="Breadcrumb" className="sp-crumb mb-5">
              <a href="/services/">Services</a>
              <span>/</span>
              <a href={`/services/#${theme.id}`}>{theme.name}</a>
              <span>/</span>
              <span className="text-[color:var(--ink)]">{s.name}</span>
            </nav>
            <h1 className="sp-h1 sp-h1-s">{s.title}</h1>
            <p className="sp-sub mt-5 max-w-[520px]">{s.monthly}</p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <a href={trialHref} className="hl-btn group">
                {waitlist ? OUTBOUND_LIST : soon ? TRIAL.label : `Try this service free`}
                <Arrow />
              </a>
              {!soon && <a href={addHref} className="sp-link inline-flex min-h-[44px] items-center">Add it to your plan</a>}
              {soon && <a href="/pricing/#builder" className="sp-link inline-flex min-h-[44px] items-center">See the live services</a>}
            </div>
            <p className="sp-small mt-4">{priceSentence}</p>
          </div>
          <div className="min-w-0">
            <ServiceSample id={s.id} theme={s.theme} />
          </div>
        </div>
      </section>

      {/* Proof right under the hero (homepage proof block, unchanged) */}
      <div className="sp-proof"><ProofBlock part="video" /></div>

      {/* What you get, in four lines */}
      <section className="sp-sec">
        <div className="sp-in grid items-start gap-10 lg:grid-cols-[1.2fr_1fr]">
          <Reveal className="min-w-0">
            <h2 className="sp-h2s">How it works.</h2>
            <p className="sp-sub mt-3" style={{ color: "var(--ink)" }}>{s.tooltip}</p>
            <ul className="sp-list mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Run end to end by our team",
                "You approve the work before it goes out",
                "A short report every month on what it produced",
                "Swap it for any other service next month",
              ].map((x) => (
                <li key={x}>
                  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                    <path d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 111.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z" />
                  </svg>
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100} className="min-w-0">
            {(s.pro || s.volume || pass) && (
              <div className="grid gap-4">
                {s.pro && (
                  <div className="sp-paper">
                    <div className="mb-1 text-[15px] font-semibold text-[color:var(--ink)]">Pro <span className="sp-red">+1 service</span></div>
                    <p className="text-[15px] leading-snug text-[color:var(--ink)]">{stripPro(s.pro)}</p>
                  </div>
                )}
                {s.volume && (
                  <div className="sp-paper">
                    <div className="mb-1 text-[15px] font-semibold text-[color:var(--ink)]">More volume</div>
                    <p className="text-[15px] leading-snug text-[color:var(--ink)]">{s.volume}</p>
                  </div>
                )}
                {pass && s.passThrough && (
                  <div className="sp-paper">
                    <div className="mb-1 text-[15px] font-semibold text-[color:var(--ink)]">Passed through at cost</div>
                    <p className="text-[15px] leading-snug text-[color:var(--ink)]">
                      {s.passThrough.label.replace(/, at cost$/i, "")}: {pass}
                    </p>
                  </div>
                )}
              </div>
            )}
            <div className={(s.pro || s.volume || pass) ? "mt-6" : ""}>
              <div className="sp-small mb-2">{parent || children.length > 0 ? "Works with" : `More in ${theme.name}`}</div>
              <div className="flex flex-wrap gap-2">
                {parent && <PaperChip id={parent.id} />}
                {children.map((c) => <PaperChip key={c.id} id={c.id} />)}
                {siblings.slice(0, parent || children.length ? 3 : 6).map((c) => <PaperChip key={c.id} id={c.id} size="sm" />)}
              </div>
              <a href="/services/" className="sp-link mt-4 inline-flex min-h-[44px] items-center">See every service &rarr;</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* All-in-one line + the every 4th service free gift, big */}
      <section className="sp-sec">
        <GiftCard />
      </section>

      {/* Plans with this service: four visible, the rest behind a toggle */}
      {pkgs.length > 0 && (
        <section className="sp-sec">
          <div className="sp-in">
            <h2 className="sp-h2s mb-8">Plans with this service.</h2>
            <div className="grid gap-x-7 gap-y-8 sm:grid-cols-2">
              {pkgs.slice(0, 4).map((p) => <PlanCard key={p.id} p={p} sid={s.id} />)}
            </div>
            {pkgs.length > 4 && (
              <details className="sp-more mt-8">
                <summary className="sp-link">More plans</summary>
                <div className="mt-8 grid gap-x-7 gap-y-8 sm:grid-cols-2">
                  {pkgs.slice(4).map((p) => <PlanCard key={p.id} p={p} sid={s.id} />)}
                </div>
              </details>
            )}
          </div>
        </section>
      )}

      <section className="sp-sec">
        <ServiceFaq items={faqs} />
      </section>

      {/* Closing ask */}
      <section className="sp-sec sp-last">
        <Reveal className="sp-final mx-auto max-w-[680px]">
          <h2 className="sp-h2">
            {waitlist ? (
              <>
                Outbound email is opening in <span className="sp-em">small groups.</span>
              </>
            ) : (
              <>
                Try it before you <span className="sp-em">pay for it.</span>
              </>
            )}
          </h2>
          <p className="sp-sub mx-auto mt-4 max-w-xl">
            {waitlist
              ? "Join the list and we tell you when your inboxes are ready."
              : `Your first build is free. If the service works for you, keep it at the founding price. If it doesn't, swap it for another.`}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4">
            <a href={trialHref} className="hl-btn group">
              {waitlist ? OUTBOUND_LIST : TRIAL.label}
              <Arrow />
            </a>
            <a href="/pricing/" className="sp-link inline-flex min-h-[44px] items-center">See pricing</a>
          </div>
        </Reveal>
      </section>
      <HomeMotion />
    </>
  );
}
