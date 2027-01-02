import type { Metadata } from 'next';
import { generateMetadata as buildMeta } from '@/lib/seo';
import { getAllPosts, lastChanged } from '@/lib/blog';
import Navigation from '@/components/Navigation';
import FooterCompact from '@/components/FooterCompact';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import { jakarta } from './_paper/font';
import '../home-light.css';
import './_paper/paper-sub.css';

export const metadata: Metadata = buildMeta({
  title: 'Articles: AI search and cold email, tested',
  description:
    'Who ChatGPT and other AI assistants name, what they read before they do, and what really gets a cold email answered. Our own tests and counts, including the ones that went against us.',
  path: '/blog',
  keywords: ['AI search visibility', 'does ChatGPT recommend my company', 'cold email data', 'cold email tests'],
});

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

// A count we repeat, one page per trade, at its own address. It stands here too, so everything there is to read is in one place (Taha, 2 January 2027).
const COUNT = { href: '/who-ai-names/managed-it-providers/', title: 'Who ChatGPT, Claude, Perplexity and Google Name for Managed IT', date: '2026-12-22', img: '/images/free-build/post-who-ai-names.webp', w: 800, h: 1000, more: 'See the count' };

export default function BlogIndexPage() {
  const posts = [
    ...getAllPosts().map((p) => ({ href: `/blog/${p.slug}/`, title: p.title, date: lastChanged(p), updated: lastChanged(p) !== p.date, img: p.banner, w: 1200, h: 675, more: 'Read article' })),
    { ...COUNT, updated: false },
  ].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className={`${jakarta.variable} bai-jakarta`}>
      <main className="bai bai-light ps relative overflow-x-clip min-h-screen">
        <Navigation light />

        <section className="ps-wrap ps-top">
          <h1 className="ps-h1">We test it, then we write it down.</h1>
          <p className="ps-lede">
            Who AI assistants name and why, and what gets a cold email answered. Our own numbers, including the ones that went against us.
          </p>
        </section>

        <section className="ps-wrap ps-end" style={{ paddingTop: 56 }}>
          {posts.length === 0 ? (
            <div className="ps-card" style={{ padding: 40, textAlign: 'center', color: 'var(--sub)' }}>
              No posts yet. Check back soon.
            </div>
          ) : (
            <div className="ps-grid">
              {posts.map((post) => (
                <a key={post.href} href={post.href} className="ps-card ps-tape ps-post">
                  <div className="ps-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={post.img} alt={post.title} width={post.w} height={post.h} loading="lazy" />
                  </div>
                  <div className="ps-pbody">
                    <div className="ps-pm">
                      <time dateTime={post.date}>
                        {post.updated ? 'Updated ' : ''}
                        {formatDate(post.date)}
                      </time>
                    </div>
                    <h2>{post.title}</h2>
                    <span className="ps-more" style={{ marginTop: 'auto' }}>
                      {post.more}
                      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>
        <ScrollToTopButton />
      </main>
      <div className="bai">
        <FooterCompact />
      </div>
    </div>
  );
}
