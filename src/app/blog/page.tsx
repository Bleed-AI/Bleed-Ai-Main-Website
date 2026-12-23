import type { Metadata } from 'next';
import { generateMetadata as buildMeta } from '@/lib/seo';
import { bannerInfo, getAllPosts } from '@/lib/blog';
import { FinalCta, PaperShell, Section, Strip } from '@/components/paper';
import ArticleRow from '@/components/reading/ArticleRow';
import FrontPage from '@/components/reading/FrontPage';
import { TOPICS, topicOf } from '@/components/reading/topics';
import c from '@/components/reading/list.module.css';

export const metadata: Metadata = buildMeta({
  title: 'Blog | Insights on AI Outbound & B2B Growth',
  description:
    'Practical breakdowns of AI-powered outbound, B2B prospecting strategy, and the campaigns moving pipeline in 2026.',
  path: '/blog',
  keywords: ['AI outbound blog', 'B2B prospecting', 'cold email strategy', 'sales automation'],
});

/** The piece that gets the front page. Without it, the newest one does. */
const LEAD = 'cold-email-length-microsoft-spam';

export default function BlogIndexPage() {
  const posts = getAllPosts().filter((p) => !p.noindex);
  const lead = posts.find((p) => p.slug === LEAD) ?? posts[0];
  const shelves = TOPICS.map((t) => ({ ...t, posts: posts.filter((p) => p !== lead && topicOf(p.slug).id === t.id) })).filter((t) => t.posts.length);

  return (
    <PaperShell>
      <FrontPage
        title={<>Insights on <Strip>AI Outbound</Strip></>}
        count={posts.length}
        newest={posts.map((p) => p.updated || p.date).sort().at(-1)}
        lead={lead}
        banner={lead && bannerInfo(lead.banner)}
      />
      <Section id="articles" className={c.shelves}>
        {shelves.map((t) => (
          <section key={t.id} className={c.shelf} aria-labelledby={`shelf-${t.id}`}>
            <div className={c.shelfHead}>
              <h2 id={`shelf-${t.id}`}>{t.name}</h2>
              <p>{t.line}</p>
            </div>
            <ul className={c.rows}>
              {t.posts.map((p) => <ArticleRow key={p.slug} post={p} />)}
            </ul>
          </section>
        ))}
      </Section>
      <FinalCta />
    </PaperShell>
  );
}
