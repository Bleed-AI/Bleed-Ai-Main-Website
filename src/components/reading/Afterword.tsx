import { Faq, Section, Sheet } from '@/components/paper';
import { DEFINING_SENTENCE, FACT_SENTENCE } from '@/lib/brand';
import type { FaqItem, PostSummary } from '@/lib/blog';
import { PORTRAITS } from './Opening';
import SignUp from './SignUp';
import { pointOf, shortDate } from './topics';
import c from './reading.module.css';

/** Who wrote it and what BleedAI is. Each of the two sentences is the only child of its paragraph. */
export function Author({ name }: { name: string }) {
  const face = PORTRAITS[name]?.photo;
  return (
    <aside aria-label="About the author" className={c.author}>
      <Sheet tilt={-0.4}>
        <div className={c.authorIn}>
          {face && (
            <span className={c.portrait}>
              <span aria-hidden="true" className="pp-tape" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={face.src} alt={name} width={face.width} height={face.height} loading="lazy" decoding="async" />
            </span>
          )}
          <div>
            <h2>{name}</h2>
            <div className={c.role}>Founder of BleedAI. <a href="https://www.linkedin.com/in/taha-outbound" target="_blank" rel="noopener">On LinkedIn</a></div>
            <p>{DEFINING_SENTENCE}</p>
            <p>{FACT_SENTENCE}</p>
          </div>
        </div>
      </Sheet>
    </aside>
  );
}

export function QuestionsBlock({ items }: { items: FaqItem[] }) {
  return (
    <section id="faq" className={c.faq} aria-labelledby="faq-title">
      <h2 id="faq-title">Frequently asked questions</h2>
      <Faq items={items.map((f) => ({ q: f.question, text: f.answer }))} />
    </section>
  );
}

/** Three pieces on the same subject, and the email sign up, on one torn sheet. */
export function KeepReading({ posts, title }: { posts: PostSummary[]; title: string }) {
  return (
    <Section id="keep-reading" tone="paper" seed={11} className={c.keep}>
      <div className={c.keepHead}>
        <h2 className="pp-h2">Keep reading</h2>
        <a href="/blog/" className="pp-link">All articles</a>
      </div>
      {posts.length > 0 && (
        <ul className={c.keepList}>
          {posts.map((p) => {
            const point = pointOf(p);
            return (
              <li key={p.slug}>
                {point && <span className={c.keepFigure} aria-hidden="true">{point.figure}</span>}
                <h3><a href={`/blog/${p.slug}/`}>{p.title}</a></h3>
                <p>{point?.line ?? p.excerpt}</p>
                <p className={c.keepMeta}>{shortDate(p.updated || p.date)}, {p.minutes} min</p>
              </li>
            );
          })}
        </ul>
      )}
      <SignUp blogTitle={title} />
    </Section>
  );
}
