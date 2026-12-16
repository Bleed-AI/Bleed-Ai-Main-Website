import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import SvcNav from "@/components/svc/SvcNav";
import FadeIn from "@/components/svc/FadeIn";
import { CallLink, FreeBuildButton, PersonCard } from "@/components/svc/Bits";
import Footer from "@/components/Footer";
import { TEAM, TEAM_PAGE } from "@/lib/site-copy";

// /team (2026-12-16, Notion 438ddcc6). Taha's ruling #40: the personas appear as team members beside
// Taha, Sophiya and Shahwaiz, with their photos from LinkedIn. Penn is always labelled as AI.
export const metadata: Metadata = buildMeta({
  title: "Our team",
  description: "The people behind your marketing at BleedAI: a small team with AI agents we built ourselves. Every client gets a kickoff call with Taha and a call every month.",
  path: "/team",
});

export default function TeamPage() {
  return (
    <>
    <main className="svc overflow-x-clip">
      <SvcNav />
      <FadeIn />
      <section className="pb-16 pt-14 sm:pt-20">
        <div className="wrap max-w-[860px]">
          <p className="label m-0">Team</p>
          <h1 className="m-0 mt-3">{TEAM_PAGE.headline}</h1>
          <p className="lead mt-6">{TEAM_PAGE.sub}</p>
        </div>
      </section>

      <section className="pb-[72px] md:pb-[110px]">
        <div className="wrap grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((p) => (
            <div key={p.id} className="fade">
              <PersonCard p={p} big />
            </div>
          ))}
          <div className="fade flex flex-col justify-end rounded-[20px] bg-[var(--stone)] p-7">
            <img src="/images/penn/penn-proud.webp" alt="Penn, our AI assistant" width={140} height={150} className="penn-float mb-auto h-auto w-[120px]" />
            <p className="m-0 mt-6 text-[17px] font-medium text-[var(--ink)]">Penn is the only one of us who never sleeps. He hands everything that needs a person to the rest of the team.</p>
          </div>
        </div>
      </section>

      <section className="sec band">
        <div className="wrap">
          <h2 className="fade m-0 max-w-[720px]">{TEAM_PAGE.howTitle}</h2>
          <ol className="m-0 mt-12 grid list-none gap-8 p-0 md:grid-cols-2 lg:grid-cols-4">
            {TEAM_PAGE.how.map((h, i) => (
              <li key={h.name} className="fade border-t-2 border-[var(--ink)] pt-6">
                <span className="display text-[15px] text-[var(--red)]">{i + 1}</span>
                <h3 className="mb-0 mt-2">{h.name}</h3>
                <p className="mb-0 mt-3 text-[16px] leading-relaxed">{h.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <h2 className="m-0 max-w-[620px]">See what we would build for you first.</h2>
          <div className="flex flex-col items-start gap-4">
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
