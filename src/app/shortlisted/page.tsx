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
import { SWAP_LINE } from "@/lib/slots";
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
  { when: "1", label: "Month", get: ["Your 20 buyer questions agreed with you, and a first reading before anything goes live", "Your first articles and 8 LinkedIn posts live", "Your site checked so Google, Bing and AI crawlers can read it"], not: "Any AI mention yet. It is too early, and anyone who promises one is guessing." },
  { when: "2 to 3", label: "Months", get: ["Articles indexed, and showing up in Google for long, specific questions", "First mentions on your narrow questions become possible", "Letters out to the lists and roundups AI reads"], not: "Being named for broad \u201cbest X\u201d questions. Those take longer." },
  { when: "6", label: "Month", get: ["A measured trend across all 20 questions and 4 assistants", "More sites mentioning you", "A clear read on which parts earn their place, so we can move the effort"], not: "Being \u201cthe\u201d recommendation by a set date. Nobody controls that." },
];

const faqs = [
  { q: "Will it sound like me?", text: "Yes. We learn your voice from your past posts, emails and a short call, and you approve every post before it goes out." },
  { q: "How much of my time does it take?", text: "About 10 minutes a week to approve things, and one short call to start." },
  { q: "Is AI writing it?", text: "Mostly, yes. AI agents do most of the production. You approve every piece of content before it goes live." },
  { q: "Will Google penalise this content?", text: "Not for being made with AI. Google says it rewards quality content however it is produced. What it does act against is lots of pages that add nothing, so we publish a few in-depth articles, each answering a real buyer question with its sources." },
  { q: "Do I need a new website?", text: "No. We publish the articles on your site, or set up a blog if you don't have one, and make small fixes so AI crawlers can read it. If you want the homepage rebuilt too, we can add that." },
  { q: "How is this different from a tracking tool?", text: "A tool tells you that you're missing. We do the work that gets you named, and the tracking is one part of it." },
  { q: "Can you change what you do for me later?", text: `Yes. ${SWAP_LINE} If the articles are working and the posts are not, next month has more articles in it.` },
  { q: "I already have an agency.", text: "Keep them if they get you named by ChatGPT. Get your first build free and compare." },
  { q: "What is the free first build?", text: "We run your AI search check on your buyers' questions and build the article that closes the worst gap, for you to judge. No card needed." },
  { q: "Can I cancel?", text: "Anytime. It's month to month, and you keep everything we made." },
];

