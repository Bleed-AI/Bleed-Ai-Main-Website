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
            <p className="m-0 text-[13px] font-medium text-[var(--ink3)]">How a clinic buyer's question gets answered (example, names hidden)</p>
            <div className="mt-4 rounded-2xl bg-[var(--stone)] px-4 py-3 text-[16px] font-medium text-[var(--ink)]">{H.exampleQuestion}</div>
            <ol className="m-0 mt-4 list-none space-y-2 p-0">
              {[62, 48, 55].map((w, i) => (
                <li key={i} className="flex items-center gap-3 rounded-xl border border-[var(--line)] px-3 py-3">
                  <span className="display w-4 text-[16px] text-[var(--ink3)]">{i + 1}</span>
                  <span className="h-3 rounded-full bg-[#d9d4cb]" style={{ width: `${w}%` }} aria-hidden="true" />
                  <span className="ml-auto text-[13px] text-[var(--ink3)]">named</span>
                </li>
              ))}
            </ol>
            <p className="mb-0 mt-3 rounded-xl border-2 border-dashed border-[var(--red)] px-3 py-2.5 text-[15px] font-semibold text-[var(--red)]">Your product: not in the answer</p>
            <p className="mb-0 mt-4 text-[13px] text-[var(--ink3)]">We run your real buyer questions on ChatGPT, Claude, Perplexity and Google AI and show you the actual names and the pages behind them.</p>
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
          <ol className="m-0 mt-12 grid list-none gap-8 p-0 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {H.plan.map((s, i) => (
              <li key={s.name} className="fade border-t-2 border-[var(--ink)] pt-5">
                <span className="display text-[15px] text-[var(--red)]">{i + 1}</span>
                <h3 className="mb-0 mt-2 !text-[20px]">{s.name}</h3>
                <p className="mb-0 mt-2 text-[15.5px] leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ol>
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
            <img src="/images/penn/penn-happy.webp" alt="Penn, our AI assistant, smiling" width={150} height={164} className="penn-float h-auto w-[130px]" />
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
