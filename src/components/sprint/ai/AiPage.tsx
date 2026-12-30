// The AI visibility page (sprint January 2027). Notes, proof rows and merge list:
// campaign-master clients/bleedai/strategy/sprint-2027-01/pages/ai-visibility.md
/* eslint-disable @next/next/no-img-element */
import type { CSSProperties, ReactNode } from "react";
import { Section, SectionHead, Sheet, Ticks, Btn, TextLink, Example, Faq, TornEdge, type QA } from "@/components/paper/Pieces";
import { ENDING, TERMS_LINE } from "@/lib/offer";
import AskAgain from "./AskAgain";
import MonthDisc, { type Job } from "./MonthDisc";
import OpenArticle from "./OpenArticle";
import AskBox from "./AskBox";
import data from "./askAgain.json";
import "./ai.css";

const LOGO = { ChatGPT: "/images/brand/chatgpt.png", Claude: "/images/brand/claude.png", Perplexity: "/images/brand/perplexity.png", Google: "/images/brand/google.png" };
const BOARD = "/who-ai-names/managed-it-providers/";
const ARTICLE = "/blog/how-small-companies-get-recommended-by-chatgpt/";

/* ---- what each job of the month looks like ---- */
const Cell = ({ on }: { on?: boolean }) => <i data-on={on || undefined} />;
const CheckSheet = () => (
  <div className="av-sheet">
    <div className="av-sheet-h"><span>Were you named?</span><Example /></div>
    <div className="av-tallyrow is-head"><span />{Object.entries(LOGO).map(([n, src]) => <img key={n} src={src} alt={n} width={22} height={22} />)}</div>
    {([["Who should run our IT?", 0, 0, 0, 0], ["Best IT firm for lawyers in Ohio?", 0, 0, 1, 0], ["Who can we switch to?", 0, 0, 0, 0], ["What should IT cost us?", 0, 1, 1, 0]] as [string, ...number[]][]).map(([q, ...c]) => (
      <div key={q} className="av-tallyrow"><span>{q}</span>{c.map((x, i) => <Cell key={i} on={!!x} />)}</div>
    ))}
    <p className="av-sheet-f">and 16 more questions</p>
  </div>
);
const Fan = () => (
  <div className="av-fan">
    {["how-small-companies-get-recommended-by-chatgpt", "chatgpt-same-question-different-answers", "does-chatgpt-read-your-website", "what-sources-does-chatgpt-use"].map((s) => (
      <a key={s} href={`/blog/${s}/`}><img src={`/images/blog/${s}.png`} alt={`Our article: ${s.replace(/-/g, " ")}`} width={1200} height={630} loading="lazy" /></a>
    ))}
    <p>Four of ours. Press one to read it.</p>
  </div>
);
const Listing = () => (
  <div className="av-listing">
    <div className="av-sheet is-old"><div className="av-sheet-h"><span>Before</span><Example /></div><p>IT solutions for businesses of all sizes. Quality service since 2009. Contact us today.</p></div>
    <div className="av-sheet"><div className="av-sheet-h"><span>After</span><Example /></div><p>We run IT for <mark>law firms of 20 to 150 people</mark> in <mark>Ohio</mark>. Helpdesk, security, court filing systems. <mark>From $95 a person a month.</mark></p></div>
  </div>
);
const Ledger = () => (
  <div className="av-sheet av-ledger">
    <div className="av-sheet-h"><span>Sites asked this month</span><Example /></div>
    {([["A best-of list for Ohio", "Added you", "yes"], ["A legal tech roundup", "Chased twice", ""], ["A buyer's guide", "Wants to be paid. We left it.", ""], ["A bar association page", "Said no", ""], ["A local directory", "Asked on Tuesday", ""]] as const).map(([a, b, y]) => (
      <div key={a}><span>{a}</span><b data-yes={y || undefined}>{b}</b></div>
    ))}
  </div>
);
const JOBS: Job[] = [
  { key: "check", name: "Check", title: "20 questions, 4 assistants, asked more than once", line: "We write down every name that comes up and every website behind it, and check that AI can open your own.", show: <CheckSheet /> },
  { key: "write", name: "Write", title: "Unlimited articles, up to one new one a week", line: "Each answers one question your buyers ask, with real numbers, on your own site. You approve it first.", show: <Fan /> },
  { key: "fix", name: "Fix", title: "Your listings, rewritten", line: "Marketplaces, directories, profiles. In plain words: what you do, for whom, at what price. You paste them in.", show: <Listing /> },
  { key: "ask", name: "Ask", title: "20 sites asked and chased, or up to 40", line: "The lists and guides AI already reads. You see every answer we get, the no's too.", show: <Ledger /> },
];

