import SvcNav from "@/components/svc/SvcNav";
import PennBeat from "@/components/svc/PennBeat";
import PennTravel from "@/components/svc/PennTravel";
import FadeIn from "@/components/svc/FadeIn";
import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import MonthsTabs from "@/components/svc/MonthsTabs";
import { AiTag, CallLink, Faq, FreeBuildButton, TeamRoster, Arrow } from "@/components/svc/Bits";
import Footer from "@/components/Footer";
import { BUILD, CLOSE, DOORS, HERO, PROBLEM, PROOF, PROOF_STRIP, STEPS, TEAM, TEAM_PAGE, TEAM_SECTION } from "@/lib/site-copy";

// Homepage, service-company rebuild (2026-12-16, Notion 438ddcc6). Inherits indexed SEO metadata from app/layout.tsx.
// Plan, references and section reasons: campaign-master clients/bleedai/strategy/direction-2026-12/website-16dec/DESIGN-PLAN.md.
// Words live in lib/site-copy.ts. Cut on purpose from the slot-model homepage (kept on branch main history): the $495
// box, "Pick from 20 services", StatsStrip counters, Demos (invented examples), RepliesMarquee (unverified senders),
// HybridPackage, ResultsMarqueeTest (outbound proof, it lives on /outbound) and the long FAQ.

// Real numbers from our own published study (bleedai.com/blog/ai-search-citation-study-2026, 3 Nov 2026 reading;
// on the proof sheet). Round 1 judges flagged the placeholder answer ("A rival you know") as filler, so the picture is
// now what the study actually found: even the most named provider was missing from most answers.
// Names hidden on the homepage (round 3 judges: rival agencies on our own page read as advertising them); the
// study page names them.
const STUDY_TOP = [
  { name: "Provider A", n: 14 },
  { name: "Provider B", n: 11 },
  { name: "Provider C", n: 10 },
  { name: "Provider D", n: 10 },
  { name: "Provider E", n: 7 },
];

// Homepage description without a per-service price (direction call V6). The layout default carries lib/brand.ts.
export const metadata: Metadata = buildMeta({
  title: "BleedAI | The Last Marketing Team You'll Ever Hire",
  description: "BleedAI is a small done-for-you marketing team for B2B companies: AI answer checks, articles, LinkedIn posts, getting onto the pages AI quotes, and outreach. You approve every piece. Your first build is free.",
  path: "/",
});

function AnswerCard() {
  return (
    <div className="card p-5 sm:p-7">
      <p className="m-0 text-[13px] font-medium text-[var(--ink3)]">We tested our own category first. One of the 20 questions, word for word</p>
      <div className="mt-3 rounded-2xl bg-[var(--stone)] px-4 py-3 text-[15.5px] font-medium leading-snug text-[var(--ink)]">
        &ldquo;Which agencies help small B2B companies show up in AI search answers from ChatGPT, Perplexity and Google AI Overviews?&rdquo;
      </div>
      <p className="mb-0 mt-6 text-[14px] font-semibold text-[var(--ink)]">The providers AI named most, out of 80 answers</p>
      <ul className="m-0 mt-3 list-none space-y-2.5 p-0">
        {STUDY_TOP.map((x) => (
          <li key={x.name} className="grid grid-cols-[130px_1fr_28px] items-center gap-3 text-[14px] sm:grid-cols-[150px_1fr_28px]">
            <span className="truncate text-[var(--ink2)]">{x.name}</span>
            <span className="h-2.5 rounded-full bg-[var(--stone2)]" aria-hidden="true">
              <span className="block h-2.5 rounded-full bg-[var(--ink)]" style={{ width: `${(x.n / 80) * 100}%` }} />
            </span>
            <span className="text-right font-semibold text-[var(--ink)]">{x.n}</span>
          </li>
        ))}
        <li className="grid grid-cols-[130px_1fr_28px] items-center gap-3 text-[14px] sm:grid-cols-[150px_1fr_28px]">
          <span className="font-semibold text-[var(--red)]">Your company</span>
          <span className="text-[13px] font-medium text-[var(--red)]">We run this on your buyers&apos; questions</span>
          <span className="text-right font-semibold text-[var(--red)]">?</span>
        </li>
      </ul>
      <p className="mb-0 mt-5 text-[13px] text-[var(--ink3)]">Bars out of 80 answers: four assistants, 20 questions, read on 3 November 2026. Names are in the study.</p>
    </div>
  );
}

