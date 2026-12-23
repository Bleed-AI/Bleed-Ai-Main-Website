import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FOUNDER_ID, generateMetadata as buildMeta, ORG_ID } from '@/lib/seo';
import { getAllPostSlugs, getPost, getRelatedPosts } from '@/lib/blog';
import { FinalCta, PaperShell } from '@/components/paper';
import ArticleBody from '@/components/reading/ArticleBody';
import { Author, KeepReading, QuestionsBlock } from '@/components/reading/Afterword';
import Contents from '@/components/reading/Contents';
import Opening from '@/components/reading/Opening';
import Share from '@/components/reading/Share';
import { topicOf } from '@/components/reading/topics';
import c from '@/components/reading/reading.module.css';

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

const Ld = ({ data }: { data: object }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!getAllPostSlugs().includes(slug)) notFound();

  const post = await getPost(slug);
  const url = `https://bleedai.com/blog/${slug}/`;
  const faqs = post.faqs ?? [];
  const parts = faqs.length ? [...post.toc, { id: 'faq', text: 'Questions', level: 2 }] : post.toc;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription || post.excerpt,
    image: post.banner.startsWith('http') ? post.banner : `https://bleedai.com${post.banner}`,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    author: {
      '@type': 'Person',
      name: post.author,
      ...(post.author === 'Taha Anwar'
        ? { '@id': FOUNDER_ID, url: 'https://bleedai.com/about/', sameAs: ['https://www.linkedin.com/in/taha-outbound'] }
        : {}),
    },
    publisher: {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'BleedAI',
      logo: {
        '@type': 'ImageObject',
        url: 'https://bleedai.com/images/bleed-ai-logo.svg',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
  const crumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Articles', item: 'https://bleedai.com/blog/' },
      { '@type': 'ListItem', position: 2, name: post.title, item: url },
    ],
  };

  return (
    <PaperShell>
      <Ld data={articleSchema} />
      {faqs.length > 0 && <Ld data={faqSchema} />}
      <Ld data={crumbSchema} />
      <Opening post={post} />
      <div className={`pp-in ${c.desk}`}>
        <Contents items={parts} />
        <div className={c.column}>
          <article id="article-text">
            <ArticleBody sections={post.sections} doors={topicOf(slug).doors} />
          </article>
          <Share title={post.title} url={url} />
          <Author name={post.author} />
          {faqs.length > 0 && <QuestionsBlock items={faqs} />}
          <p className={c.printed}>Printed from {url}</p>
        </div>
      </div>
      <KeepReading posts={getRelatedPosts(slug, 3)} title={post.title} />
      <div className={c.screenOnly}><FinalCta /></div>
    </PaperShell>
  );
}
