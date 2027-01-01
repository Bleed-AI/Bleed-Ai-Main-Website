// The AI visibility page (sprint January 2027, round 2). Notes, proof rows and merge list:
// campaign-master clients/bleedai/strategy/sprint-2027-01/pages/ai-visibility.md
/* eslint-disable @next/next/no-img-element */
import type { CSSProperties, ReactNode } from "react";
import { Section, SectionHead, Sheet, Ticks, Btn, TextLink, Example, Faq, TornEdge, type QA } from "@/components/paper/Pieces";
import { TERMS_LINE } from "@/lib/offer";
import AskAgain from "./AskAgain";
import AskYours from "./AskYours";
import OpenArticle from "./OpenArticle";
import You from "./You";
import data from "./askAgain.json";
import "@/components/paper/moves.css";
import "./ai.css";

const LOGO = { ChatGPT: "/images/brand/chatgpt.png", Claude: "/images/brand/claude.png", Perplexity: "/images/brand/perplexity.png", Google: "/images/brand/google.png" };
type Who = keyof typeof LOGO;
const BOARD = "/who-ai-names/managed-it-providers/";
const ARTICLE = "/blog/how-small-companies-get-recommended-by-chatgpt/";
const v = (o: Record<string, string | number>) => o as CSSProperties;

/* ---- the four lists it read most, as pages with a gap in them ---- */
const LINES = [[72, 54, 80, 0, 63, 48], [58, 76, 0, 66, 50, 70], [80, 49, 64, 71, 0, 57], [55, 68, 74, 0, 60, 45]];
const Pages = () => (
  <ol className="av-pages rv">
    {data.pages.slice(0, 4).map((p, i) => {
      const [host, ...rest] = p.u.split("/");
      return (
        <li key={p.u} style={v({ "--d": `${i * 90}ms` })}>
          <p className="av-pg-h"><b>{host}</b><span>/{rest.join("/")}</span></p>
          <div aria-hidden="true">{LINES[i].map((w, k) => (w ? <u key={k} style={{ width: `${w}%` }} /> : <em key={k} />))}</div>
          <p className="av-pg-n"><b>{p.c}</b> of the {data.answersWithSources} answers with sources</p>
        </li>
      );
    })}
  </ol>
);

/* ---- a month of work, on one bench ---- */
const Cell = ({ on }: { on?: boolean }) => <i data-on={on || undefined} />;
const CheckSheet = () => (
  <div className="av-sheet">
    <div className="av-sheet-h"><span>Were you named?</span><Example /></div>
    <div className="av-tallyrow is-head"><span />{Object.entries(LOGO).map(([n, src]) => <img key={n} src={src} alt={n} width={22} height={22} />)}</div>
    {([["Who should run our IT?", 0, 0, 0, 0], ["Best IT firm for lawyers in Ohio?", 0, 0, 1, 0], ["What should IT cost us?", 0, 1, 1, 0]] as [string, ...number[]][]).map(([q, ...c]) => (
      <div key={q} className="av-tallyrow"><span>{q}</span>{c.map((x, i) => <Cell key={i} on={!!x} />)}</div>
    ))}
    <p className="av-sheet-f">and 17 more questions</p>
  </div>
);
const Fan = () => (
  <div className="av-fan">
    {["chatgpt-same-question-different-answers", "what-sources-does-chatgpt-use"].map((s) => (
      <a key={s} href={`/blog/${s}/`}><img src={`/images/blog/${s}.png`} alt={`Our article: ${s.replace(/-/g, " ")}`} width={1200} height={630} loading="lazy" /></a>
    ))}
  </div>
);
const Listing = () => (
  <div className="av-sheet av-listing">
    <div className="av-sheet-h"><span>Your page on a review site</span><Example /></div>
    <p><s>IT solutions for businesses of all sizes. Contact us today.</s></p>
    <p>We run IT for <mark>law firms of 20 to 150 people</mark> in <mark>Ohio</mark>. <mark>From $95 a person a month.</mark></p>
  </div>
);
const Ledger = () => (
  <div className="av-sheet av-ledger">
    <div className="av-sheet-h"><span>Sites asked this month</span><Example /></div>
    {([["A best-of list for Ohio", "Asked, then chased twice"], ["A legal tech roundup", "Asked on Tuesday"], ["A buyer's guide", "Wants to be paid. We left it."], ["A bar association page", "Said no"]] as const).map(([a, b]) => (
      <div key={a}><span>{a}</span><b>{b}</b></div>
    ))}
  </div>
);
const JOBS: [string, ReactNode, ReactNode][] = [
  ["Check", "20 questions your buyers ask, put to ChatGPT, Claude, Perplexity and Google, more than once.", <CheckSheet key="c" />],
  ["Write", "Unlimited articles, a new one every week, on your own site. You approve each one.", <Fan key="w" />],
  ["Fix", "Your pages on review sites and directories, rewritten so AI can tell what you do and for whom.", <Listing key="f" />],
  ["Ask", "Up to 40 websites AI already reads, asked to recommend you, and chased.", <Ledger key="a" />],
];
const MONTHS = [["Month 1", "First count, first article, pages rewritten. You may see nothing yet."], ["Month 2", "Sites asked and chased. New articles. Second count."], ["Month 3", "Third count. More work goes where something moved."]];

