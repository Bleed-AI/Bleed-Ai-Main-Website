import { TornEdge } from '@/components/paper';
import { bannerInfo, type Post } from '@/lib/blog';
import { longDate } from './topics';
import c from './reading.module.css';

type Picture = { src: string; width: number; height: number };
/** Pictures of the people who write here: a face for the byline, a photo for the author box. A name not in the list is shown without one. */
export const PORTRAITS: Record<string, { face: Picture; photo: Picture }> = {
  'Taha Anwar': {
    face: { src: '/images/taha-headshot.jpg', width: 800, height: 800 },
    photo: { src: '/images/taha-anwar-640.webp', width: 640, height: 854 },
  },
};

/** The top of an article: a torn sheet with the title, and the article's own picture taped over its edge. */
export default function Opening({ post }: { post: Post }) {
  const banner = bannerInfo(post.banner);
  const face = PORTRAITS[post.author]?.face;
  const size = post.title.length > 72 ? c.titleLong : post.title.length > 50 ? c.titleMid : '';
  return (
    <header className={`pp-tone-paper ${c.opening}`}>
      <div className={`pp-in ${c.openingIn}`}>
        <div className={c.openingTitle}>
          <a href="/blog/" className={c.back}>
            <svg viewBox="0 0 24 14" aria-hidden="true"><path d="M22.5 7.4C17 6.6 10 7.3 2 7M7.4 1.6C5.8 3.8 4 5.6 1.7 7 4 8.4 5.6 10.2 7.1 12.4" /></svg>
            All articles
          </a>
          <h1 className={`${c.title} ${size}`}>{post.title}</h1>
        </div>
        <figure className={c.print}>
          <span aria-hidden="true" className="pp-tape" />
          <picture>
            {banner.small !== banner.src && <source srcSet={banner.small} type="image/webp" />}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={banner.src} alt={post.title} width={banner.width} height={banner.height} decoding="async" />
          </picture>
        </figure>
        <div className={c.openingText}>
          <p className={c.excerpt}>{post.excerpt}</p>
          <div className={c.byline}>
            {face && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={face.src} alt="" width={face.width} height={face.height} className={c.face} />
            )}
            <p>
              <b>{post.author}</b>
              <span>Founder of BleedAI</span>
            </p>
            <p>
              {post.updated ? (
                <>
                  <b>Updated <time dateTime={post.updated}>{longDate(post.updated)}</time></b>
                  <span>First published <time dateTime={post.date}>{longDate(post.date)}</time>. {post.minutes} min read</span>
                </>
              ) : (
                <>
                  <b><time dateTime={post.date}>{longDate(post.date)}</time></b>
                  <span>{post.minutes} min read</span>
                </>
              )}
            </p>
          </div>
        </div>
      </div>
      <TornEdge tone="paper" side="bottom" seed={(post.slug.length % 17) + 2} />
    </header>
  );
}
