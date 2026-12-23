import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { generateMetadata as buildMeta } from '@/lib/seo';
import { getAllPostSlugs, getPost, getRelatedPosts, lastChanged } from '@/lib/blog';
import { DEFINING_SENTENCE } from '@/lib/brand';
import Navigation from '@/components/Navigation';
import FooterCompact from '@/components/FooterCompact';
import BlogToc from '@/components/BlogToc';
import BlogShareButtons from '@/components/BlogShareButtons';
import BlogFaq from '@/components/BlogFaq';
import InlineCta from '@/components/InlineCta';
import EmailSubscribe from '@/components/EmailSubscribe';
import RelatedPosts from '@/components/RelatedPosts';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import { jakarta } from '../_paper/font';
import '../../home-light.css';
import '../_paper/paper-sub.css';

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = await getPost(slug);
    return buildMeta({
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt,
      path: `/blog/${slug}`,
      keywords: post.keywords,
      ogImage: post.banner,
      noindex: post.noindex,
    });
  } catch {
    return buildMeta({
      title: 'Post not found',
      description: 'This article could not be loaded.',
      path: `/blog/${slug}`,
    });
  }
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

// Split rendered HTML into section chunks at each <h2 boundary so we can splice
// inline CTAs between sections without re-rendering the markdown.
function splitIntoSections(html: string): string[] {
  return html.split(/(?=<h2 )/);
}

// Reading styles for the markdown HTML live in app/blog/_paper/paper-sub.css (.ps-prose).
const PROSE_CLASSES = 'ps-prose';

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const slugs = getAllPostSlugs();
  if (!slugs.includes(slug)) notFound();

  const post = await getPost(slug);
  const relatedPosts = getRelatedPosts(slug, 3);
  const sections = splitIntoSections(post.html);
  // Insert an inline CTA after every 3rd section that starts with an <h2.
  const CTA_EVERY_N_SECTIONS = 3;

  const canonicalUrl = `https://bleedai.com/blog/${slug}/`;
  const absoluteBanner = post.banner.startsWith('http')
    ? post.banner
    : `https://bleedai.com${post.banner}`;

  // Article structured data, tells Google this is a blog post for rich results
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription || post.excerpt,
    image: absoluteBanner,
    datePublished: post.date,
    dateModified: lastChanged(post),
    author: {
      '@type': 'Person',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'BleedAI',
      logo: {
        '@type': 'ImageObject',
        url: 'https://bleedai.com/images/bleed-ai-logo.svg',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
  };

  // FAQ structured data for rich results
  const faqSchema =
    post.faqs && post.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: post.faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <div className={`${jakarta.variable} bai-jakarta`}>
        <main className="bai bai-light ps relative overflow-x-clip min-h-screen">
          <Navigation light />
          <BlogShareButtons title={post.title} slug={slug} />

          {/* Header */}
          <section className="ps-wrap ps-top">
            <div className="ps-post-head">
              <a href="/blog/" className="ps-back">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to blog
              </a>

              <div className="ps-meta" style={{ marginTop: 16 }}>
                {lastChanged(post) !== post.date ? (
                  <span>
                    Updated <time dateTime={lastChanged(post)}>{formatDate(lastChanged(post))}</time> (first published{' '}
                    <time dateTime={post.date}>{formatDate(post.date)}</time>)
                  </span>
                ) : (
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                )}
                <span>{post.author}</span>
              </div>

              <h1 className="ps-h1">{post.title}</h1>

              <p className="ps-lede">{post.excerpt}</p>
            </div>
          </section>

          {/* Banner */}
          <section className="ps-wrap">
            <div className="ps-banner ps-tape">
              <div className="ps-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={post.banner} alt={post.title} width={1200} height={675} />
              </div>
            </div>
          </section>

          {/* Content + TOC */}
          <section className="ps-wrap" style={{ paddingTop: 64 }}>
            <div className={`ps-layout${post.toc.length === 0 ? " no-toc" : ""}`}>
              {/* Sticky TOC */}
              <aside className="ps-toc-aside">
                <div>
                  <BlogToc items={post.toc} />
                </div>
              </aside>

              <div style={{ minWidth: 0 }}>
                {/* Mobile TOC (collapsible) */}
                {post.toc.length > 0 && (
                  <details className="ps-card ps-toc-m">
                    <summary>
                      <span>On this page</span>
                      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </summary>
                    <div className="ps-toc-in">
                      <BlogToc items={post.toc} />
                    </div>
                  </details>
                )}

                {/* Article */}
                <article>
                  {sections.map((chunk, i) => {
                    // Insert an inline CTA after the (i+1)th chunk if it's a multiple of N
                    // and not the very last chunk (avoid duplicate end-of-article CTA collision).
                    const showInlineCta =
                      i >= CTA_EVERY_N_SECTIONS - 1 &&
                      (i + 1) % CTA_EVERY_N_SECTIONS === 0 &&
                      i < sections.length - 1;
                    return (
                      <div key={i}>
                        <div className={PROSE_CLASSES} dangerouslySetInnerHTML={{ __html: chunk }} />
                        {showInlineCta && <InlineCta />}
                      </div>
                    );
                  })}

                  {/* Author box: who wrote it and what BleedAI is, in the same two sentences as the rest of the site
                      (lib/brand.ts). Each sentence is the only child of its <p>. */}
                  <aside aria-label="About the author" className="ps-card ps-author">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/taha-headshot.jpg"
                        alt={post.author}
                        width={56}
                        height={56}
                        loading="lazy"
                      />
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600, color: '#5B5B66' }}>Written by</div>
                        <div style={{ fontSize: 19, fontWeight: 600, lineHeight: 1.3 }}>{post.author}</div>
                        <div style={{ fontSize: 14, color: '#5B5B66' }}>Founder of BleedAI</div>
                      </div>
                    </div>
                    <p style={{ margin: '20px 0 0', fontSize: 16, lineHeight: 1.6 }}>{DEFINING_SENTENCE}</p>
                    <p style={{ margin: '8px 0 0', fontSize: 15, lineHeight: 1.6, color: '#5B5B66' }}>For B2B companies it runs outbound, LinkedIn, AI search, citations, branding and more, month to month.</p>
                  </aside>

                  {/* End-of-article CTA */}
                  <div className="ps-endcta">
                    <p style={{ margin: '0 0 20px', color: '#5B5B66' }}>Ready to put this into practice?</p>
                    <a href="/free-build/" className="hl-btn">
                      Get your first build free
                    </a>
                  </div>

                  {/* FAQ */}
                  {post.faqs && post.faqs.length > 0 && <BlogFaq items={post.faqs} />}
                </article>
              </div>
            </div>
          </section>

          {/* Related Posts */}
          <RelatedPosts posts={relatedPosts} />

          {/* Email Subscribe, before footer */}
          <div className="ps-end">
            <EmailSubscribe blogTitle={post.title} />
          </div>

          <ScrollToTopButton />
        </main>
        <div className="bai">
          <FooterCompact />
        </div>
      </div>
    </>
  );
}