/* ---- the one client. Every hole is a saved answer, recounted 30 Dec 2026: runs of 6, 13 and 21 Dec in the client's research folder, day 12 in quick-check-2026-12-22 there ---- */
type Hole = "hit" | "miss" | "used";
const Holes = ({ is, say, at = 0 }: { is: Hole[]; say: string; at?: number }) => (
  <span className="av-holes" role="img" aria-label={say}>{is.map((h, i) => <i key={i} data-k={h} style={v({ "--d": `${at + i * 50}ms` })} />)}</span>
);
const mix = (hit: number, of: number, at: number) => <Holes is={Array.from({ length: of }, (_, i) => (i < hit ? "hit" : "miss"))} say={`named in ${hit} of ${of}`} at={at} />;
const Head = ({ who }: { who: Who }) => <th scope="row"><img src={LOGO[who]} alt="" width={28} height={28} /><span>{who}</span></th>;
const FIRST: [Who, ReactNode][] = [
  ["Perplexity", <Holes key="p" is={["used", "used", "used"]} say="read the article 3 times, named them 0 times" at={420} />], ["Google", mix(0, 3, 420)], ["ChatGPT", mix(0, 3, 420)], ["Claude", <span key="c" className="av-none">not asked</span>],
];
const COUNT: Record<Who, [number, number]> = { Perplexity: [3, 3], Google: [1, 2], ChatGPT: [0, 0], Claude: [0, 0] };
const Field = ({ hit, of, label }: { hit: number; of: number; label: ReactNode }) => (
  <figure className="av-field">
    <div role="img" aria-label={`${hit} of ${of} answers named them`}>{Array.from({ length: of }, (_, i) => <i key={i} data-hit={i < hit || undefined} />)}</div>
    <figcaption><b>{hit} of {of}</b> {label}</figcaption>
  </figure>
);

export const FAQ: QA[] = [
  { q: "Can you promise ChatGPT will name us?", text: "No, and nobody honestly can. We promise the work, the count, and the truth about what moved and what didn't." },
  { q: "The answer changes every time I ask. How do you measure it?", text: "By asking many times. Your 20 questions go to ChatGPT, Claude, Perplexity and Google, more than once each, and we compare how often you're named from month to month. For one client a single count was 252 answers." },
  { q: "Is this just SEO?", text: "Partly. A page that answers one question well helps on Google too. The difference is the rest: finding which websites the AI read, asking the people behind them, and counting names instead of rankings." },
  { q: "What happens when you ask a site to add us?", text: "We find who runs the list, write to them with the reason you belong on it, and chase. If they want to be paid, we leave it. You see who we asked and what came back." },
  { q: "What do you need from us?", text: "About two hours a month: a call, your facts and prices, and a yes on every article before it goes live. AI does the drafting and the counting. You approve every piece." },
  { q: "We're in health, law or finance. Does it change anything?", text: "Yes. Up to two articles a month instead of one a week, and your own expert approves each one before it's published." },
  { q: "What do we keep if we stop?", text: "Everything. The articles are on your site, the rewritten pages are yours, and so are the counts. It's month to month." },
];

