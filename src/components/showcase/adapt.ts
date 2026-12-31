// The engine's answer (campaign-master night/out/02/FOR-ROOM-01.md) made into what the screen draws (types.ts). One place that knows both.
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { BuildId } from "@/lib/free-build";
import type { Assistant, Kind, NamedData, Part, Run, SkeletonData, Step, StepKey } from "./types";

const KEYS: StepKey[] = ["company", "question", "named", "build", "skeleton"];
/** No dashes as punctuation, no left over [placeholder], no {FirstName}. */
export const tidy = (s: unknown, max = 600) => String(s ?? "").replace(/\s*[\u2013\u2014]\s*/g, ", ").replace(/[;,]?\s*[^.;]*\[[^\]]*\][^.;]*\.?/g, "").replace(/\s+/g, " ").trim().slice(0, max);
/** What an assistant said, for reading: links and footnote numbers out, every word of the answer kept. */
const said = (s: unknown) => String(s ?? "").replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\s*\[\d+(?:,\s*\d+)*\]/g, "").replace(/\*\*|__|^#+\s*/gm, "").replace(/\s*[\u2013\u2014]\s*/g, ", ").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
const parts = (a: any): Part[] => (Array.isArray(a) ? a : []).map((x) => ({ h: tidy(x.heading ?? x.h, 140), says: tidy(x.covers ?? x.says, 260) })).filter((x) => x.h);

/** A row of menu items or titles that the reader took for a sentence: nobody recognises it as their own words. */
const menu = (t: string) => { const w = t.split(/\s+/).filter((x) => /\p{L}/u.test(x)); return w.length > 4 && w.filter((x) => /^[^\p{L}]*\p{Lu}/u.test(x)).length / w.length > 0.8; };

function skeleton(d: any): SkeletonData {
  const a = d?.all ?? d ?? {}, out: SkeletonData = {};
  if (a.article?.title) out.article = { title: tidy(a.article.title, 160), opening: tidy(a.article.opening), sections: parts(a.article.sections) };
  if (a.ai?.title) out.ai = { title: tidy(a.ai.title, 160), opening: tidy(a.ai.opening), gap: tidy(a.ai.gap), questions: a.ai.questions, sections: parts(a.ai.sections) };
  if (a.outbound?.buyers?.length) out.outbound = { buyers: a.outbound.buyers.map((b: any) => ({ who: tidy(b.who, 160), why: tidy(b.sign ?? b.why, 220) })), email: a.outbound.email?.body ? { subject: tidy(a.outbound.email.subject, 90), body: String(a.outbound.email.body).replace(/\{+\s*First\s?Name\s*\}+/gi, "Sam").replace(/\[([^\]]*)\]/g, "$1").replace(/\s*[\u2013\u2014]\s*/g, ", ") } : undefined };
  if (a.linkedin && (a.linkedin.hook || a.linkedin.lines)) out.linkedin = { lines: a.linkedin.lines ?? [a.linkedin.hook, ...(a.linkedin.points ?? [])].map((x: string) => tidy(x)).filter(Boolean), ask: tidy(a.linkedin.ask_founder), visual: tidy(a.linkedin.visual, 240) };
  if (a.inbound && (a.inbound.title || a.inbound.name)) out.inbound = { kind: /land|page/i.test(a.inbound.kind ?? "") ? "landing-page" : "calculator", title: tidy(a.inbound.title ?? a.inbound.name, 140), asks: (a.inbound.asks ?? []).map((x: string) => tidy(x, 140)).filter(Boolean), gives: tidy(a.inbound.gives, 260) };
  // An article and "who AI names" both end in an article: when only one was planned, the other starts from it.
  if (!out.article && out.ai?.title) out.article = { title: out.ai.title, opening: out.ai.opening, sections: out.ai.sections };
  if (!out.ai && out.article) out.ai = { ...out.article };
  return out;
}
function named(d: any): NamedData {
  const seen: Assistant[] = (d?.assistants ?? []).map((a: any) => ({ name: a.label ?? a.name, names: a.state === "failed" || a.failed ? undefined : (a.names ?? []).map((n: string) => tidy(n, 70)), you: !!a.you, failed: a.state === "failed" || !!a.failed, answer: said(a.answer ?? a.start).slice(0, 12000), whole: !!a.answer && said(a.answer).length <= 12000, sources: a.sources, like: tidy(a.like, 70) || undefined }));
  const tally = d?.tally ?? d?.most_named?.map((m: any) => ({ name: tidy(m.name, 70), by: m.by.length, who: m.by }));
  const by = d?.you?.by ?? d?.named_you ?? seen.filter((a) => a.you).length;
  return { date: d?.date, assistants: seen, asked: d?.asked, tally, you: d?.you ?? (seen.length ? { named: by > 0, by } : undefined) };
}
/** Takes the engine's shape and our own made up one. */
export function adapt(j: any, site = ""): Run {
  const steps: Step[] = KEYS.map((key) => {
    const s = (j.steps ?? []).find((x: any) => x.key === key) ?? {}, d = s.data ?? {};
    const data = key === "named" ? named(d) : key === "skeleton" ? skeleton(d)
      : key === "company" ? { ...d, sells: tidy(d.sells, 120), buyers: tidy(d.buyers, 120), pages_read: d.pages_read ?? d.pages?.length, quotes: (d.quotes ?? []).map((q: any) => ({ ...q, text: tidy(q.text, 220) })).filter((q: any) => q.text && !menu(q.text)) }
      : key === "question" ? { ...d, question: tidy(d.question, 260), asker: tidy(d.asker, 90), others: (d.others ?? []).map((o: string) => tidy(o, 260)) } : d;
    return { key, state: s.state ?? "waiting", headline: tidy(s.headline, 220), lines: (s.lines ?? []).map((l: string) => tidy(l, 260)), data };
  });
  const p = j.pick, id = (p?.id ?? p?.build) as BuildId | undefined;
  return { id: j.id ?? "", host: j.host || site, company: tidy(j.company || (steps[0].data as { name?: string }).name, 60), state: j.state ?? "running", limit: j.limit, steps, pick: id ? { build: id, reason: tidy(p.reason, 320) } : undefined };
}
export const isKind = (k?: string | null): k is Kind => !!k && ["article", "ai", "outbound", "inbound", "linkedin"].includes(k);
