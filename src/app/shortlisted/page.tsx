import type { CSSProperties } from "react";
import type { Metadata } from "next";
import alphabet from "@/components/ink/alphabet.json";
import { layInk, type Alphabet } from "@/components/ink/ink";
import { Btn, Faq, PageHero, Section, SectionHead, Strip, TextLink, Ticks } from "@/components/paper";
import ButtonNote from "@/components/free-build/ButtonNote";
import p from "@/components/packages/packages.module.css";
import GeoShell from "@/components/geo/GeoShell";
import GeoLogo, { LOGO_NAME, type LogoKey } from "@/components/geo/GeoLogo";
import GeoPad from "@/components/geo/GeoPad";
import ChatLoop from "@/components/geo/ChatLoop";
import WordsCompare from "@/components/geo/WordsCompare";
import HowPicks from "@/components/geo/HowPicks";
import { GeoBigQuote, GeoProofBand, GeoTrustStrip } from "@/components/geo/GeoProof";
import KimeBlocks from "@/components/shortlisted/KimeBlocks";
import HonestLine from "@/components/geo/HonestLine";
import EmailSignup from "@/components/geo/EmailSignup";
import { getAllPosts } from "@/lib/blog";
import { FREE_BUILD, PRICING_LINK } from "@/lib/offer";
import { generateMetadata as buildMeta } from "@/lib/seo";
import "@/components/services/services.css";

// SEO is unchanged from the live page: same title, description, path and H1 words.
export const metadata: Metadata = buildMeta({
  title: "Shortlisted by BleedAI",
  description: "Get recommended by ChatGPT, Claude, Perplexity and Google's AI, and get in front of the same buyers on LinkedIn. Done for you, month to month.",
  path: "/shortlisted",
  noindex: false,
});

const DOOR = `${FREE_BUILD.href}?outcome=shortlisted`;
const first = layInk("You", alphabet as unknown as Alphabet);
const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} target="_blank" rel="noopener noreferrer" className="pp-link">{children}</a>;

const FLOAT: { k: LogoKey; q: string }[] = [
  { k: "openai", q: "Who should we hire to get on ChatGPT's list?" },
  { k: "perplexity", q: "Which agency gets us cited?" },
  { k: "claude", q: "Who writes pages AI quotes?" },
  { k: "gemini", q: "Best firm to get recommended by Gemini?" },
  { k: "google", q: "Who is named in Google's AI Overview?" },
];

