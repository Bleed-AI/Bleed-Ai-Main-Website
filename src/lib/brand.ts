/**
 * The one sentence that says what BleedAI is, and the fact sentence it is always paired with.
 * The wording is the owner's, word for word. Change it here and nowhere else, and only with his say.
 *
 * Why one constant: AI assistants and directories quote a company in the words they find most often, so every place
 * that describes BleedAI in a sentence reads these two strings unchanged. Render each one as the ONLY child of its
 * element (no <span>, <em> or extra text mixed in), so the sentence sits in the HTML as one unbroken piece of text.
 *
 * Read by: app/layout.tsx (homepage meta description), lib/seo.ts (Organization description),
 * components/home/FaqLight.tsx (first question on the homepage), components/SiteFooter.tsx (every page),
 * app/blog/[slug]/page.tsx (author box on every post).
 * The same two sentences open every directory profile.
 */
export const DEFINING_SENTENCE =
  "BleedAI is the last marketing team you'll ever hire: it measures what is actually growing your business and moves its effort there every month, without changing what you pay.";

/** The second half of the defining sentence, for use right under the headline. */
export const TAGLINE = "It measures what is actually growing your business and moves its effort there every month, without changing what you pay.";

/** Category and terms. No price in this sentence: prices live on /pricing/ only. */
export const FACT_SENTENCE = `For B2B companies it runs outbound, LinkedIn, AI search, citations, branding and more, month to month.`;

/** Both sentences as one description (meta description, structured data). */
export const BRAND_DESCRIPTION = `${DEFINING_SENTENCE} ${FACT_SENTENCE}`;
