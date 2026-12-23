import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeSlug from 'rehype-slug';
import rehypeStringify from 'rehype-stringify';
import type { Root } from 'hast';
import { imageSize, textOf, toPaper } from '@/components/reading/paper-html';

const BLOG_DIR = path.join(process.cwd(), 'src/content/blog');

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PostFrontmatter {
  title: string;
  excerpt: string;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  banner: string;
  date: string;
  /** Set only when the content changed. Shown first, and used as dateModified. */
  updated?: string;
  author: string;
  faqs?: FaqItem[];
  noindex?: boolean;
  /** Optional: the figure and line the article list shows. Without it both are read from the descriptions. */
  point?: Point;
}

export interface Point {
  figure: string;
  line: string;
}

export interface PostSummary extends PostFrontmatter {
  slug: string;
  minutes: number;
}

export interface TocItem {
  id: string;
  text: string;
  level: number;
}

/** The last date the article changed: `updated` when it is later than `date`, otherwise `date`. */
export function lastChanged(post: { date: string; updated?: string }): string {
  return post.updated && post.updated > post.date ? post.updated : post.date;
}

export interface Post extends PostSummary {
  /** Plain rendered article, as the RSS feed sends it. */
  html: string;
  /** The same article for the paper page, cut before every h2. */
  sections: string[];
  toc: TocItem[];
}

/** The small copy of a banner when there is one next to it, otherwise the banner itself. */
export const bannerSrc = (banner: string) => {
  const small = banner.replace(/^(\/images\/blog\/.+)\.png$/, '$1.webp');
  return small !== banner && imageSize(small) ? small : banner;
};

export function bannerInfo(banner: string) {
  const size = imageSize(banner);
  return { src: banner, small: bannerSrc(banner), width: size?.width ?? 1600, height: size?.height ?? 900, bytes: size?.bytes ?? 0 };
}

function readPostFile(slug: string): { data: PostFrontmatter; content: string } {
  const filePath = path.join(BLOG_DIR, `${slug}.md`);
  const raw = fs.readFileSync(filePath, 'utf-8');
  const parsed = matter(raw);
  return { data: parsed.data as PostFrontmatter, content: parsed.content };
}

/** Reading time from the words a person reads: no tags, no drawings, no scripts. */
function minutesToRead(markdown: string): number {
  const words = markdown
    .replace(/<(svg|script|style)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\]\([^)]*\)/g, ' ')
    .replace(/[|#*_>`-]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, ''));
}

/** Every post, newest first. Posts from the same day are ordered by slug, so the order never changes between builds. */
export function getAllPosts(): PostSummary[] {
  return getAllPostSlugs()
    .map((slug) => {
      const { data, content } = readPostFile(slug);
      return { ...data, slug, minutes: minutesToRead(content) };
    })
    .sort((a, b) => (a.date === b.date ? b.slug.localeCompare(a.slug) : a.date < b.date ? 1 : -1));
}

const COMMON = new Set('a an and are as at be best by can do does for from get how i in is it my of on or our the they to vs we what when which who why with you your'.split(' '));
const wordsOf = (p: PostSummary) =>
  new Set(
    `${(p.keywords ?? []).join(' ')} ${p.title}`
      .toLowerCase()
      .replace(/20\d\d/g, ' ')
      .split(/[^a-z0-9]+/)
      .map((w) => w.replace(/(?<=\w{3})s$/, ''))
      .filter((w) => w.length > 1 && !COMMON.has(w))
  );

/** The posts closest in subject: shared keyword and title words, where a word few posts use counts for more. Ties go to the newest. */
export function getRelatedPosts(currentSlug: string, limit = 3): PostSummary[] {
  const all = getAllPosts();
  const bags = new Map(all.map((p) => [p.slug, wordsOf(p)]));
  const mine = bags.get(currentSlug) ?? new Set<string>();
  const uses = (w: string) => all.filter((p) => bags.get(p.slug)!.has(w)).length;
  const weight = new Map([...mine].map((w) => [w, Math.log(1 + all.length / uses(w))]));
  const score = (p: PostSummary) => [...bags.get(p.slug)!].reduce((s, w) => s + (weight.get(w) ?? 0), 0) / Math.sqrt(bags.get(p.slug)!.size || 1);
  return all
    .filter((p) => p.slug !== currentSlug && !p.noindex)
    .map((p, i) => ({ p, i, s: score(p) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, limit)
    .map((x) => x.p);
}

/** The contents list, read from the rendered headings so every link lands on a real id. */
function readToc(tree: Root): TocItem[] {
  return tree.children.flatMap((n) => {
    if (n.type !== 'element' || !/^h[23]$/.test(n.tagName) || !n.properties?.id) return [];
    const text = textOf(n).replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '').replace(/\s+([,.])/g, '$1').trim();
    return [{ id: String(n.properties.id), text, level: Number(n.tagName[1]) }];
  });
}

export async function getPost(slug: string): Promise<Post> {
  const { data, content } = readPostFile(slug);
  const reader = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeSlug);
  const writer = unified().use(rehypeStringify, { allowDangerousHtml: true });
  const tree = (await reader.run(reader.parse(content))) as Root;
  const html = String(writer.stringify(tree));
  const toc = readToc(tree);
  return {
    ...data,
    slug,
    minutes: minutesToRead(content),
    html,
    sections: toPaper(structuredClone(tree)).map((part) => String(writer.stringify(part))),
    toc,
  };
}
