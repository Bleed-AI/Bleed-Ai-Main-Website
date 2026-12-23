import type { ReactNode } from 'react';
import type { bannerInfo, PostSummary } from '@/lib/blog';
import { longDate, shortDate } from './topics';
import c from './list.module.css';

/** The top of the article list: a newspaper lying on a small pile of older ones, with one story on its front. */
export default function FrontPage({ title, count, newest, lead, banner }: {
  title: ReactNode; count: number; newest?: string; lead?: PostSummary; banner?: ReturnType<typeof bannerInfo>;
}) {
  return (
    <div className={`pp-in ${c.desk}`}>
      <div className={c.pile}>
        <span className={c.under1} aria-hidden="true" />
        <span className={c.under2} aria-hidden="true" />
        <div className={c.front}>
          <h1 className={c.mast}>{title}</h1>
          <div className={c.dateline}>
            <p>What we measured in our own campaigns, and what we&apos;d do about it</p>
            <p>{count} articles{newest && <>, newest <time dateTime={newest}>{shortDate(newest)}</time></>}</p>
            <p><a href="/blog/rss.xml">RSS feed</a></p>
          </div>
          {lead && (
            <article className={c.lead}>
              <div className={c.leadText}>
                <h2><a href={`/blog/${lead.slug}/`}>{lead.title}</a></h2>
                <p className={c.leadLine}>{lead.excerpt}</p>
                <p className={c.meta}>
                  By {lead.author}. {lead.updated ? 'Updated ' : ''}<time dateTime={lead.updated || lead.date}>{longDate(lead.updated || lead.date)}</time>, {lead.minutes} min read
                </p>
              </div>
              {banner && (
                <picture className={c.leadPicture}>
                  {banner.small !== banner.src && <source srcSet={banner.small} type="image/webp" />}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={banner.src} alt={lead.title} width={banner.width} height={banner.height} decoding="async" />
                </picture>
              )}
            </article>
          )}
        </div>
      </div>
    </div>
  );
}
