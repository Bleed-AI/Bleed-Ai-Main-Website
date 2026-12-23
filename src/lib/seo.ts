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
  const baseUrl = 'https://bleedai.com';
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
  themeColor: '#C4161C',
};

// One identity block for the whole site: the company, its founder and the website, each with an id other blocks point to.
export const ORG_ID = "https://bleedai.com/#organization";
export const FOUNDER_ID = "https://bleedai.com/#taha-anwar";
export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "BleedAI",
      alternateName: ["Bleed AI", "bleedai.com"],
      url: "https://bleedai.com/",
      logo: { "@type": "ImageObject", url: "https://bleedai.com/images/bleedai-mark-512.png", width: 512, height: 512 },
      description: BRAND_DESCRIPTION, // the same two sentences as everywhere else (lib/brand.ts)
      slogan: "The last marketing team you'll ever hire.",
      foundingDate: "2021",
      founder: { "@id": FOUNDER_ID },
      address: { "@type": "PostalAddress", addressLocality: "Sheridan", addressRegion: "WY", addressCountry: "US" },
      numberOfEmployees: { "@type": "QuantitativeValue", minValue: 2, maxValue: 9 },
      knowsAbout: ["B2B marketing", "Cold email", "Outbound lead generation", "LinkedIn marketing", "AI search visibility", "Generative engine optimization", "Email deliverability", "Content marketing"],
      contactPoint: { "@type": "ContactPoint", contactType: "sales", url: "https://bleedai.com/book-call/", availableLanguage: "English" },
      sameAs: [
        "https://www.linkedin.com/company/bleedai",
        "https://clutch.co/profile/bleed-ai",
        "https://www.crunchbase.com/organization/bleed-ai",
        "https://www.g2.com/sellers/bleed-ai",
        "https://www.goodfirms.co/company/bleed-ai",
        "https://techreviewer.co/companies/bleed-ai",
        "https://www.upwork.com/agencies/1430141201048756224/",
      ],
    },
    {
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: "Taha Anwar",
      jobTitle: "Founder",
      worksFor: { "@id": ORG_ID },
      url: "https://bleedai.com/about/",
      image: "https://bleedai.com/images/taha-anwar.png",
      description: "Founder of BleedAI. Before it he built AI systems and taught them to more than a million students.",
      disambiguatingDescription: "Founder of the B2B marketing company BleedAI, formerly a computer vision engineer and teacher.",
      sameAs: ["https://www.linkedin.com/in/taha-outbound", "https://learnopencv.com/author/taha/", "https://github.com/TahaAnwar"],
    },
    { "@type": "WebSite", "@id": "https://bleedai.com/#website", url: "https://bleedai.com/", name: "BleedAI", alternateName: ["Bleed AI", "bleedai.com"], publisher: { "@id": ORG_ID }, inLanguage: "en" },
  ],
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
    provider: { '@id': ORG_ID },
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