const MONTHS = [
  { did: "First count, before we touch anything. First article live. Listings rewritten. Sites to ask, picked.", see: "You may see nothing yet." },
  { did: "The sites AI quotes get asked, then chased. New articles. Second count.", see: "If something moves, it can be one narrow question." },
  { did: "Third count, side by side with the first two. More work goes where it moved.", see: "Enough to judge us on." },
];

/* ---- the one client ---- */
const READ: { who: keyof typeof LOGO; before: number; mid: number; late: number }[] = [
  { who: "Perplexity", before: 0, mid: 3, late: 3 }, { who: "Google", before: 0, mid: 1, late: 2 },
  { who: "ChatGPT", before: 0, mid: 0, late: 0 }, { who: "Claude", before: 0, mid: 0, late: 0 },
];
const Holes = ({ hit, of, at }: { hit: number; of: number; at: number }) => (
  <span className="av-holes" role="img" aria-label={`named in ${hit} of ${of}`}>
    {Array.from({ length: of }, (_, i) => <i key={i} data-hit={i < hit || undefined} style={{ "--d": `${at + i * 110}ms` } as CSSProperties} />)}
  </span>
);
const Field = ({ hit, of, label }: { hit: number; of: number; label: ReactNode }) => (
  <figure className="av-field">
    <div role="img" aria-label={`${hit} of ${of} answers named them`}>{Array.from({ length: of }, (_, i) => <i key={i} data-hit={i < hit || undefined} />)}</div>
    <figcaption><b>{hit} of {of}</b> {label}</figcaption>
  </figure>
);

export const FAQ: QA[] = [
  { q: "Can you promise ChatGPT will name us?", text: "No, and nobody honestly can. We promise the work, the count, and the truth about what moved and what didn't." },
  { q: "The answer changes every time I ask. How do you measure it?", text: "By asking many times. Your 20 questions go to four assistants, more than once each, and we compare how often you're named from month to month. For one client a single count was 252 answers." },
  { q: "Is this just SEO?", text: "Partly. A page that answers one question well helps on Google too. The difference is the rest: finding which websites each assistant used, asking the people behind them, and counting names instead of rankings." },
  { q: "How many of the sites say yes?", text: "A small share. Many never answer, some want to be paid, and a few add you. You see which is which. That's why the articles and the listings don't wait for them." },
  { q: "What do you need from us?", text: "About two hours a month: a call, your facts and prices, and a yes on every article before it goes live." },
  { q: "We're in health, law or finance. Does it change anything?", text: "Yes. Up to two articles a month instead of one a week, and your own expert approves each one before it's published." },
  { q: "What do we keep if we stop?", text: "Everything. The articles are on your site, the listings are yours, and so are the counts. It's month to month." },
];

