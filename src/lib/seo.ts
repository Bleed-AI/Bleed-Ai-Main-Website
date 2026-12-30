import { Metadata } from 'next';
import { BRAND_DESCRIPTION } from '@/lib/brand';

interface SEOProps {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
  noindex?: boolean;
}

export function generateMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage = '/images/og-image.jpg',
  noindex = false
}: SEOProps): Metadata {
  const siteName = 'BleedAI';
  const baseUrl = 'https://bleedai.com'; // Update with your actual domain
  // Match next.config.ts trailingSlash: true so canonical aligns with served URL
  const normalizedPath = path.endsWith('/') ? path : `${path}/`;
  const fullUrl = `${baseUrl}${normalizedPath}`;
  const fullTitle = path === '/' ? title : `${title} | ${siteName}`;

  return {
    title: fullTitle,
    description,
    keywords: keywords.join(', '),
    authors: [{ name: 'BleedAI' }],
    creator: 'BleedAI',
    publisher: 'BleedAI',
    robots: {
      index: !noindex,
      follow: !noindex,
      googleBot: {
        index: !noindex,
        follow: !noindex,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: fullUrl,
      title: fullTitle,
      description,
      siteName,
      images: [
        {
          url: `${baseUrl}${ogImage}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [`${baseUrl}${ogImage}`],
      creator: '@bleedai', // Update with your actual Twitter handle
    },
    alternates: {
      canonical: fullUrl,
    },
  };
}

// Viewport configuration
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#B1130F',
};

// Structured Data for Organization
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  // The pages that name a provider point here (pricing already does).
  '@id': 'https://bleedai.com/#organization',
  name: 'BleedAI',
  alternateName: 'Bleed AI',
  // Same two sentences as everywhere else we describe ourselves (lib/brand.ts).
  description: BRAND_DESCRIPTION,
  url: 'https://bleedai.com',
  logo: 'https://bleedai.com/images/bleed-ai-logo.svg',
  foundingDate: '2021',
  founder: { '@type': 'Person', name: 'Taha Anwar', jobTitle: 'Founder', sameAs: ['https://www.linkedin.com/in/taha-outbound'] },
  address: { '@type': 'PostalAddress', addressRegion: 'WY', addressCountry: 'US' },
  knowsAbout: ['B2B outbound', 'Inbound marketing', 'LinkedIn authority', 'AI visibility'],
  sameAs: [
    'https://www.linkedin.com/company/bleedai',
    'https://clutch.co/profile/bleed-ai',
    'https://techreviewer.co/companies/bleed-ai',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'Sales',
    url: 'https://bleedai.com/book-call/',
  },
};

// Structured Data for Services
export function generateServiceSchema(service: {
  name: string;
  description: string;
  url: string;
  price?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: {
      '@type': 'Organization',
      name: 'BleedAI',
      url: 'https://bleedai.com',
    },
    url: service.url,
    ...(service.price && {
      offers: {
        '@type': 'Offer',
        price: service.price,
        priceCurrency: 'USD',
      },
    }),
  };
}
