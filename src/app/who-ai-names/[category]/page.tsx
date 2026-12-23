// "Who AI names in {category}": one template, one JSON file per category in src/content/boards.
import type { Metadata } from 'next';
import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';
import { generateMetadata as buildMeta } from '@/lib/seo';
import Navigation from '@/components/Navigation';
import FooterCompact from '@/components/FooterCompact';
import { jakarta } from '../../blog/_paper/font';
import '../../home-light.css';
import '../../blog/_paper/paper-sub.css';

const DIR = path.join(process.cwd(), 'src/content/boards');
const ASSISTANT: Record<string, string> = { chatgpt: 'ChatGPT', claude: 'Claude', perplexity: 'Perplexity', google: 'Google' };

type Board = {
  slug: string; category: string; buyer: string; headline: string; metaTitle?: string; description: string; days: string[]; updated: string;
  questions: string[]; topByQuestion: { name: string; n: number }[][]; assistants: string[]; answers: number; answersByDay: number[]; namesTotal: number; minShown: number;
  providers: { name: string; total: number; byDay: number[]; byQuestion: number[]; byAssistant: Record<string, number> }[];
  sources: { answersWithSources: number; readAList: number; topDomains: { domain: string; answers: number }[] };
  verdict: string[]; doesNotApply: string[];
};

const load = (slug: string): Board | null => {
  const file = path.join(DIR, `${slug}.json`);
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf-8')) : null;
};
const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export function generateStaticParams() {
  return fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).map((f) => ({ category: f.replace(/\.json$/, '') }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const b = load(category);
  return buildMeta({ title: b ? b.metaTitle || b.headline : 'Not found', description: b?.description ?? '', path: `/who-ai-names/${category}` });
}

export default async function BoardPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const b = load(category);
  if (!b) notFound();
  const leaders = b.providers.filter((p) => p.total === b.providers[0].total).map((p) => p.name);

  return (
    <div className={`${jakarta.variable} bai-jakarta`}>
      <main className="bai bai-light ps relative min-h-screen overflow-x-clip">
        <Navigation light />
        <article className="ps-wrap ps-top ps-end">
          <div className="ps-board">
            <p className="ps-meta">Who AI names · updated {day(b.updated)}</p>
            <h1 className="ps-h1">{b.headline}</h1>
            <p className="ps-lede">{b.description}</p>

            <div className="ps-card ps-tape ps-stats">
              {[[String(b.answers), `answers over ${b.days.length} days`], [`${b.providers[0].total}`, `answers named ${leaders.join(", and as many named ")}`], [`${b.sources.readAList} of ${b.sources.answersWithSources}`, 'answers with sources had a best-of list among them']].map(([n, label]) => (
                <div key={label}>
                  <b>{n}</b>
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <h2>The names, out of {b.answers} answers</h2>
            <ol className="ps-card ps-list">
              {b.providers.map((p) => (
                <li key={p.name}>
                  <div className="ps-li-top">
                    <span>{p.name}</span>
                    <span style={{ fontVariantNumeric: 'tabular-nums' }}>{p.total}</span>
                  </div>
                  <div className="ps-bar" aria-hidden="true">
                    <i className={p.total === b.providers[0].total ? 'lead' : undefined} style={{ width: `${(p.total / b.answers) * 100}%` }} />
                  </div>
                  <p className="ps-small">
                    {b.days.map((d, i) => `${day(d).replace(/, \d{4}$/, '')}: ${p.byDay[i]} of ${b.answersByDay[i]}`).join(' · ')}
                    {' · '}
                    {b.assistants.map((a) => `${ASSISTANT[a]} ${p.byAssistant[a] || 0}`).join(', ')}
                  </p>
                </li>
              ))}
            </ol>
            <p className="ps-small" style={{ marginTop: 12 }}>Shown: every provider named in {b.minShown} or more answers. {b.namesTotal} different names came up in all. Software such as Microsoft 365 is left off.</p>

            <h2>What it means</h2>
            {b.verdict.map((v) => <p key={v} className="ps-p">{v}</p>)}

            <h2>Question by question</h2>
            <div>
              {b.questions.map((q, i) => (
                <details key={q} className="ps-card ps-q" open={i === 1}>
                  <summary>
                    <span>{q}</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true"><path d="M12 4v16m8-8H4" /></svg>
                  </summary>
                  <p>
                    {b.topByQuestion[i].map((t) => `${t.name} in ${t.n} of ${b.answers / b.questions.length}`).join(', ')}
                  </p>
                </details>
              ))}
            </div>

            <h2>The sites behind the answers</h2>
            <p className="ps-p">
              In how many answers each site was a source. For ChatGPT this counts everything its search brought back, and most of that never gets linked. Reddit, for one, is only here because of ChatGPT, which <a href="/blog/what-sources-does-chatgpt-use/">pulls it up and doesn&apos;t link to it</a>.
            </p>
            <ul className="ps-card ps-dom">
              {b.sources.topDomains.map((d) => (
                <li key={d.domain}>
                  <span>{d.domain}</span>
                  <span>{d.answers} answers</span>
                </li>
              ))}
            </ul>

            <h2>If you want to be on a list like this</h2>
            <p className="ps-p">
              Start with a question small enough to win, like one trade or one city. We tested <a href="/blog/how-small-companies-get-recommended-by-chatgpt/">how small companies get recommended by ChatGPT</a> in five trades. Then <a href="/blog/does-chatgpt-recommend-your-company/">run the check on your own company</a>.
            </p>

            <details className="ps-card ps-q" style={{ marginTop: 56 }}>
              <summary>
                <span>How we ran it, and when this does not apply</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true"><path d="M12 4v16m8-8H4" /></svg>
              </summary>
            <p className="ps-p" style={{ fontSize: 15 }}>
              We asked the four questions above, written for {b.buyer}, to ChatGPT, Claude, Perplexity and Google&apos;s Gemini with web search on. That was through developer access and not the chat apps, so your own screen can show something else: {b.days.map((d, i) => `${b.answersByDay[i]} answers on ${day(d)} (each question asked ${b.answersByDay[i] / (b.questions.length * b.assistants.length) === 1 ? 'once' : 'twice'} per assistant)`).join(' and ')}. A provider counts once per answer when the answer names it, recommended or only mentioned. That is looser than <a href="/blog/ai-search-citation-study-2026/">our study of agencies</a>, which counts recommendations only. A list is a page with &quot;best&quot; or &quot;top&quot; and the service in its address, or a known directory.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 600, margin: '24px 0 8px' }}>When this does not apply</h3>
            <ul className="ps-ul" style={{ fontSize: 15, paddingBottom: 16 }}>
              {b.doesNotApply.map((v) => <li key={v}>{v}</li>)}
            </ul>

            </details>

            <div className="ps-endcta">
              <p style={{ margin: '0 0 20px', color: 'var(--sub)' }}>Want to know who AI names when your buyers ask?</p>
              <a href="/free-build/" className="hl-btn">Get your first build free</a>
            </div>
          </div>
        </article>
      </main>
      <div className="bai">
        <FooterCompact />
      </div>
    </div>
  );
}
