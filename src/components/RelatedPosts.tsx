import { lastChanged, type PostSummary } from '@/lib/blog';

interface Props {
  posts: PostSummary[];
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

// Paper theme: same cards as the blog index (styles: app/blog/_paper/paper-sub.css). Used only by the blog post page.
export default function RelatedPosts({ posts }: Props) {
  if (posts.length === 0) return null;

  return (
    <section className="ps-wrap ps-sec">
      <div className="ps-related-head">
        <h2 className="ps-h2">More from the blog</h2>
        <a href="/blog/" className="hl-link">
          View all articles
        </a>
      </div>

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
              <h3>{post.title}</h3>
              <p className="ps-clamp">{post.excerpt}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
