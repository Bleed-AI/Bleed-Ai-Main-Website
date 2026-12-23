// "Who AI names in {category}": one template, one JSON file per category in src/content/boards.
import type { Metadata } from 'next';
import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';
import { generateMetadata as buildMeta } from '@/lib/seo';
import Navigation from '@/components/Navigation';
import BackgroundOrbs from '@/components/BackgroundOrbs';
import Footer from '@/components/Footer';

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

const H2 = 'mt-14 mb-4 font-display text-2xl font-semibold text-[var(--text-primary)]';
const P = 'text-[16px] leading-relaxed text-[var(--text-secondary)]';
const A = 'text-[#ff5a52] underline-offset-4 hover:underline';
const BOX = 'rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)]';

export default async function BoardPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const b = load(category);
  if (!b) notFound();
  const leaders = b.providers.filter((p) => p.total === b.providers[0].total).map((p) => p.name);

  return (
    <main className="relative min-h-screen overflow-x-clip">
      <BackgroundOrbs />
      <Navigation />
      <article className="relative mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#ff5a52]">Who AI names · updated {day(b.updated)}</p>
        <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl">{b.headline}</h1>
        <p className={`mt-4 ${P}`}>{b.description}</p>

        <div className={`mt-8 grid grid-cols-3 gap-px overflow-hidden ${BOX}`}>
          {[[String(b.answers), `answers over ${b.days.length} days`], [`${b.providers[0].total}`, `answers named ${leaders.join(", and as many named ")}`], [`${b.sources.readAList} of ${b.sources.answersWithSources}`, 'answers with sources had a best-of list among them']].map(([n, label]) => (
            <div key={label} className="p-3 sm:p-5">
              <div className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">{n}</div>
              <div className="mt-1 text-xs leading-snug text-[var(--text-muted)]">{label}</div>
            </div>
          ))}
        </div>

        <h2 className={H2}>The names, out of {b.answers} answers</h2>
        <ol className={`list-none space-y-0 p-4 sm:p-6 ${BOX}`}>
          {b.providers.map((p) => (
            <li key={p.name} className="border-b border-[var(--border-color)] py-3 last:border-0">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-semibold text-[var(--text-primary)]">{p.name}</span>
                <span className="shrink-0 font-semibold tabular-nums text-[var(--text-primary)]">{p.total}</span>
              </div>
              <div className="mt-1.5 h-2 rounded bg-white/5" aria-hidden="true">
                <div className="h-2 rounded bg-[#B1130F]" style={{ width: `${(p.total / b.answers) * 100}%` }} />
              </div>
              <p className="mt-1.5 text-xs text-[var(--text-muted)]">
                {b.days.map((d, i) => `${day(d).replace(/, \d{4}$/, '')}: ${p.byDay[i]} of ${b.answersByDay[i]}`).join(' · ')}
                {' · '}
                {b.assistants.map((a) => `${ASSISTANT[a]} ${p.byAssistant[a] || 0}`).join(', ')}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs text-[var(--text-muted)]">Shown: every provider named in {b.minShown} or more answers. {b.namesTotal} different names came up in all. Software such as Microsoft 365 is left off.</p>

        <h2 className={H2}>What it means</h2>
        {b.verdict.map((v) => <p key={v} className={`mb-4 ${P}`}>{v}</p>)}

        <h2 className={H2}>Question by question</h2>
        <div className="space-y-3">
          {b.questions.map((q, i) => (
            <details key={q} className={`p-4 ${BOX}`} open={i === 1}>
              <summary className="cursor-pointer font-semibold text-[var(--text-primary)]">{q}</summary>
              <p className="mt-3 text-sm text-[var(--text-secondary)]">
                {b.topByQuestion[i].map((t) => `${t.name} in ${t.n} of ${b.answers / b.questions.length}`).join(', ')}
              </p>
            </details>
          ))}
        </div>

        <h2 className={H2}>The sites behind the answers</h2>
        <p className={`mb-4 ${P}`}>
          In how many answers each site was a source. For ChatGPT this counts everything its search brought back, and most of that never gets linked. Reddit, for one, is only here because of ChatGPT, which <a className={A} href="/blog/what-sources-does-chatgpt-use/">pulls it up and doesn&apos;t link to it</a>.
        </p>
        <ul className={`list-none p-4 sm:p-6 ${BOX}`}>
          {b.sources.topDomains.map((d) => (
            <li key={d.domain} className="flex justify-between gap-3 py-1.5 text-sm text-[var(--text-secondary)]">
              <span className="break-all">{d.domain}</span>
              <span className="shrink-0 tabular-nums">{d.answers} answers</span>
            </li>
          ))}
        </ul>

        <h2 className={H2}>How we ran it</h2>
        <p className={P}>
          We asked the four questions above, written for {b.buyer}, to ChatGPT, Claude, Perplexity and Google&apos;s Gemini with web search on. That was through developer access and not the chat apps, so your own screen can show something else: {b.days.map((d, i) => `${b.answersByDay[i]} answers on ${day(d)} (each question asked ${b.answersByDay[i] / (b.questions.length * b.assistants.length) === 1 ? 'once' : 'twice'} per assistant)`).join(' and ')}. A provider counts once per answer when the answer names it, recommended or only mentioned. That is looser than <a className={A} href="/blog/ai-search-citation-study-2026/">our study of agencies</a>, which counts recommendations only. A list is a page with &quot;best&quot; or &quot;top&quot; and the service in its address, or a known directory.
        </p>

        <h2 className={H2}>When this does not apply</h2>
        <ul className={`list-disc space-y-2 pl-5 ${P}`}>
          {b.doesNotApply.map((v) => <li key={v}>{v}</li>)}
        </ul>

        <h2 className={H2}>If you want to be on a list like this</h2>
        <p className={P}>
          Start with a question small enough to win, like one trade or one city. We tested <a className={A} href="/blog/how-small-companies-get-recommended-by-chatgpt/">how small companies get recommended by ChatGPT</a> in five trades. Then <a className={A} href="/blog/does-chatgpt-recommend-your-company/">run the check on your own company</a>.
        </p>

        <div className="mt-14 border-t border-[var(--border-color)] pt-10 text-center">
          <p className={`mb-5 ${P}`}>Want to know who AI names when your buyers ask?</p>
          <a href="/free-build/" className="btn-glow inline-block rounded-full bg-[#B1130F] px-8 py-4 font-semibold text-white">Get your first build free</a>
        </div>
      </article>
      <Footer />
    </main>
  );
}
