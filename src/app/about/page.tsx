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
  { big: "5.0", where: "Clutch", href: CLUTCH, note: "From 5 reviews. The newest is five stars from DeelFlows, 21 December 2026." },
  { big: "4.9", where: "Upwork", href: UPWORK, note: "From 70 reviews on Taha's own profile, going back years. Many are about the AI work he did before." },
  { big: "Top 2026", where: "TechReviewer", href: "https://techreviewer.co/companies/bleed-ai", note: "On their 2026 lists of top digital, email and social media marketing agencies." },
  { big: "Results", where: "Campaign numbers and client videos", href: "/#results-section", note: "Dashboards from campaigns we ran, and three clients on camera." },
  { big: "Company page", where: "LinkedIn", href: "https://www.linkedin.com/company/bleedai", note: "What we are working on this week." },
];

/** Two things from their desks, cut from paper, until there are photos. */
const Notepad = () => (
  <svg viewBox="0 0 110 110"><g transform="rotate(-4 55 55)"><rect x="22" y="14" width="66" height="84" rx="4" fill="#E6DEC9" /><rect x="18" y="10" width="66" height="84" rx="4" fill="#fff" stroke="#DAD3C4" /><path d="M18 24h66" stroke="#C4161C" strokeWidth="3" /><g fill="none" stroke="#C4161C" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M27 39l4 5 8-10M27 57l4 5 8-10" /></g><g stroke="#B9B2A2" strokeWidth="4" strokeLinecap="round"><path d="M46 40h28M46 58h22M46 76h26" /></g><rect x="26" y="70" width="12" height="12" rx="2" fill="none" stroke="#B9B2A2" strokeWidth="3" /></g><g transform="rotate(38 82 66)"><rect x="77" y="30" width="11" height="58" rx="2" fill="#17171A" /><path d="M77 88h11l-5.500 13z" fill="#E6DEC9" /><path d="M81 97h3l-1.500 4z" fill="#17171A" /><rect x="77" y="30" width="11" height="9" fill="#C4161C" /></g></svg>
);
const Mailboxes = () => (
  <svg viewBox="0 0 110 110"><g transform="rotate(2 55 55)"><rect x="12" y="16" width="86" height="80" rx="4" fill="#17171A" /><g fill="#F4F1EA"><rect x="19" y="23" width="33" height="20" rx="2" /><rect x="58" y="23" width="33" height="20" rx="2" /><rect x="19" y="47" width="33" height="20" rx="2" /><rect x="58" y="47" width="33" height="20" rx="2" /><rect x="19" y="71" width="33" height="20" rx="2" /></g><rect x="58" y="71" width="33" height="20" rx="2" fill="#3A3A42" /><g fill="none" stroke="#A79E8A" strokeWidth="2.500"><path d="M21 25l14.500 10L50 25M60 25l14.500 10L89 25M21 49l14.500 10L50 49M21 73l14.500 10L50 73" /></g><g transform="rotate(-9 76 52)"><rect x="60" y="38" width="36" height="24" rx="2" fill="#fff" /><path d="M61 40l17 12 17-12" fill="none" stroke="#C4161C" strokeWidth="3.500" /></g></g></svg>
);

export default function AboutPage() {
  return (
    <PaperShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />

      <PageHero
        title="A small team that runs your marketing for you"
        sub="Three people and the software we built. We work for B2B companies that already sell and have nobody to run the marketing every week."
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
            <span className={s.thing}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/taha-headshot.jpg" alt="" width={96} height={96} loading="lazy" className={s.face} /></span>
            <h3>Taha Anwar</h3>
            <p className={s.role}>Founder</p>
            <p>Built AI systems and taught them to more than a million students before Bleed AI. Runs strategy, offers and every client&apos;s direction. <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="pp-link">Taha on LinkedIn</a></p>
          </li>
          <li className="rv">
            <span className={s.thing} aria-hidden="true"><Notepad /></span>
            <h3>Sophiya Imran</h3>
            <p className={s.role}>Commercial and client strategy</p>
            <p>Your onboarding, your campaign strategy and the report you read every month.</p>
          </li>
          <li className="rv">
            <span className={s.thing} aria-hidden="true"><Mailboxes /></span>
            <h3>Shahwaiz</h3>
            <p className={s.role}>Infrastructure</p>
            <p>The sending domains, the mailboxes, the automations, and the reason your main domain never gets touched.</p>
          </li>
          <li className={`rv ${s.ai}`}>
            <span className={s.thing}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/penn/cut-reading.webp" alt="" width={110} height={110} loading="lazy" /></span>
            <h3>Penn</h3>
            <p className={s.role}>AI, not a person</p>
            <p>Our software for replies. He reads every answer to our own campaigns, day and night, looks up who wrote it and writes back.</p>
          </li>
        </ul>
      </Section>

      <Section id="how" tone="paper" seed={7}>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <SectionHead title="An engineer started this." sub="Bleed AI began in 2021 as an AI workshop: computer vision, custom software, courses. Our older reviews are about that work. Marketing came later, and we built it the same way, as systems we can measure and fix." />
          <dl className={s.split}>
            <div className="rv"><dt>The machines</dt><dd>do most of the production: the research, the first drafts, the designs, the sending, the counting.</dd></div>
            <div className="rv"><dt>We</dt><dd>decide what is worth doing this month, set the direction, and stop what isn&apos;t working.</dd></div>
            <div className="rv"><dt>You</dt><dd>approve every piece of content before it goes live. Around ten minutes a week.</dd></div>
          </dl>
        </div>
      </Section>

      <Section id="facts">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <SectionHead title="The plain facts" />
        <dl className={s.facts}>
          {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          <div><dt>Bleed AI Academy</dt><dd>Our old teaching arm, same founder. The computer vision lessons you may find online are ours.</dd></div>
        </dl>
        </div>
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