export default function AiPage() {
  return (
    <>
      <section className="av-stage is-open">
        <div className="pp-in">
          <AskAgain
            you={<You />}
            head={
              <>
                <h1 className="pp-h1">Somebody gets named.{" "}<br />We work on making it you.</h1>
                <p className="av-why">Ask ChatGPT, Claude, Perplexity or Google who to hire, and this happens.</p>
                <div className="av-free"><Btn href="/free-build/?build=ai" plain>Get your first build free</Btn></div>
              </>
            }
          />
          <p className="av-src">Real answers: four questions, asked 12 times each on 20 and 22 December 2026. None of these companies paid us, and none is a client. Your phone can show something else. An MSP is an outside IT company. <TextLink href={BOARD}>See the whole count</TextLink></p>
        </div>
        <TornEdge tone="ink" side="bottom" seed={8} />
      </section>

      <Section id="lists">
        <div className="av-lead rv">
          <h2 className="pp-h2">It reads other people&apos;s lists.{" "}<br />So that&apos;s where we go.</h2>
          <p className="pp-sub">These four came up most behind the answers above. If you&apos;re not on the page, AI has less reason to name you.</p>
        </div>
        <Pages />
        <details className="av-fold">
          <summary>How we counted</summary>
          <p>{data.readAList} of the {data.answersWithSources} answers that showed sources had a best-of list or a directory among them. For ChatGPT we only see everything its search brought back, not what it used. Without ChatGPT it&apos;s {data.noChatgpt[1]} of {data.noChatgpt[0]}. Counts are for these single pages, not whole websites. The first one is on the website of a company that AI also named. The drawings are ours, not copies of the pages.</p>
        </details>
      </Section>

      <Section id="month" tone="paper" torn={false}>
        <SectionHead title="Four jobs. Then we count again." />
        <div className="av-bench">
          {JOBS.map(([n, line, show], i) => (
            <div key={n} className="rv" style={v({ "--d": `${(i % 2) * 90}ms` })}>
              <h3>{n}</h3>
              <p>{line}</p>
              {show}
            </div>
          ))}
        </div>
        <ol className="av-first">
          {MONTHS.map(([m, did]) => <li key={m}><b>{m}</b> {did}</li>)}
        </ol>
      </Section>

      <Section id="client">
        <div className="av-lead rv">
          <h2 className="pp-h2">Two questions moved.{" "}<br />One of them moved back.</h2>
          <p className="pp-sub">A health software company in the Dallas area. They had picked a plan and stalled. We sent one finished article. It was on their blog the next day, and two days after we sent it they paid for month one.</p>
        </div>
        <div className="av-moved">
          <Sheet className="av-reads rv">
            <div className="av-scroll" role="region" aria-label="The first article, reading by reading" tabIndex={0}>
              <table>
                <thead>
                  <tr>
                    <th scope="col">First article<small>moved, then back</small></th><th scope="col">Before<small>asked once</small></th><th scope="col">Day 3<small>3 times</small></th><th scope="col">Day 11<small>reworded</small></th><th scope="col" className="is-back">Day 12<small>3 times</small></th>
                  </tr>
                </thead>
                <tbody>
                  {FIRST.map(([who, last], i) => (
                    <tr key={who}><Head who={who} /><td>{mix(0, 1, 200)}</td><td>{mix(COUNT[who][0], 3, 60)}</td><td>{mix(COUNT[who][1], 3, 240)}</td><td className="is-back">{last}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="av-key"><span><i data-k="hit" /> named</span><span><i data-k="miss" /> not named</span><span><i data-k="used" /> read the article, left the name out</span></p>
          </Sheet>
          <Sheet className="av-reads is-two rv" tape="right">
            <table>
              <thead><tr><th scope="col">Second article<small>moved</small></th><th scope="col">Before<small>3 times</small></th><th scope="col">Next day<small>3 times</small></th></tr></thead>
              <tbody>
                <tr><Head who="Perplexity" /><td>{mix(0, 3, 300)}</td><td>{mix(3, 3, 240)}</td></tr>
                <tr><Head who="Google" /><td>{mix(0, 3, 300)}</td><td>{mix(1, 2, 240)}</td></tr>
                <tr><Head who="ChatGPT" /><td>{mix(0, 3, 300)}</td><td>{mix(0, 3, 240)}</td></tr>
              </tbody>
            </table>
            <p className="av-read2">One page can move one question, fast. And it can slip the next day. So we count every month, and we show you both.</p>
          </Sheet>
        </div>
        <details className="av-fold">
          <summary>Everything else we asked them about: no real change</summary>
          <div className="av-fields"><Field hit={4} of={76} label="before, about 5 in 100" /><Field hit={7} of={240} label="on day 3, about 3 in 100" /></div>
          <p>Days count from the first article going live. On day 3, every answer that named them had the article as a source. The second article went live late on day 11. Asked in other words that same day, before it was up, two of twelve answers already named them. On day 12 we asked everyone but Claude, and one of Google&apos;s answers about the second article failed, so it has two.</p>
        </details>
      </Section>

      <Section id="promise" tone="paper" torn={false}>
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

      <Section id="article">
        <div className="av-lead rv">
          <h2 className="pp-h2">Read one. It&apos;s live.</h2>
          <p className="pp-sub">The answer first, a count of our own, and a chart you can press. That gives an assistant something to quote.</p>
        </div>
        <Sheet tape="left" className="av-paper rv">
          <div>
            <h3>Two Words Knocked Pipedrive Out of ChatGPT&apos;s Answer</h3>
            <p className="av-meta">Taha Anwar, 23 December 2026</p>
            <p>Ask for a CRM and ChatGPT names the giants every time. Say you&apos;re a freight brokerage and a company most people have never heard of comes first, 20 times out of 20. That&apos;s the way in for a small company.</p>
            <div className="mt-6"><Btn href={ARTICLE} plain small>Read the whole article</Btn></div>
          </div>
          <OpenArticle />
        </Sheet>
      </Section>

      <Section id="plan" tone="paper" torn={false}>
        <div className="av-two is-plan">
          <div className="rv">
            <h2 className="pp-h2">A tracking tool tells you. This is the work.</h2>
            <p className="pp-sub mt-4">Already paying for one? Keep it, and send us its questions. If you have somebody to write the articles and chase 20 websites, the tool is all you need. If you don&apos;t, that&apos;s us.</p>
            <h3 className="av-anyone">Is it bringing anyone?</h3>
            <p className="av-any">We look in three places: &ldquo;how did you hear about us?&rdquo; on your form, visits that come from an assistant, and what people say on the first call. Today that number is small for almost everyone. When it&apos;s small, we say so.</p>
          </div>
          <div className="av-receipt-w rv">
            <div className="av-receipt">
              <p className="av-rh">One month: named by AI</p>
              <ul>
                <li><span>Questions checked</span><b>20</b></li>
                <li><span>Articles</span><b>Unlimited, a new one every week</b></li>
                <li><span>Marketplace or directory pages rewritten</span><b>2</b></li>
                <li><span>Websites asked to recommend you</span><b>Up to 40</b></li>
                <li><span>Landing page</span><b>1, built once</b></li>
                <li><span>LinkedIn posts</span><b>Unlimited, up to 5 a week</b></li>
                <li><span>Outside tools</span><b>Paid by us</b></li>
                <li><span>Strategy call and report</span><b>Included</b></li>
              </ul>
              <p className="av-price"><span>A month</span><b>$2,500</b></p>
              <p className="pp-small">{TERMS_LINE} In health, law or finance it&apos;s up to 2 articles a month. <TextLink href="/pricing/">Build your own month</TextLink></p>
            </div>
          </div>
        </div>
        <p className="av-auth">The LinkedIn posts in the plan are for your founder and your company page. <TextLink href="/linkedin-authority/">That work has its own page</TextLink></p>
      </Section>

      <Section id="questions">
        <div className="av-qs">
          <SectionHead title="Common questions." />
          <div><Faq items={FAQ} schema /></div>
        </div>
      </Section>

      <section id="ask" className="av-stage is-end">
        <TornEdge tone="ink" seed={17} />
        <div className="pp-in">
          <h2 className="pp-h1">Now ask yours.</h2>
          <p className="av-why">We ask it for real, show you who gets named, and write the article aimed at the biggest gap. Free.</p>
          <AskYours you={<You />} />
        </div>
      </section>
    </>
  );
}
