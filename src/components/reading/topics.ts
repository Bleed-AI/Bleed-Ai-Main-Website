import type { Point, PostSummary } from '@/lib/blog';

/** The shelves of the article list. A post lands on the first one whose words are in its address. */
export type Topic = { id: 'tools' | 'linkedin' | 'ai' | 'email'; name: string; line: string; match: RegExp; doors: string[] };

export const TOPICS: Topic[] = [
  {
    id: 'ai',
    name: 'What AI recommends',
    line: 'Who ChatGPT, Claude, Perplexity and Google name when somebody asks who to hire.',
    match: /chatgpt|(^|-)ai-|crawler|perplexity|gemini|claude/,
    doors: [
      "We'll check who ChatGPT names for your buyers and write one article aimed at the biggest gap. Free, no card.",
      'We can write an article like this for your site, about something your buyers ask. The first one is free.',
    ],
  },
  {
    id: 'email',
    name: 'Cold email',
    line: 'What reaches the inbox, and what people write back.',
    match: /./,
    doors: [
      "We'll find 50 of your buyers and write the first two emails. Free, no card, and you keep them.",
      'Tell us your website and we make one finished thing for your company, free.',
    ],
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    line: 'Posts, comments and messages.',
    match: /linkedin/,
    doors: ['We write one LinkedIn post for you, with a short video. Free, no card.', 'Tell us your website and we make one finished thing for your company, free.'],
  },
  {
    id: 'tools',
    name: 'Tools, agencies and hires',
    line: 'What each one costs, and when to skip it.',
    match: /(^|-)vs-|(^|-)best-|pricing|charge|cost|alternatives|agenc/,
    doors: [
      "Before you pay for a tool or an agency, let us make you one finished thing. It's free, and you keep it.",
      "We'll find 50 of your buyers and write the first two emails. Free, no card.",
    ],
  },
];

const ORDER: Topic['id'][] = ['tools', 'linkedin', 'ai', 'email'];
export const topicOf = (slug: string): Topic => ORDER.map((id) => TOPICS.find((t) => t.id === id)!).find((t) => t.match.test(slug))!;

/**
 * The one figure a post is worth opening for, with the sentence it stands in. Read from the post's own descriptions,
 * so it always says what the article says today. Prices and zeros are left out: a price is rarely the finding.
 * No figure there, no figure shown.
 */
const FIGURES = [/\b[1-9]\d* (?:of|out of) \d+\b/, /(?<![\d.,])[1-9][\d.,]*%/, /(?<![$\d.,])[1-9]\d{0,2}(?:,\d{3})+\b/];
export function pointOf(post: PostSummary): Point | null {
  if (post.point) return post.point;
  const lines = [post.metaDescription, post.excerpt].flatMap((t) => (t ?? '').split(/(?<=[.!?])\s+/));
  for (const re of FIGURES) for (const line of lines) { const m = re.exec(line); if (m) return { figure: m[0], line }; }
  return null;
}

export const longDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
export const shortDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