export default function ShortlistedPage() {
  return (
    <PaperShell>
      <PageHero
        title={<>When your buyers ask ChatGPT who to hire, be on the <span className="whitespace-nowrap"><Strip>list</Strip>.</span></>}
        sub="Shortlisted is the monthly work that gets companies recommended by ChatGPT, Claude, Perplexity and Google's AI, and puts them in front of the same buyers on LinkedIn. Done for you, about 10 minutes a week of your time."
        actions={<><Btn href={DOOR}>{FREE_BUILD.label}</Btn><TextLink href="/book-call/?outcome=shortlisted">or book a call</TextLink></>}
        art={<ListPad first={first} />}
      />

      <Section id="answer" tone="ink" seed={5}>
        <SectionHead title="Your buyers already asked. Were you in the answer?" />
        <dl className={p.stats}>
          <div className="rv"><dt>of B2B software buyers start their research in an AI chatbot more often than on Google.</dt><dd>51%</dd><dd className={p.src}><Out href="https://learn.g2.com/g2-2026-ai-search-insight-report">G2 survey</Out>, March 2026, 1,076 buyers</dd></div>
          <div className="rv"><dt>say an AI chatbot led them to choose a different vendor than they expected.</dt><dd>69%</dd><dd className={p.src}>The same G2 survey</dd></div>
          <div className="rv"><dt>notice a vendor in an AI answer because it closely matches their use case. Only 7% because they recognise the name.</dt><dd>53%</dd><dd className={p.src}><Out href="https://www.semrush.com/blog/how-ai-shapes-b2b-buying/">Semrush survey</Out>, spring 2026, 519 US B2B professionals who use AI at work</dd></div>
        </dl>
        <p className="mt-12 max-w-[640px] text-[18px] leading-[1.6]">What gets a small company in is a page that describes its work in the words buyers use for their problem, somewhere AI reads.</p>
      </Section>

      <Section id="how">
        <SectionHead title="How AI decides who to recommend." sub="It searches, reads a handful of pages and repeats what they say. So we work on the pages it reads." />
        <Reasons rows={[
          { it: "It repeats what it reads", why: "If none of the pages it opens mention you, the answer won't either.", we: "We ask your 20 buyer questions every month and save every page it read.", id: "ai-search" },
          { it: "It likes numbers and sources", why: <>A <Out href="https://arxiv.org/abs/2311.09735">2024 study of AI answers</Out> found that pages with statistics, quotes and named sources get used more. Stuffing in keywords did not help.</>, we: "Every article answers one buyer question, with real numbers and where they came from.", id: "articles" },
          { it: "It believes other sites before yours", why: <>In <Out href="https://www.airops.com/research/the-influence-of-offsite-signals-in-ai-search">one study</Out> of 21,311 brand mentions in AI answers, 85% came from other people&apos;s sites.</>, we: "We write to the people behind the lists and roundups it already quotes.", id: "citations" },
          { it: "Then your buyer looks you up", why: <>After an AI names a vendor, <Out href="https://www.semrush.com/blog/how-ai-shapes-b2b-buying/">71% visit its website</Out> and 63% search for the company on Google.</>, we: "They find you posting something useful every week, in your own voice.", id: "linkedin-posts" },
        ]} />
      </Section>

      <Section id="work">
        <SectionHead title="Judge the work yourself." sub="All of this is ours. We run on our own company what we sell to yours." />
        <ul className={p.pieces}>
          {[
            { big: "89.8%", t: "of our 58 word emails reached a Microsoft inbox. At 173 words, none did. We tested six lengths and wrote it up.", href: "/services/articles/", l: "See the article we made of it", cls: "", rot: -0.6 },
            { big: "18 of 20", t: "AI answers about SEO articles named the same company. For winning back old customers the best was 6, so that place is still open.", href: "/services/ai-search/", l: "See the whole board", cls: p.red, rot: 0.8 },
            { big: "18", t: "letters to editors, out of 1,501 pages the assistants found.", href: "/services/citations/", l: "Read one of the letters", cls: p.cream, rot: -0.7 },
            { big: "7 slides", t: "turned that email test into a post for LinkedIn.", href: "/services/linkedin-posts/", l: "Flip through them", cls: "", rot: 0.5 },
          ].map((x) => <li key={x.href} className="rv"><a href={x.href} className={`${p.piece} ${x.cls}`} style={{ "--rot": `${x.rot}deg` } as CSSProperties}><b>{x.big}</b><p>{x.t}</p><span>{x.l}</span></a></li>)}
        </ul>
      </Section>

      <Section id="timeline" tone="paper" seed={11}>
        <SectionHead title="An honest timeline. No made up dates." sub="Getting named by AI is slow, steady work. This is what we expect, from doing it, and what we will not promise." />
        <ol className="sv-cal">
          {timeline.map((t, i) => (
            <li key={t.when} className="sv-leaf rv" style={{ "--d": `${i * 90}ms`, "--rot": `${[-0.6, 0.5, -0.4][i]}deg` } as CSSProperties}>
              <span className="sv-rings" aria-hidden="true"><i /><i /></span>
              <h3><span>{t.label}</span> {t.when}</h3>
              <Ticks items={t.get} />
              <p className={p.not}><b>What we won&apos;t promise</b>{t.not}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="packages">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <SectionHead title="What a month is made of." sub="Four kinds of work that feed each other. If the reading says one of them is not helping, we move that effort to one that is." />
            <p className="mt-6 text-[16.5px] leading-[1.6]">Month to month, and you keep everything we make. <TextLink href={PRICING_LINK.href}>{PRICING_LINK.label}</TextLink></p>
          </div>
          <div className={`${p.slipWrap} rv`}>
            <div className={p.slip}>
              <ul>
                <li><b>2 to 4</b><span>in-depth articles on your site, each with something to use in it</span></li>
                <li><b>8</b><span>LinkedIn posts in your voice, designed and ready</span></li>
                <li><b>40</b><span>outlets written to, roughly, picked from the pages AI quotes</span></li>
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
