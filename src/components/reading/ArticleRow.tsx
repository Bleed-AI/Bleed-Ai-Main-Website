import { bannerInfo, type PostSummary } from '@/lib/blog';
import { pointOf, shortDate } from './topics';
import c from './list.module.css';

/** One article in the list: its figure in large type, or a small print of its picture when it has no figure. */
export default function ArticleRow({ post }: { post: PostSummary }) {
  const point = pointOf(post);
  const banner = bannerInfo(post.banner);
  return (
    <li className={c.row}>
      <div className={c.rowMark} aria-hidden="true">
        {point ? (
          <span className={c.figure} data-long={point.figure.length > 8 ? 'very' : point.figure.length > 6 ? 'yes' : undefined}>{point.figure}</span>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={banner.small} alt="" width={banner.width} height={banner.height} loading="lazy" decoding="async" className={c.thumb} />
        )}
      </div>
      <div>
        <h3><a href={`/blog/${post.slug}/`}>{post.title}</a></h3>
        <p className={c.line}>{point?.line ?? post.excerpt}</p>
        <p className={c.meta}>
          {post.updated ? 'Updated ' : ''}<time dateTime={post.updated || post.date}>{shortDate(post.updated || post.date)}</time>, {post.minutes} min
        </p>
      </div>
    </li>
  );
}
