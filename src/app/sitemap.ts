import { MetadataRoute } from 'next';
import { getAllPosts, lastChanged } from '@/lib/blog';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://bleedai.com';

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/blog/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/book-call/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // The four older free tools (public/free-tools: spam checker, icp builder, domain calculator, generator) are noindex and
    // not listed since 2026-12-30. To bring one back: refresh it, set its robots tag to index, add it here.
    {
      url: `${baseUrl}/free-tools/cold-email-roi-calculator/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    { url: `${baseUrl}/pricing/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/get-recommended-by-ai/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/linkedin-authority/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/outbound/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/inbound-engine/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/free-build/`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/who-ai-names/managed-it-providers/`, lastModified: new Date('2026-12-23'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/about/`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    // The service, industry, pass system and trial pages are parked (src/app/_parked/README.md): their addresses forward.
    // /privacy-policy/ and /terms/ intentionally excluded, pages are set to noindex.
  ];

  const postEntries: MetadataRoute.Sitemap = getAllPosts()
    .filter((post) => !post.noindex)
    .map((post) => ({
      url: `${baseUrl}/blog/${post.slug}/`,
      lastModified: new Date(lastChanged(post)),
      changeFrequency: 'monthly',
      priority: 0.7,
    }));

  return [...staticEntries, ...postEntries];
}
