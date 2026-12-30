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

export default function BlogIndexPage() {
  const posts = getAllPosts();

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
                <a key={post.slug} href={`/blog/${post.slug}/`} className="ps-card ps-tape ps-post">
                  <div className="ps-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={post.banner} alt={post.title} width={1200} height={675} loading="lazy" />
                  </div>
                  <div className="ps-pbody">
                    <div className="ps-pm">
                      <time dateTime={lastChanged(post)}>
                        {lastChanged(post) !== post.date ? 'Updated ' : ''}
                        {formatDate(lastChanged(post))}
                      </time>
                    </div>
                    <h2>{post.title}</h2>
                    <span className="ps-more" style={{ marginTop: 'auto' }}>
                      Read article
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
