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
  title: 'Blog | Insights on AI Outbound & B2B Growth',
  description:
    'Practical breakdowns of AI-powered outbound, B2B prospecting strategy, and the campaigns moving pipeline in 2026.',
  path: '/blog',
  keywords: ['AI outbound blog', 'B2B prospecting', 'cold email strategy', 'sales automation'],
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
          <h1 className="ps-h1">Insights on AI Outbound</h1>
          <p className="ps-lede">
            Practical breakdowns of what&apos;s working in B2B prospecting, straight from the campaigns we&apos;re running.
          </p>
        </section>

        <section className="ps-wrap ps-end" style={{ paddingTop: 56 }}>
          {posts.length === 0 ? (
            <div className="ps-card" style={{ padding: 40, textAlign: 'center', color: '#5B5B66' }}>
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
                      <span>{post.author}</span>
                    </div>
                    <h2>{post.title}</h2>
                    <p>{post.excerpt}</p>
                    <span className="ps-more">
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
