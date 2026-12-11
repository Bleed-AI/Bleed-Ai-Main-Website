/**
 * Homepage hero words, in ONE place (redesign branch redesign-hero-2026-12, 2026-12-11).
 *
 * To change the positioning, change ACTIVE_HERO below (one line). Every variant renders with the same layout.
 * To preview another variant without editing code: open /?hero=team or /?hero=shortlisted (or /?hero=seen).
 *
 * Rules for these words: headline under 10 words, subline one sentence or two short ones, no em or en dashes,
 * no claim that is not on the live site or in clients/bleedai/PROOF-AND-CREDIBILITY.md (campaign-master).
 */

export type HeroVariantId = "answer" | "seen" | "team" | "shortlisted";

/**
 * THE SWITCH.
 * "seen" = the 11 Dec direction (DECISIONS #5, #9, #10 in campaign-master clients/bleedai/strategy/direction-2026-12):
 *   lead with being seen and named, reaching buyers is part of the same story, a team not a tool, one goal.
 * "team" = the live site's line today. "shortlisted" = AI answers only, with the study line.
 * "answer" = option 1 of positioning/POSITIONING.md in that folder (12 Dec draft, section 3.2), the default now.
 *   That file also recommends "Book 15 minutes with Taha" as the one button; the site keeps the 2 free weeks button
 *   (live ruling of 2026-11-20) until Taha decides it on Saturday: see BUTTON below.
 */
export const ACTIVE_HERO: HeroVariantId = "answer";

export interface HeroVariant {
  /** Upright part of the headline (Clash Display). A "|" forces a line break on wide screens. */
  lead: string;
  /** Italic serif part of the headline, in Bleed red (the brand signature). Keep it to 2 or 3 words. */
  accent: string;
  /** One line under the headline. */
  sub: string;
  /** Optional small proof line under the price. Must be a sourced row of the proof sheet. */
  note?: string;
}

export const HERO_VARIANTS: Record<HeroVariantId, HeroVariant> = {
  answer: {
    lead: "Buyers ask ChatGPT first.|Are you",
    accent: "in the answer?",
    sub: "A team that does the work: articles AI can quote, your LinkedIn posts, outreach to the buyers asking.",
  },
  seen: {
    lead: "When buyers ask who to hire,",
    accent: "it's you",
    sub: "Our team gets your B2B company named in AI answers, posts on LinkedIn for you and reaches the buyers you want. You approve, we do the work.",
  },
  team: {
    lead: "The last marketing team",
    accent: "you'll ever hire",
    sub: "LinkedIn posts, articles, AI search and outreach for B2B companies. We do the work every month, you approve it.",
  },
  shortlisted: {
    lead: "Get named when buyers",
    accent: "ask AI",
    sub: "We get B2B companies recommended by ChatGPT, Claude and Perplexity, and seen on LinkedIn. Done for you every month, you approve it.",
    // PROOF-AND-CREDIBILITY.md 1b, AI search study (bleedai.com/blog/ai-search-citation-study-2026/). Say "providers".
    note: "In our study of 80 AI answers, no provider was named in more than 14 of them.",
  },
};

/** The one hero button. "trial" = Get 2 free weeks, done for you (live today). "call" = Book 15 minutes with Taha. */
export const BUTTON: "trial" | "call" = "trial";

export function heroVariant(id: string | null | undefined): HeroVariant {
  return id && id in HERO_VARIANTS ? HERO_VARIANTS[id as HeroVariantId] : HERO_VARIANTS[ACTIVE_HERO];
}
