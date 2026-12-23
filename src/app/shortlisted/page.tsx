import ButtonNote from "@/components/free-build/ButtonNote";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import alphabet from "@/components/ink/alphabet.json";
import { layInk, type Alphabet } from "@/components/ink/ink";
import { Btn, Faq, FinalCta, PageHero, PaperShell, Section, SectionHead, Strip, TextLink, Ticks } from "@/components/paper";
import ListPad from "@/components/packages/ListPad";
import Reasons from "@/components/packages/Reasons";
import p from "@/components/packages/packages.module.css";
import { FREE_BUILD, PRICING_LINK } from "@/lib/offer";
import { generateMetadata as buildMeta } from "@/lib/seo";
import "@/components/services/services.css";

export const metadata: Metadata = buildMeta({
  title: "Shortlisted by BleedAI",
  description: "Get recommended by ChatGPT, Claude, Perplexity and Google's AI, and get in front of the same buyers on LinkedIn. Done for you, month to month.",
  path: "/shortlisted",
  noindex: false,
});

const DOOR = `${FREE_BUILD.href}?outcome=shortlisted`;
const first = layInk("You", alphabet as unknown as Alphabet);
const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} target="_blank" rel="noopener noreferrer" className="pp-link">{children}</a>;

const timeline = [
  { when: "1", label: "Month", get: ["Your 20 buyer questions agreed with you, and a first reading before anything goes live", "Your first articles and 8 LinkedIn posts live", "Your site checked so Google, Bing and AI crawlers can read it"], not: "Any AI mention yet. It is too early." },
  { when: "2 to 3", label: "Months", get: ["Articles indexed, and showing up in Google for long, specific questions", "First mentions on your narrow questions become possible", "Emails out to the lists and roundups AI reads"], not: "Being named for broad \u201cbest X\u201d questions. Those take longer." },
  { when: "6", label: "Month", get: ["A measured trend across all 20 questions and 4 assistants", "More sites mentioning you", "You see which parts are working, so we can move the effort"], not: "Being \u201cthe\u201d recommendation by a set date. The assistants decide that." },
];

const faqs = [
  { q: "Will it sound like me?", text: "Yes. We learn your voice from your past posts, emails and a short call, and you approve every post before it goes out." },
  { q: "How much of my time does it take?", text: "One short call to start, then about 10 minutes in a normal week to read and approve things. A week with a new article takes longer, maybe half an hour." },
  { q: "Is AI writing it?", text: "Mostly, yes. AI agents do most of the production. You approve every piece of content before it goes live." },
  { q: "Will Google penalise this content?", text: "Not for being made with AI. Google says it rewards quality content however it is produced. What it does act against is lots of pages that add nothing, so we publish a few in-depth articles, each answering a real buyer question with its sources." },
  { q: "Do I need a new website?", text: "No. We publish the articles on your site, or set up a blog if you don't have one, and make small fixes so AI crawlers can read it. If you want the homepage rebuilt too, we can add that." },
  { q: "How is this different from a tracking tool?", text: "Tracking is one part of it. We also write the articles, the posts and the emails to editors that get a company named." },
  { q: "Can you change what you do for me later?", text: "Yes, any month. If the articles are working and the posts are not, next month has more articles in it." },
  { q: "I already have an agency.", text: "Keep them if they get you named by ChatGPT. Get your first build free and compare." },
  { q: "What is the free first build?", text: "We run your AI search check on your buyers' questions and build the article that closes the worst gap, for you to judge. No card needed." },
  { q: "Can I cancel?", text: "Anytime. It's month to month, and you keep everything we made." },
];

