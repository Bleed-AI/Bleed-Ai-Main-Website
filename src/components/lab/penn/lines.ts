import type { Mood } from "./rig";
/**
 * What he does in each part of the page. A part is any element with data-penn="<key>", or else a section whose heading matches.
 * One line per part, once per visit, and only where there is room for it. quiet = he never talks over a client's own words.
 */
export type Part = { mood: Mood; line?: string; point?: string; quiet?: boolean };
export const PARTS: Record<string, Part> = {
  hero: { mood: "waving", line: "Hi, I'm Penn. I'm AI, and I know this place well. Ask me anything." },
  ways: { mood: "curious", line: "Tell me what you sell. I'll tell you where I'd start." },
  proof: { mood: "proud", quiet: true },
  results: { mood: "reading", quiet: true },
  how: { mood: "happy", line: "You see finished work before you pay anything.", point: "a[href*='free-build']" },
  price: { mood: "thinking", line: "Launch is the best place to start. Ask me what's in it.", point: "a[href*='pricing']" },
  founder: { mood: "waving", line: "That's Taha. He takes the calls himself." },
  team: { mood: "proud", line: "I'm not one of the three. I'm the one who doesn't sleep." },
  part: { mood: "happy", line: "Go on, press Approve. Nothing here is real." },
  films: { mood: "happy", quiet: true },
  why: { mood: "thinking", line: "I'm AI too. Ask me what I can't do." },
  faq: { mood: "curious", line: "Or skip the list and ask me." },
  close: { mood: "celebrating", line: "One finished piece of work, free.", point: "a[href*='free-build']" },
};
const ALSO: Record<string, string> = { outcomes: "ways", demos: "ways", testimonials: "proof", video: "proof", plan: "price", pricing: "price", replies: "results", ending: "close", end: "close", questions: "faq", taha: "founder" };
const HEADS: [RegExp, string][] = [[/question|ask (us|before)|\bfaq\b/i, "faq"], [/\$\s?\d|\bprice|\bcost|\bplans?\b/i, "price"], [/\bfree\b/i, "how"], [/i'm taha|founder/i, "founder"], [/result|wrote back|numbers/i, "results"], [/client|what they say/i, "proof"]];
export function partOf(el: Element | null): { key: string; part: Part } | null {
  if (!el) return null; const k = (el as HTMLElement).dataset.penn || el.id || ""; const key = PARTS[k] ? k : ALSO[k];
  if (key) return { key, part: PARTS[key] };
  const h = el.querySelector("h1,h2")?.textContent || ""; const m = el.querySelector("h1") ? "hero" : HEADS.find(([r]) => r.test(h))?.[1];
  return m ? { key: m, part: PARTS[m] } : null;
}