export default function AiPage() {
  return (
    <>
      <header className="pp-in av-hero">
        <h1 className="pp-h1">Somebody gets named. We work on making it <span className="pp-strip">you</span>.</h1>
        <div className="av-hero-r">
          <p className="pp-sub">When buyers ask ChatGPT, Claude, Perplexity or Google who to hire, the answer is mostly put together from web pages. We find out which ones, write what they&apos;re missing, and ask them to add you.</p>
          <div><Btn href="#ask" plain>Try a question of yours</Btn></div>
        </div>
      </header>

      <section className="av-stage" aria-labelledby="again">
        <TornEdge tone="ink" seed={5} />
        <div className="pp-in">
          <h2 id="again" className="pp-h2">One screenshot proves nothing. Ask again.</h2>
          <p className="av-why">We put a buyer&apos;s question about IT providers to four AI assistants, again and again. Every company below was named at least once.</p>
          <AskAgain />
          <p className="av-src">Real answers: four questions, asked 12 times each on 20 and 22 December 2026. We asked through the assistants&apos; developer connection, so the app on your phone can say something else. <TextLink href={BOARD}>See the whole count</TextLink></p>
        </div>
        <TornEdge tone="ink" side="bottom" seed={8} />
      </section>

      <Section id="lists">
        <div className="av-lead rv">
          <h2 className="pp-h2">It reads other people&apos;s lists.<br />So that&apos;s where we go.</h2>
          <p className="pp-sub"><b className="av-ink">{data.readAList} of the {data.answersWithSources}</b> answers that showed sources had a best-of list or a directory among them. The first page here sits on the website of a company AI also named.</p>
        </div>
        <ol className="av-rank rv">
          {data.pages.slice(0, 4).map((p) => {
            const [host, ...rest] = p.u.split("/");
            return <li key={p.u}><span><b>{host}</b><em>/{rest.join("/")}</em></span><strong>{p.c}<small> of {data.answersWithSources}</small></strong><span className="av-bar" style={{ "--w": p.c / data.answersWithSources } as CSSProperties} /></li>;
          })}
        </ol>
        <p className="pp-small av-note">The four single pages that came up most. For ChatGPT we can only see everything its search brought back, not what it used. Without ChatGPT it&apos;s {data.noChatgpt[1]} of {data.noChatgpt[0]}.</p>
      </Section>

      <Section id="month" tone="paper" seed={3}>
        <SectionHead title="Four jobs a month. Then we count again." />
        <MonthDisc jobs={JOBS} months={MONTHS} />
      </Section>

      <Section id="article">
        <SectionHead title="Read one. It's live." />
        <div className="av-open">
          <Sheet tape="left" className="av-paper rv">
            <h3>Two Words Knocked Pipedrive Out of ChatGPT&apos;s Answer</h3>
            <p className="av-meta">Taha Anwar, 23 December 2026</p>
            <p>Ask for a CRM and ChatGPT names the giants every time. Say you&apos;re a freight brokerage and a company most people have never heard of comes first, 20 times out of 20. That&apos;s the way in for a small company.</p>
            <OpenArticle />
            <div className="av-fade"><p>Unless you move freight, you&apos;ve never heard of Salesdash. It&apos;s a CRM for freight people and for nobody else. On 23 December 2026 we asked ChatGPT this, with web search on, 20 times:</p></div>
            <div className="mt-6"><Btn href={ARTICLE} plain small>Read the whole article</Btn></div>
          </Sheet>
          <ul className="av-margin">
            <li className="rv"><b>The answer comes first.</b> In words an assistant can lift out.</li>
            <li className="rv"><b>Our own count.</b> We asked 100 times. That gives people a reason to quote it.</li>
            <li className="rv"><b>Something that works.</b> A chart you can press, a tool, a table.</li>
            <li className="rv"><b>Where it stops being true.</b> See architecture firms: 4 of 10.</li>
          </ul>
        </div>
      </Section>

      <Section id="moved" tone="paper" seed={12}>
        <SectionHead title="One question moved. The others haven't yet." sub="A health software company in the Dallas area. One article on their own site, written for one question." />
        <div className="av-moved">
          <Sheet className="av-reads rv">
            <table>
              <caption className="sr-only">How often four assistants named the company for the question the article answers</caption>
              <thead><tr><th scope="col">That question</th><th scope="col">Before<small>asked once</small></th><th scope="col">3 days after<small>asked 3 times</small></th><th scope="col">11 days after<small>reworded, 3 times</small></th></tr></thead>
              <tbody>
                {READ.map((r, i) => (
                  <tr key={r.who}>
                    <th scope="row"><img src={LOGO[r.who]} alt="" width={28} height={28} /><span>{r.who}</span></th>
                    <td><Holes hit={r.before} of={1} at={200 + i * 60} /></td>
                    <td><Holes hit={r.mid} of={3} at={600 + i * 90} /></td>
                    <td><Holes hit={r.late} of={3} at={1200 + i * 90} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="av-key"><i data-hit /> named <i /> not named. One hole is one answer.</p>
          </Sheet>
          <div className="av-rest rv">
            <h3 className="pp-h3">All their other questions</h3>
            <Field hit={4} of={76} label="before, about 5 in 100" />
            <Field hit={7} of={240} label="3 days after, about 3 in 100. No real change." />
          </div>
        </div>
        <p className="pp-small av-note">Days count from the article going live, December 2026. On day 3, every answer that named them had the article as a source. It&apos;s one client and one question, so read it as a start, not a rule.</p>
      </Section>

      <Section id="promise">
        <SectionHead title="What we promise, and what nobody can." />
        <div className="rv"><div className="av-deal">
          <div className="av-half is-l"><div>
            <h3 className="pp-h3">We promise</h3>
            <Ticks items={["The work, done every month, and shown to you.", "The count, with the questions that didn't move.", "Every site we asked, and what it said."]} />
          </div></div>
          <div className="av-half is-r"><div>
            <h3 className="pp-h3">Nobody can promise</h3>
            <Ticks no items={["That ChatGPT will name you.", "A date it happens by.", "That it stays once it does."]} />
          </div></div>
        </div></div>
      </Section>

      <Section id="worth">
        <div className="av-two is-worth">
          <div className="rv">
            <h2 className="pp-h2">Is it bringing anyone?</h2>
            <p className="pp-sub mt-4">Being named is nice. A customer is better. So we look in three places, and we&apos;ll say it when the number is still small.</p>
            <ol className="av-three">
              <li><b>One question on your form.</b> How did you hear about us?</li>
              <li><b>Visits that come from an assistant.</b> Few today, for almost everyone.</li>
              <li><b>What people say on the first call.</b> You tell us, we count it.</li>
            </ol>
          </div>
          <div className="rv">
            <div className="av-slip">
              <span aria-hidden="true" className="pp-tape" />
              <div className="av-sheet-h"><span>How did you hear about us?</span><Example /></div>
              <ul>{["A friend", "Google", "LinkedIn", "I asked ChatGPT, or another AI"].map((x, i) => <li key={x} data-on={i === 3 || undefined}><i>{i === 3 && <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.4 10.8C5 12.2 6.4 13.9 7.7 15.8 10 10.9 12.8 7.2 16.8 2" /></svg>}</i>{x}</li>)}</ul>
            </div>
          </div>
        </div>
      </Section>

      <Section id="plan" tone="paper" seed={21}>
        <div className="av-two is-plan">
          <div className="rv">
            <h2 className="pp-h2">A tracking tool tells you. This is the work.</h2>
            <p className="pp-sub mt-4">Already paying for one? Keep it. Send us its questions and we start from those.</p>
            <p className="pp-sub mt-4">If you have somebody to write the articles, fix the listings and chase 20 websites, the tool is all you need. If you don&apos;t, that&apos;s us.</p>
          </div>
          <Sheet className="av-receipt rv" tape>
            <p className="av-price"><b>$2,500</b> a month</p>
            <ul>
              <li><span>Questions checked</span><b>20, on 4 assistants</b></li>
              <li><span>Articles</span><b>Unlimited, up to 1 new a week</b></li>
              <li><span>Listings</span><b>Rewritten</b></li>
              <li><span>Sites asked and chased</span><b>20</b></li>
              <li><span>Outside tools</span><b>Paid by us</b></li>
              <li><span>Call and report</span><b>Every month</b></li>
            </ul>
            <p className="pp-small">{TERMS_LINE} In health, law or finance it&apos;s up to 2 articles a month. Need more, like 40 sites? <TextLink href="/pricing/">See how the price grows</TextLink></p>
          </Sheet>
        </div>
        <p className="av-auth">The plan also has two LinkedIn posts a week in it. <TextLink href="/linkedin-authority/">That work has its own page</TextLink></p>
      </Section>

      <Section id="questions">
        <div className="av-qs">
          <SectionHead title="Common questions." />
          <div><Faq items={FAQ} schema /></div>
        </div>
      </Section>

      <section id="ask" className="pp-sec is-band is-last pp-tone-red av-end">
        <TornEdge tone="red" seed={17} />
        <div className="pp-in">
          <div className="av-endhead"><h2 className="pp-h2">{ENDING.title}</h2><p className="pp-sub">{ENDING.sub}</p></div>
          <AskBox id="buyer-question" />
          <div className="av-after"><p className="av-gift">We ask it for real, show you who gets named, and write the article aimed at the biggest gap. Free, no card.</p>
          <p className="av-story">We sent a health software company one finished article. It was on their blog the next day. Two days after we sent it, they paid for their first month.</p></div>
        </div>
      </section>
    </>
  );
}
