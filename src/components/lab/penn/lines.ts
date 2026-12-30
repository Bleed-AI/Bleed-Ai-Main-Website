import type { Mood } from "./rig";
/**
 * How he feels in each part of the page, and the three parts he visits. A part is any element with data-penn="<key>", or else a section whose
 * heading matches. spot = what he goes and stands beside (the first one that is there), if there is empty room; everywhere else he stays home in
 * the corner and only his face changes. line = said once per visit, at a spot, if there is room for it.
 */
export type Part = { mood: Mood; spot?: string; line?: string; point?: string };
const BUTTON = ".k-btn[data-penn-cta], .hl-btn, a[href*='free-build'], button[type=submit]";
export const PARTS: Record<string, Part> = {
  hero: { mood: "waving", spot: ".hn-in | " + BUTTON, line: "I’m Penn, the AI here. Ask me anything." },
  ways: { mood: "curious" }, proof: { mood: "proud" }, team: { mood: "proud" }, part: { mood: "calm" }, films: { mood: "happy" }, results: { mood: "reading" }, penn: { mood: "calm" },
  why: { mood: "thinking" },
  how: { mood: "happy", spot: ".howA-price .k-h3 | " + BUTTON, line: "Launch is the best place to start. Ask me what’s in it." },
  founder: { mood: "calm" }, faq: { mood: "curious" },
  ending: { mood: "happy", spot: BUTTON, line: "The first one’s free.", point: BUTTON },
};
const ALSO: Record<string, string> = { outcomes: "ways", demos: "ways", testimonials: "proof", video: "proof", plan: "how", pricing: "how", price: "how", replies: "results", close: "ending", end: "ending", questions: "faq", taha: "founder" };
const HEADS: [RegExp, string][] = [[/question|ask (us|before)|\bfaq\b/i, "faq"], [/\$\s?\d|\bprice|\bcost|\bplans?\b|\bfree\b/i, "how"], [/i.m taha|founder/i, "founder"], [/result|wrote back|numbers/i, "results"], [/client|what they say/i, "proof"]];
export function partOf(el: Element | null): { key: string; part: Part } | null {
  if (!el) return null; const k = (el as HTMLElement).dataset.penn || el.id || ""; const key = PARTS[k] ? k : ALSO[k];
  if (key) return { key, part: PARTS[key] };
  const h = el.querySelector("h1,h2")?.textContent || ""; const m = el.querySelector("h1") ? "hero" : HEADS.find(([r]) => r.test(h))?.[1];
  return m ? { key: m, part: PARTS[m] } : null;
}
/** What he stands beside in this part: an empty place marked for him, else the first match of `spot` ("|" = in this order). */
export const anchorOf = (el: Element, p: Part): Element | null => el.querySelector("[data-penn-spot]") ?? (p.spot ? p.spot.split(" | ").map((q) => el.querySelector(q)).find(Boolean) ?? null : null);