export default function ShortlistedPage() {
  return (
    <PaperShell>
      <PageHero
        title={<>When your buyers ask ChatGPT who to hire, be on the <span className="whitespace-nowrap"><Strip>list</Strip>.</span></>}
        sub="Shortlisted is the monthly work that gives ChatGPT, Claude, Perplexity and Google's AI good reasons to recommend you, and puts you in front of the same buyers on LinkedIn. Done for you, about 10 minutes of your time in a normal week."
        actions={<><Btn href={DOOR}>{FREE_BUILD.label}</Btn><TextLink href="/book-call/?outcome=shortlisted">or book a call</TextLink><ButtonNote /></>}
        art={<ListPad first={first} />}
      />

      <Section id="answer" tone="ink" seed={5}>
        <SectionHead title="Half of software buyers now start with AI." />
        <dl className={p.stats}>
          <div className="rv"><dt>of B2B software buyers start their research in an AI chatbot more often than on Google.</dt><dd>51%</dd><dd className={p.src}><Out href="https://learn.g2.com/g2-2026-ai-search-insight-report">G2 survey</Out>, March 2026, 1,076 buyers</dd></div>
          <div className="rv"><dt>say an AI chatbot led them to choose a different vendor than they expected.</dt><dd>69%</dd><dd className={p.src}>The same G2 survey</dd></div>
          <div className="rv"><dt>notice a vendor in an AI answer because it closely matches their use case. Only 7% because they recognise the name.</dt><dd>53%</dd><dd className={p.src}><Out href="https://www.semrush.com/blog/how-ai-shapes-b2b-buying/">Semrush survey</Out>, spring 2026, 519 US B2B professionals who use AI at work</dd></div>
        </dl>
        <p className="mt-12 max-w-[640px] text-[18px] leading-[1.6]">A small company gets in with a page that describes its work in the buyer&apos;s own words, on a site AI reads.</p>
      </Section>

      <Section id="how">
        <SectionHead title="How AI decides who to recommend." sub="It searches, reads a handful of pages and repeats what they say. So we work on the pages it reads." />
        <Reasons rows={[
          { it: "It repeats what it reads", why: "If none of the pages it opens mention you, the answer won't either.", we: "We ask your 20 buyer questions every month and save every page it read.", id: "ai-search" },
          { it: "It likes numbers and sources", why: <>A <Out href="https://arxiv.org/abs/2311.09735">2024 study of AI answers</Out> found that pages with statistics, quotes and named sources get used more. Stuffing in keywords did not help.</>, we: "Every article answers one buyer question, with real numbers and where they came from.", id: "articles" },
          { it: "It believes other sites before yours", why: <><Out href="https://www.airops.com/research/the-influence-of-offsite-signals-in-ai-search">AirOps looked at 21,311 brand mentions</Out> in AI answers. 85% came from other people&apos;s sites.</>, we: "We write to the people behind the lists and roundups it already quotes.", id: "citations" },
          { it: "Then your buyer looks you up", why: <>In the <Out href="https://www.semrush.com/blog/how-ai-shapes-b2b-buying/">Semrush survey</Out>, 71% visit a vendor&apos;s website after an AI names it, and 63% search for the company on Google.</>, we: "They find you posting something useful every week, in your own voice.", id: "linkedin-posts" },
        ]} />
      </Section>

      <Section id="work">
        <SectionHead title="Judge the work yourself." sub="Four things we made for our own company." />
        <ul className={p.pieces}>
          {[
            { big: "36 pages", t: "is what ChatGPT pulls up for an answer. It shows three. We counted that over 180 answers and wrote it up.", href: "/blog/what-sources-does-chatgpt-use/", l: "Read the article", cls: "", rot: -0.6 },
            { big: "18 of 20", t: "AI answers about SEO articles named the same company. For winning back old customers the best was 6, so that place is still open.", href: "/services/ai-search/", l: "See the whole board", cls: p.red, rot: 0.8 },
            { big: "18", t: "emails to editors, picked from 1,501 pages the assistants found.", href: "/services/citations/", l: "Read one of them", cls: p.cream, rot: -0.7 },
            { big: "7 slides", t: "turned our email length test into a post for LinkedIn.", href: "/services/linkedin-posts/", l: "Flip through them", cls: "", rot: 0.5 },
          ].map((x) => <li key={x.href} className="rv"><a href={x.href} className={`${p.piece} ${x.cls}`} style={{ "--rot": `${x.rot}deg` } as CSSProperties}><b>{x.big}</b><p>{x.t}</p><span>{x.l}</span></a></li>)}
        </ul>
      </Section>

      <Section id="timeline" tone="paper" seed={11}>
        <SectionHead title="What to expect, month by month." sub="Getting named by AI is slow, steady work. This is what we expect, from doing it ourselves." />
        <ol className="sv-cal">
          {timeline.map((t, i) => (
            <li key={t.when} className="sv-leaf rv" style={{ "--d": `${i * 90}ms`, "--rot": `${[-0.6, 0.5, -0.4][i]}deg` } as CSSProperties}>
              <span className="sv-rings" aria-hidden="true"><i /><i /></span>
              <h3><span>{t.label}</span> {t.when}</h3>
              <Ticks items={t.get} />
              <p className={p.not}><b>What we can&apos;t promise</b>{t.not}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="packages">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <SectionHead title="What a month is made of." sub="This is the monthly plan, pointed at one goal. Any part can be swapped for another next month." />
            <p className="mt-6 text-[16.5px] leading-[1.6]">Month to month, and you keep everything we make. <TextLink href={PRICING_LINK.href}>{PRICING_LINK.label}</TextLink></p>
          </div>
          <div className={`${p.slipWrap} rv`}>
            <div className={p.slip}>
              <ul>
                <li><b>2</b><span>in-depth articles on your site, each with a tool or a table in it</span></li>
                <li><b>8</b><span>LinkedIn posts in your voice, designed and ready</span></li>
                <li><b>40</b><span>outlets written to at most, picked from the pages AI quotes</span></li>
                <li><b>80</b><span>AI answers read: your 20 questions, on 4 assistants, with a fix list</span></li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section id="faq" width="text"><SectionHead title="Questions owners ask" align="center" /><div className="mt-8"><Faq schema items={faqs} /></div></Section>
      <FinalCta link={{ href: "/book-call/?outcome=shortlisted", label: "or book a call" }} />
    </PaperShell>
  );
}
