import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import SvcNav from "@/components/svc/SvcNav";
import FadeIn from "@/components/svc/FadeIn";
import { CallLink, FreeBuildButton } from "@/components/svc/Bits";
import Footer from "@/components/Footer";
import { BUILD, HEALTHTECH as H, PROOF, TEAM } from "@/lib/site-copy";

// /healthtech (2026-12-16, Notion 438ddcc6). Taha's ruling #26: ONE healthtech page, done well, linked from the
// homepage and the nav. Hero line from POSITIONING option 2. Healthtech = software companies selling to clinics,
// practices and health systems (not the old /industries/healthcare page, which is outbound for clinics).
export const metadata: Metadata = buildMeta({
  title: "Marketing for healthtech software companies",
  description: "When a clinic or a health system asks ChatGPT which tool to buy, is your product named? A done-for-you marketing team for healthtech software: AI answer checks, articles, LinkedIn and outreach.",
  path: "/healthtech",
});

export default function HealthtechPage() {
  const people = TEAM.filter((p) => !p.ai);
  return (
    <>
    <main className="svc overflow-x-clip">
      <SvcNav />
      <FadeIn />

      <section className="pb-20 pt-12 sm:pt-20">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="label m-0">{H.eyebrow}</p>
            <h1 className="m-0 mt-3 max-w-[680px]">{H.headline}</h1>
            <p className="lead mt-7">{H.sub}</p>
            <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
              <FreeBuildButton />
              <CallLink />
            </div>
            <div className="mt-9 flex items-center gap-3">
              <div className="flex flex-none -space-x-3">
                {people.map((p) => (
                  <img key={p.id} src={p.photo} alt={p.name} width={44} height={44} className="face h-11 w-11 border-2 border-white" />
                ))}
              </div>
              <p className="m-0 text-[14px] text-[var(--ink3)]">The team that does the work, with Penn, our AI assistant</p>
            </div>
          </div>
          <div className="card p-5 sm:p-7">
            <p className="m-0 text-[14px] font-medium text-[var(--ink3)]">Your first build, for a healthtech company</p>
            <ol className="m-0 mt-5 list-none space-y-4 p-0">
              {[
                ["Your buyers' real questions", "We write 20 questions your buyers ask, like: \u201c" + H.exampleQuestion + "\u201d"],
                ["Who AI names today", "We ask ChatGPT, Claude, Perplexity and Google AI each one and record every company named."],
                ["The pages behind the answers", "The reviews, lists and articles the assistants read before they answered."],
                ["One article aimed at the biggest gap", "Sourced and ready for your site. You keep it, whatever you decide."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="display flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--stone)] text-[14px] text-[var(--red)]">{i + 1}</span>
                  <div>
                    <p className="m-0 text-[16px] font-semibold text-[var(--ink)]">{t}</p>
                    <p className="m-0 mt-1 text-[15px] leading-snug">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mb-0 mt-6 rounded-xl bg-[var(--red-soft)] px-4 py-3 text-[14.5px] font-medium text-[var(--red-deep)]">Free, no card. Then 15 minutes with Taha, if you want them.</p>
          </div>
        </div>
      </section>

      <section className="sec band">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="fade">
            <h2 className="m-0">{H.forTitle}</h2>
            <p className="lead mt-5">{H.forBody}</p>
          </div>
          <div>
            <h3 className="fade m-0 !text-[15px] !font-medium text-[var(--ink3)]" style={{ fontFamily: "General Sans, system-ui, sans-serif" }}>
              {H.whyTitle}
            </h3>
            <ul className="m-0 mt-5 list-none space-y-4 p-0">
              {H.why.map((w) => (
                <li key={w.name} className="fade card p-6">
                  <h3 className="m-0">{w.name}</h3>
                  <p className="mb-0 mt-2 text-[16px] leading-relaxed">{w.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="fade max-w-[720px]">
            <h2 className="m-0">{H.planTitle}</h2>
            <p className="lead mt-5">{H.priceLine}</p>
          </div>
          <dl className="m-0 mt-10 max-w-[920px] divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {H.plan.map((s) => (
              <div key={s.name} className="fade grid gap-1 py-5 md:grid-cols-[300px_1fr] md:gap-8">
                <dt className="text-[18px] font-semibold text-[var(--ink)]">{s.name}</dt>
                <dd className="m-0 text-[16px] leading-relaxed text-[var(--ink2)]">{s.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="sec band">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div className="fade">
            <h2 className="m-0">{H.monthTitle}</h2>
            <p className="lead mt-5">Every plan starts with a kickoff call with Taha and ends each month with a call on what moved.</p>
          </div>
          <ol className="fade m-0 list-none p-0">
            {H.month.map((m) => (
              <li key={m.day} className="grid grid-cols-[104px_1fr] gap-4 border-b border-[var(--line)] py-4 last:border-0 sm:grid-cols-[130px_1fr]">
                <span className="display text-[17px] text-[var(--red)]">{m.day}</span>
                <span className="text-[16px] text-[var(--ink)]">{m.body}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="fade rounded-[20px] bg-[var(--stone)] p-6 sm:p-9">
            <p className="label m-0">{H.storyTitle}</p>
            <h3 className="mb-0 mt-3 !text-[28px]">{PROOF.story.title}</h3>
            <p className="mb-0 mt-4 text-[17px] leading-relaxed">{PROOF.story.body}</p>
            <p className="mb-0 mt-5 text-[14px] text-[var(--ink3)]">{PROOF.story.note}</p>
          </div>
          <div className="fade">
            <h2 className="m-0 !text-[34px]">{H.notTitle}</h2>
            <ul className="m-0 mt-6 list-none space-y-4 p-0">
              {H.not.map((n) => (
                <li key={n} className="flex gap-4 text-[17px] text-[var(--ink)]">
                  <span className="mt-[11px] h-[2px] w-4 shrink-0 bg-[var(--red)]" aria-hidden="true" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="on-red bg-[var(--red)] py-[72px] md:py-[110px]">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="m-0 !text-white">{BUILD.title}</h2>
            <p className="mb-0 mt-5 max-w-[520px] text-[19px] leading-relaxed">
              For a healthtech company the first build is usually the AI answer check on your buyers&apos; real questions, with the article that closes the worst gap.
            </p>
            <div className="mt-9">
              <FreeBuildButton white />
            </div>
          </div>
          <div className="flex flex-col items-start gap-6 self-end lg:items-end lg:text-right">
            <img src="/images/penn/penn-happy.webp" alt="Penn, our AI assistant, smiling" width={150} height={164} className="penn-float h-auto w-[110px]" />
            <p className="m-0 -mt-4 text-[13px] !text-white/80">Penn, our AI assistant</p>
            <p className="m-0 text-[16px] !text-white/85">
              A person on the team replies to every ask within one working day. Prefer to talk first?
            </p>
            <a href="https://calendly.com/bleedai/bleedai-start-your-services-or-a-2-week-free-trial" target="_blank" rel="noopener noreferrer" className="-mt-3 inline-block text-[17px] font-semibold !text-white underline decoration-white/50 underline-offset-[5px]">
              Book 15 minutes with Taha
            </a>
          </div>
        </div>
      </section>
    </main>
      <Footer />
    </>
  );
}