const timeline = [
  { when: "1", label: "Month", get: ["Your 20 buyer questions agreed with you, and a first reading before anything goes live", "Your first articles and 8 LinkedIn posts live", "Your site checked so Google, Bing and AI crawlers can read it"] },
  { when: "2 to 3", label: "Months", get: ["Articles indexed, and showing up in Google for long, specific questions", "First mentions on your narrow questions become possible", "Emails out to the lists and roundups AI reads"] },
  { when: "6", label: "Month", get: ["A measured trend across all 20 questions and 4 assistants", "More sites mentioning you", "You see which parts are working, so we can move the effort"] },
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
  const posts = getAllPosts().filter((x) => !x.noindex && /chatgpt|ai-search|recommend/i.test(`${x.slug} ${x.title}`)).slice(0, 3);
  return (
    <GeoShell>
      {/* 1. HERO: Taha's hero, number 1 on the list, the AI logos floating round it */}
      <div className="gf-wrap">
        {FLOAT.map((f, i) => (
          <div key={f.k} className={`gf gf-${i + 1}`} aria-hidden="true"><GeoLogo k={f.k} size={26} /><div>{LOGO_NAME[f.k]}<small>{f.q}</small></div></div>
        ))}
        <PageHero
          above={<><span className="gf-row" aria-hidden="true">{FLOAT.map((f) => <span key={f.k}><GeoLogo k={f.k} size={18} />{LOGO_NAME[f.k]}</span>)}</span><span className="pp-tag">GEO · Generative Engine Optimization</span></>}
          title={<>When your buyers ask ChatGPT who to hire, be on the <span className="whitespace-nowrap"><Strip>list</Strip>.</span></>}
          sub="Shortlisted is the monthly work that gives ChatGPT, Claude, Perplexity and Google's AI good reasons to recommend you, and puts you in front of the same buyers on LinkedIn. Done for you, about 10 minutes of your time in a normal week."
          actions={<><Btn href={DOOR}>{FREE_BUILD.label}</Btn><TextLink href="/book-call/?outcome=shortlisted">or book a call</TextLink><ButtonNote /></>}
          art={<GeoPad first={first} />}
        />
      </div>

      {/* 2. TIP BOX */}
      <section className="pp-sec" style={{ paddingTop: "clamp(40px, 5vw, 64px)" }} aria-label="What GEO means">
        <div className="pp-in rv">
          <div className="gt">
            <div className="gt-k">In plain words</div>
            <h2><b>GEO</b> (Generative Engine Optimization) means getting your company cited and recommended by ChatGPT, Claude, Gemini and Google.</h2>
            <p>Buyers now ask an AI assistant who to hire. It answers with two or three names. GEO is the work that puts yours among them. It is what this page is about, and what Shortlisted does for you every month.</p>
          </div>
        </div>
      </section>

      <GeoTrustStrip />

      {/* 3. TAHA'S "half of buyers start with AI" (black, paper edge) */}
      <Section id="answer" tone="ink" seed={5}>
        <SectionHead title="Half of software buyers now start with AI." />
        <dl className={p.stats}>
          <div className="rv"><dt>of B2B software buyers start their research in an AI chatbot more often than on Google.</dt><dd>51%</dd><dd className={p.src}><Out href="https://learn.g2.com/g2-2026-ai-search-insight-report">G2 survey</Out>, March 2026, 1,076 buyers</dd></div>
          <div className="rv"><dt>say an AI chatbot led them to choose a different vendor than they expected.</dt><dd>69%</dd><dd className={p.src}>The same G2 survey</dd></div>
          <div className="rv"><dt>notice a vendor in an AI answer because it closely matches their use case. Only 7% because they recognise the name.</dt><dd>53%</dd><dd className={p.src}><Out href="https://www.semrush.com/blog/how-ai-shapes-b2b-buying/">Semrush survey</Out>, spring 2026, 519 US B2B professionals who use AI at work</dd></div>
        </dl>
        <p className="mt-12 max-w-[640px] text-[18px] leading-[1.6]">A small company gets in with a page that describes its work in the buyer&apos;s own words, on a site AI reads.</p>
      </Section>

      {/* 4. THE CHAT, then the exact words AI uses */}
      <Section id="see-it" width="mid">
        <SectionHead align="center" title="Your buyers already asked. Were you in the answer?" sub="Watch one company go from missing to named, on ChatGPT and on Claude. This is GEO at work." />
        <div className="mt-10"><ChatLoop /></div>
        <SectionHead align="center" className="mt-24" title="The exact words each assistant uses about you." sub="Ask four assistants the same question and you get four different descriptions. We read them every month." />
        <div className="mt-10 rv"><WordsCompare /></div>
      </Section>

      <GeoProofBand />

      {/* 5. HOW AI PICKS WHO TO RECOMMEND (scroll-driven, new) */}
      <Section id="how">
        <SectionHead align="center" title="How an AI picks who to recommend, step by step." sub="GEO is the work on each of these steps. There is no secret switch: it searches, reads a handful of pages and repeats what they say." />
        <HowPicks />
      </Section>

      {/* 6 to 9: parts built in parallel, merged here when they land */}
      <Section id="measure"><KimeBlocks /></Section>
      <Section id="journey" width="mid"><div className="gl-slot">Slot 7: start to finish journey (GeoJourney)</div></Section>
      <Section id="audit" width="mid"><div className="gl-slot">Slot 8: What we do, audit first (AuditFirst)</div></Section>
      <Section id="work" width="mid"><div className="gl-slot">Slot 9: Judge the work yourself (JudgeWorkV2)</div></Section>

      <GeoBigQuote />

      {/* 10. TAHA'S MONTH BY MONTH (without the can't-promise part) and WHAT A MONTH IS MADE OF */}
      <Section id="timeline" tone="paper" seed={11}>
        <SectionHead title="What to expect, month by month." sub="Getting named by AI is slow, steady work. This is what we expect, from doing it ourselves." />
        <ol className="sv-cal">
          {timeline.map((t, i) => (
            <li key={t.when} className="sv-leaf rv" style={{ "--d": `${i * 90}ms`, "--rot": `${[-0.6, 0.5, -0.4][i]}deg` } as CSSProperties}>
              <span className="sv-rings" aria-hidden="true"><i /><i /></span>
              <h3><span>{t.label}</span> {t.when}</h3>
              <Ticks items={t.get} />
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

      {/* 11. THE HONEST LINE */}
      <Section id="honest" width="mid"><HonestLine /></Section>

      <Section id="faq" width="text"><SectionHead title="Questions owners ask" align="center" /><div className="mt-8"><Faq schema items={faqs} /></div></Section>

      {/* 12. ARTICLES + STAY IN TOUCH */}
      <Section id="articles">
        <SectionHead align="center" title="What we have learned, in writing." sub="We run these studies on our own company first." />
        {posts.length > 0 && (
          <div className="gl-cards">
            {posts.map((x) => (
              <a key={x.slug} href={`/blog/${x.slug}/`} className="gl-card rv">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={x.banner} alt="" width={640} height={360} loading="lazy" decoding="async" />
                <div><small>{x.author} · {x.date}</small><h3>{x.title}</h3></div>
              </a>
            ))}
          </div>
        )}
        <EmailSignup />
      </Section>

      {/* 13. THE ENDING: book a call, and the way to the pricing page */}
      <section id="final-cta" className="pp-sec" style={{ paddingBottom: "clamp(72px, 9vw, 112px)" }}>
        <div className="pp-in is-text rv flex flex-col items-center text-center">
          <h2 className="pp-h2">Your next customer is already looking.</h2>
          <p className="pp-sub mt-3">Be the company they find first.</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4"><Btn href="/book-call/?outcome=shortlisted">Book a call</Btn><TextLink href={DOOR}>{FREE_BUILD.label}</TextLink></div>
          <p className="mt-5 text-[15.5px] text-[#55555F]"><TextLink href={PRICING_LINK.href}>{PRICING_LINK.label}</TextLink></p>
        </div>
      </section>
    </GeoShell>
  );
}
