import { FinalCta, FreeBuildBtn, PageHero, PaperShell, Section, SectionHead, TextLink } from "@/components/paper";
import { generateMetadata as genMeta } from "@/lib/seo";
import s from "./about.module.css";

export const metadata = genMeta({
  title: "About Bleed AI | A done-for-you marketing team for small B2B companies",
  description:
    "Who runs Bleed AI, what we do, how we price it and where we are: a Wyoming-registered LLC with a remote team, running cold email, LinkedIn, articles and AI search visibility for small B2B companies.",
  path: "/about",
  keywords: ["about bleed ai", "bleed ai team", "bleed ai founder", "taha anwar", "done for you marketing team"],
});

const LINKEDIN = "https://www.linkedin.com/in/taha-outbound";
const CLUTCH = "https://clutch.co/profile/bleed-ai";
const UPWORK = "https://www.upwork.com/freelancers/~01205b53aeda887582";

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Bleed AI",
  alternateName: "BleedAI",
  url: "https://bleedai.com",
  logo: "https://bleedai.com/images/bleed-ai-logo.svg",
  foundingDate: "2021",
  founder: { "@type": "Person", name: "Taha Anwar", jobTitle: "Founder", sameAs: [LINKEDIN] },
  address: { "@type": "PostalAddress", addressRegion: "WY", addressCountry: "US" },
  description:
    "A done-for-you marketing team for small B2B companies. Cold email, LinkedIn content, articles and AI search visibility as monthly services you can swap, month to month.",
  sameAs: ["https://www.linkedin.com/company/bleedai", CLUTCH],
};

const facts: [string, React.ReactNode][] = [
  ["What we are", "A done-for-you marketing team for small B2B companies, 2 to 60 people."],
  ["What we run", "Cold email campaigns with replies handled, LinkedIn outreach and founder posts, articles, and AI search visibility (getting named by ChatGPT, Claude, Perplexity and Google AI)."],
  ["How we price it", <>One monthly plan, month to month. The number is on the <TextLink href="/pricing/">pricing page</TextLink>. Your first build is free.</>],
  ["Where we are", "We're a Wyoming-registered LLC and the team works remotely."],
  ["Founded", "2021"],
];

const checks: { big: string; where: string; href: string; note: string }[] = [
  { big: "5.0", where: "Clutch", href: CLUTCH, note: "From 5 reviews. The newest one is from December 2026." },
  { big: "4.9", where: "Upwork", href: UPWORK, note: "From 70 reviews on Taha's own profile, going back years." },
  { big: "Top 2026", where: "TechReviewer", href: "https://techreviewer.co/companies/bleed-ai", note: "On their 2026 lists of top digital, email and social media marketing agencies." },
  { big: "Results", where: "Campaign numbers and client videos", href: "/#results-section", note: "Dashboards from campaigns we ran, and three clients on camera." },
  { big: "Company page", where: "LinkedIn", href: "https://www.linkedin.com/company/bleedai", note: "What we are working on this week." },
];

export default function AboutPage() {
  return (
    <PaperShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />

      <PageHero
        title="A small team that runs your marketing for you"
        sub="Three people, a red felt robot and a lot of machinery. We work for B2B companies that already sell and have nobody to run the marketing every week."
        actions={<><FreeBuildBtn /><TextLink href="/book-call/">or talk to Taha</TextLink></>}
        art={
          <figure className={s.portrait}>
            <span className={s.tape} aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/taha-anwar-desk-640.webp" alt="Taha Anwar, founder of Bleed AI, at his desk" width={640} height={853} className={s.photo} />
            <figcaption className={s.label}><b>Taha Anwar</b><span>Founder</span></figcaption>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/penn/cut-waving.webp" alt="Penn, our AI assistant, a round red felt character, waving" width={220} height={220} className={s.penn} />
          </figure>
        }
      />

      <Section id="team">
        <SectionHead title="Who you deal with." sub="There are three of us, so you always know who you are talking to." />
        <ul className={s.team}>
          <li className="rv">
            <h3>Taha Anwar</h3>
            <p className={s.role}>Founder</p>
            <p>Built AI systems and taught them to more than a million students before Bleed AI. Runs strategy, offers and every client&apos;s direction. <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="pp-link">Taha on LinkedIn</a></p>
          </li>
          <li className="rv">
            <h3>Sophiya Imran</h3>
            <p className={s.role}>Commercial and client strategy</p>
            <p>Your onboarding, your campaign strategy and the report you read every month.</p>
          </li>
          <li className="rv">
            <h3>Shahwaiz</h3>
            <p className={s.role}>Infrastructure</p>
            <p>The sending domains, the mailboxes, the automations, and the reason your main domain never gets touched.</p>
          </li>
          <li className={`rv ${s.ai}`}>
            <h3>Penn {/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/penn/cut-reading.webp" alt="" width={64} height={64} className={s.pennSmall} loading="lazy" /></h3>
            <p className={s.role}>AI, not a person</p>
            <p>Our software for replies. He reads every answer to our own campaigns, day and night, looks up who wrote it and writes back.</p>
          </li>
        </ul>
      </Section>

      <Section id="how" tone="paper" seed={7}>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <SectionHead title="An engineer started this, and it shows." sub="Bleed AI began in 2021 as an AI workshop: computer vision, custom software, courses. Our older reviews are about that work. Marketing came later, and we built it the same way, as systems we can measure and fix." />
          <dl className={s.split}>
            <div className="rv"><dt>The machines</dt><dd>do most of the production: the research, the first drafts, the designs, the sending, the counting.</dd></div>
            <div className="rv"><dt>We</dt><dd>decide what is worth doing this month, set the direction, and stop what isn&apos;t working.</dd></div>
            <div className="rv"><dt>You</dt><dd>approve every piece of content before it goes live. Around ten minutes a week.</dd></div>
          </dl>
        </div>
      </Section>

      <Section id="facts" width="mid">
        <SectionHead title="The plain facts." />
        <dl className={s.facts}>
          {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          <div><dt>Bleed AI Academy</dt><dd>Our old teaching arm, same founder. The computer vision lessons you may find online are ours.</dd></div>
        </dl>
      </Section>

      <Section id="check">
        <SectionHead title="Check us before you talk to us." sub="Everything here sits on somebody else's site or shows the raw numbers." />
        <ul className={s.checks}>
          {checks.map((c) => (
            <li key={c.where} className="rv">
              <a href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <b className={/\d/.test(c.big) ? s.num : ""}>{c.big}</b>
                <span className={s.where}>{c.where}</span>
                <span className={s.note}>{c.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <FinalCta />
    </PaperShell>
  );
}