function DeliverySlips() {
  const rows = [
    { when: "Wednesday", what: "We send one finished article, free" },
    { when: "Thursday", what: "It goes live on their own blog" },
    { when: "Friday", what: "They pay for month one" },
  ];
  return (
    <ol className="m-0 list-none space-y-3 p-0">
      {rows.map((r, i) => (
        <li key={r.when} className="slip flex items-center gap-4 px-5 py-4" style={{ marginLeft: `${i * 18}px` }}>
          <span className="display w-[92px] shrink-0 text-[15px] text-[var(--red)]">{r.when}</span>
          <span className="text-[16px] font-medium text-[var(--ink)]">{r.what}</span>
        </li>
      ))}
    </ol>
  );
}

export default function Home() {
  return (
    <>
    <main className="svc overflow-x-clip">
      <SvcNav />
      <FadeIn />
      <PennTravel />

      {/* 1. Hero */}
      <section data-penn="hero" className="pb-20 pt-12 sm:pt-20 lg:pb-28">
        <div className="wrap grid items-center gap-16 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <div>
            <h1 className="m-0 max-w-[640px]">{HERO.headline}</h1>
            <p className="lead mb-0 mt-7 !text-[21px] !text-[var(--ink)] sm:!text-[23px]">{HERO.sub}</p>
            <p className="mb-0 mt-5 max-w-[560px] text-[17px]">{HERO.support}</p>
            <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
              <FreeBuildButton />
              <CallLink />
            </div>
            <p className="mb-0 mt-4 text-[14px] text-[var(--ink3)]">{HERO.buildGloss}</p>
            <div className="mt-6 flex items-center gap-3 lg:hidden">
              <div className="flex flex-none -space-x-3">
                {TEAM.filter((p) => !p.ai).map((p) => (
                  <img key={p.id} src={p.photo} alt={p.name} width={40} height={40} className="face h-10 w-10 border-2 border-white" />
                ))}
              </div>
              <p className="m-0 text-[14px] text-[var(--ink3)]">Taha, Sophiya, Shahwaiz and Elara, with Penn (AI)</p>
            </div>
            <p className="mb-0 mt-6 flex items-center gap-2 text-[14px] text-[var(--ink3)]">
              <span className="tracking-[2px] text-[#d99a1f]" aria-hidden="true">
                ★★★★★
              </span>
              {HERO.proof}
            </p>
          </div>
          <div className="pt-16 lg:pt-0">
            <TeamRoster />
          </div>
        </div>
      </section>

      {/* 2. Proof strip */}
      <section aria-label="In short" className="border-y border-[var(--line)]">
        <div className="wrap grid gap-3 py-6 sm:grid-cols-3">
          {PROOF_STRIP.map((x) => (
            <p key={x} className="m-0 text-center text-[15px] font-medium text-[var(--ink2)]">
              {x}
            </p>
          ))}
        </div>
      </section>

      {/* 3. The problem, as a picture */}
      <section data-penn="problem" className="sec band">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <PennBeat k="problem" side="left" />
            <h2 className="fade m-0 max-w-[560px]">{PROBLEM.title}</h2>
            <p className="lead mt-6">{PROBLEM.body}</p>
            <div className="mt-8 flex items-start gap-5 border-l-[3px] border-[var(--red)] pl-5">
              <span className="display shrink-0 text-[40px] leading-none text-[var(--ink)]">{PROBLEM.studyNumber}</span>
              <div>
                <p className="m-0 text-[16px] text-[var(--ink)]">{PROBLEM.studyLine}</p>
                <p className="m-0 mt-2 text-[15px]">{PROBLEM.studyMove}</p>
                <a href={PROBLEM.studyLink} className="quiet mt-3 inline-block text-[15px]">
                  {PROBLEM.studyLinkLabel}
                </a>
              </div>
            </div>
          </div>
          <div className="fade">
            <AnswerCard />
          </div>
        </div>
      </section>

      {/* 4. The work, one story */}
      <section id="how" data-penn="steps" className="sec scroll-mt-20">
        <div className="wrap">
          <div className="relative max-w-[720px]">
            <PennBeat k="steps" side="left" />
            <h2 className="fade m-0">{STEPS.title}</h2>
            <p className="lead mt-5">{STEPS.intro}</p>
          </div>
          <ol className="m-0 mt-14 grid list-none gap-10 p-0 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {STEPS.items.map((s, i) => (
              <li key={s.name} className="fade border-t-2 border-[var(--ink)] pt-6">
                <span className="display text-[15px] text-[var(--red)]">Step {i + 1}</span>
                <h3 className="mb-0 mt-2 !text-[30px]">{s.name}</h3>
                <p className="m-0 mt-1 text-[14px] font-semibold text-[var(--ink)]">{s.service}</p>
                <p className="mb-0 mt-3 text-[16px] leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. The free build */}
      <section data-penn="build" data-penn-side="left" className="on-red bg-[var(--red)] py-[72px] md:py-[120px]">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div className="relative">
            <PennBeat k="build" side="left" onRed />
            <h2 className="fade m-0 !text-white">{BUILD.title}</h2>
            <p className="mb-0 mt-6 max-w-[520px] text-[20px] leading-relaxed">{BUILD.body}</p>
            <div className="mt-9">
              <FreeBuildButton white />
            </div>
          </div>
          <div className="fade">
            <p className="m-0 text-[15px] font-medium !text-white/85">{BUILD.choicesTitle}</p>
            <ul className="m-0 mt-4 list-none space-y-3 p-0">
              {BUILD.choices.map((c) => (
                <li key={c} className="slip flex items-start gap-4 px-5 py-4 text-[16px] font-medium leading-snug text-[var(--ink)]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#b1130f" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="wrap">
          <p className="mb-0 mt-16 text-[15px] font-medium !text-white/85">{BUILD.afterTitle}</p>
          <ol className="m-0 mt-5 grid list-none gap-8 border-t border-white/30 p-0 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {BUILD.after.map((a, i) => (
              <li key={a.name}>
                <span className="display text-[15px] text-white/70">{i + 1}</span>
                <p className="m-0 mt-1 text-[18px] font-semibold">{a.name}</p>
                <p className="m-0 mt-1.5 text-[16px] !text-white/85">{a.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Your team */}
      <section data-penn="team" className="sec">
        <div className="wrap">
          <div className="fade flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[640px]">
              <h2 className="m-0">{TEAM_SECTION.title}</h2>
              <p className="lead mt-5">{TEAM_SECTION.body}</p>
            </div>
          </div>
          <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <ul className="fade m-0 list-none space-y-6 p-0">
              {TEAM_PAGE.how.map((h) => (
                <li key={h.name} className="flex gap-4">
                  <span className="mt-[11px] h-[2px] w-5 shrink-0 bg-[var(--red)]" aria-hidden="true" />
                  <div>
                    <p className="m-0 text-[18px] font-semibold text-[var(--ink)]">{h.name}</p>
                    <p className="m-0 mt-1 text-[16px]">{h.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="fade grid grid-cols-2 gap-4 sm:grid-cols-3">
              {TEAM.map((p) => (
                <figure key={p.id} className="m-0 flex flex-col items-center rounded-[20px] bg-[var(--stone)] px-3 py-6 text-center">
                  <img src={p.photo} alt={p.ai ? "Penn, a round red felt character" : p.name} width={96} height={96} className="face h-24 w-24" />
                  <figcaption className="mt-3">
                    <span className="block text-[16px] font-semibold text-[var(--ink)]">
                      {p.name}
                      {p.ai && <AiTag />}
                    </span>
                    <span className="mt-0.5 block text-[13.5px] leading-snug text-[var(--ink3)]">{p.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="mt-8 flex lg:justify-end">
            <a href="/team/" className="quiet text-[17px]">
              {TEAM_SECTION.link} <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* 7. Months 1, 2, 3 */}
      <section data-penn="months" className="sec band">
        <div className="wrap">
          <div className="relative max-w-[720px]">
            <PennBeat k="months" side="left" />
            <h2 className="fade m-0">What your first three months look like</h2>
            <p className="lead mt-5">A plan is built from these five services, around one goal. Here is what each one does in months 1, 2 and 3.</p>
          </div>
          <div className="fade mt-10">
            <MonthsTabs />
          </div>
        </div>
      </section>

      {/* 8. Proof */}
      <section data-penn="proof" className="sec" id="results-section">
        <div className="wrap">
          <div className="relative">
            <PennBeat k="proof" side="left" />
            <h2 className="fade m-0 max-w-[720px]">{PROOF.title}</h2>
          </div>
          <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div className="fade rounded-[20px] bg-[var(--stone)] p-6 sm:p-9">
              <p className="label m-0">{PROOF.story.label}</p>
              <h3 className="mb-0 mt-3 !text-[30px]">{PROOF.story.title}</h3>
              <p className="mb-0 mt-4 text-[17px] leading-relaxed">{PROOF.story.body}</p>
              <div className="mt-8">
                <DeliverySlips />
              </div>
              <p className="mb-0 mt-6 text-[14px] text-[var(--ink3)]">{PROOF.story.note}</p>
            </div>
            <div className="fade">
              <p className="m-0 text-[15px] font-medium text-[var(--ink3)]">{PROOF.quotesLabel}</p>
              <div className="mt-4 space-y-8">
                {PROOF.quotes.map((q) => (
                  <figure key={q.who} className="m-0 border-l-[3px] border-[var(--line)] pl-5">
                    <blockquote className="m-0 text-[18px] font-medium leading-relaxed text-[var(--ink)]">&ldquo;{q.text}&rdquo;</blockquote>
                    <figcaption className="mt-3 text-[15px] text-[var(--ink3)]">
                      <span className="font-semibold text-[var(--ink)]">{q.who}</span>, {q.where}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9 and 10. The doors */}
      <section className="pb-[72px] md:pb-[120px]" aria-label="Other ways in">
        <div className="wrap grid gap-4 md:grid-cols-2">
          {[DOORS.healthtech, DOORS.outbound].map((d, i) => (
            <a
              key={d.href}
              href={d.href}
              className={`fade group block rounded-[20px] p-7 no-underline transition-colors sm:p-9 ${i === 0 ? "bg-[var(--ink)]" : "bg-[var(--stone)] hover:bg-[var(--stone2)]"}`}
            >
              <h3 className={`m-0 !text-[26px] ${i === 0 ? "!text-white" : ""}`}>{d.title}</h3>
              <p className={`mb-0 mt-3 text-[16px] ${i === 0 ? "!text-white/80" : ""}`}>{d.body}</p>
              <span className={`mt-6 inline-flex items-center gap-2 text-[16px] font-semibold ${i === 0 ? "text-white" : "text-[var(--ink)]"}`}>
                {d.link} <Arrow />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* 11. Questions */}
      <section data-penn="faq" className="sec band">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="relative">
            <PennBeat k="faq" side="left" />
            <h2 className="fade m-0">Questions people ask first</h2>
          </div>
          <div className="fade">
            <Faq />
          </div>
        </div>
      </section>

      {/* 12. Close */}
      <section data-penn="close" className="sec">
        <div className="wrap flex flex-col items-center text-center">
          <img src="/images/penn/penn-happy.webp" alt="Penn, our AI assistant, smiling" width={170} height={186} className="penn-float h-auto w-[120px] sm:w-[140px]" />
          <p className="m-0 mt-2 text-[13px] text-[var(--ink3)]">Penn, our AI assistant</p>
          <h2 className="mb-0 mt-6 max-w-[720px]">{CLOSE.title}</h2>
          <p className="lead mx-auto mt-5">{CLOSE.body}</p>
          <div className="mt-9 flex flex-col items-center gap-5">
            <FreeBuildButton />
            <CallLink />
          </div>
        </div>
      </section>

    </main>
      <Footer />
    </>
  );
}
