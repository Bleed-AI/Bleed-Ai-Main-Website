import SvcNav from "@/components/svc/SvcNav";
import FadeIn from "@/components/svc/FadeIn";
import Footer from "@/components/Footer";
import { Arrow, CallLink, FreeBuildButton } from "@/components/svc/Bits";
import { SLOTS, THEMES, slotById } from "@/lib/slots";
import { SERVICE_MONTHS, TEAM } from "@/lib/site-copy";

/**
 * One service page in the service-company look (2026-12-16, Notion 438ddcc6). Replaces the slot-model page
 * (components/slot-page/SlotPage.tsx, kept for history). Cut on purpose: the per-service price and "Add it to your
 * plan" (direction call V6: one service at $495 is a lever Taha pulls live, nothing printed), the package cards, and
 * the drawn sample with an invented company. Months 1 to 3 come from lib/site-copy.ts for the five plan services.
 */
export default function ServicePage({ id }: { id: string }) {
  const s = slotById(id);
  const theme = THEMES.find((t) => t.id === s.theme)!;
  const months = SERVICE_MONTHS.find((m) => m.slot === s.id);
  const soon = s.status === "soon";
  const outbound = s.theme === "outbound";
  const siblings = SLOTS.filter((x) => x.theme === s.theme && x.id !== s.id);
  const people = TEAM.filter((p) => !p.ai);

  return (
    <>
      <main className="svc overflow-x-clip">
        <SvcNav />
        <FadeIn />
        <section className="pb-16 pt-10 sm:pt-16">
          <div className="wrap grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <div>
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[14px] text-[var(--ink3)]">
                <a href="/services/" className="no-underline hover:text-[var(--ink)]">Services</a>
                <span aria-hidden="true">/</span>
                <a href={`/services/#${theme.id}`} className="no-underline hover:text-[var(--ink)]">{theme.name}</a>
                <span aria-hidden="true">/</span>
                <span className="text-[var(--ink)]">{s.name}</span>
              </nav>
              <h1 className="m-0 mt-5 !text-[clamp(36px,4.3vw,58px)]">{s.title}</h1>
              <p className="lead mt-6">{s.tooltip}</p>
              {soon && (
                <p className="mb-0 mt-6 rounded-xl bg-[var(--stone)] px-4 py-3 text-[15px] text-[var(--ink)]">
                  Coming soon. This service is not running for anyone yet; ask Taha about it on a call.
                </p>
              )}
              <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
                <FreeBuildButton />
                <CallLink />
              </div>
              {outbound && !soon && (
                <p className="mb-0 mt-5 max-w-[560px] text-[15px] text-[var(--ink3)]">
                  Sending opens in small groups as inbox room frees up. Your first build here is a list of your buyers with two emails written, nothing sent.
                </p>
              )}
            </div>
            <aside className="card self-start p-6 sm:p-7">
              <p className="m-0 text-[14px] font-medium text-[var(--ink3)]">Every month</p>
              <p className="m-0 mt-2 text-[19px] font-medium leading-snug text-[var(--ink)]">{s.monthly}</p>
              <div className="mt-6 border-t border-[var(--line)] pt-5">
                <p className="m-0 text-[15px]">
                  Part of a plan built around one goal, with a kickoff call with Taha and a call every month. You approve every piece before it goes live.
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="flex -space-x-3">
                    {people.map((p) => (
                      <img key={p.id} src={p.photo} alt={p.name} width={40} height={40} className="face h-10 w-10 border-2 border-white" />
                    ))}
                  </div>
                  <a href="/team/" className="quiet text-[14px]">Who does the work</a>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {months && (
          <section className="sec band" aria-labelledby="months-h">
            <div className="wrap">
              <h2 id="months-h" className="fade m-0">Your first three months</h2>
              <ol className="m-0 mt-10 grid list-none gap-4 p-0 md:grid-cols-3">
                {months.months.map((m, k) => (
                  <li key={m.label} className="fade card p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="display text-[34px] leading-none text-[var(--red)]">{k + 1}</span>
                      <span className="text-[15px] font-semibold text-[var(--ink)]">{m.label}</span>
                    </div>
                    <p className="m-0 text-[16px] leading-relaxed">{m.body}</p>
                  </li>
                ))}
              </ol>
              <p className="fade mb-0 mt-5 rounded-2xl border border-dashed border-[#d6d0c6] px-5 py-4 text-[15px]">
                <span className="font-semibold text-[var(--ink)]">What we don&apos;t promise: </span>
                {months.notPromised}
              </p>
            </div>
          </section>
        )}

        {siblings.length > 0 && (
          <section className="sec">
            <div className="wrap">
              <h2 className="fade m-0 !text-[clamp(28px,3vw,38px)]">More {theme.name} work</h2>
              <ul className="m-0 mt-8 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
                {siblings.map((x) => (
                  <li key={x.id} className="fade">
                    <a href={`/services/${x.id}/`} className="group flex h-full flex-col rounded-[18px] border border-[var(--line)] p-5 no-underline transition-colors hover:border-[var(--ink)]">
                      <span className="text-[16px] font-semibold text-[var(--ink)]">
                        {x.name}
                        {x.status === "soon" && <span className="ml-2 text-[13px] font-medium text-[var(--ink3)]">soon</span>}
                      </span>
                      <span className="mt-1.5 text-[15px] leading-snug text-[var(--ink2)]">{x.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="on-red bg-[var(--red)] py-[72px] md:py-[100px]">
          <div className="wrap flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-[620px]">
              <h2 className="m-0 !text-white">See it before you pay for it.</h2>
              <p className="mb-0 mt-4 text-[18px]">Your first build is free: one finished thing made for your company. If it is useful, we talk about a plan. If not, you keep it.</p>
            </div>
            <FreeBuildButton white />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

/** The /services/ index in the same look: every service by theme, no prices (V6). */
export function ServiceIndex() {
  return (
    <>
      <main className="svc overflow-x-clip">
        <SvcNav />
        <FadeIn />
        <section className="pb-12 pt-12 sm:pt-16">
          <div className="wrap max-w-[860px]">
            <p className="label m-0">Services</p>
            <h1 className="m-0 mt-3 !text-[clamp(40px,5.5vw,68px)]">Everything we do, for one goal at a time.</h1>
            <p className="lead mt-6">
              A plan is built around the one result you want, from the services below. Most plans start with the AI answer check, articles, Get cited, LinkedIn posts and outreach.
            </p>
            <nav className="mt-8 flex flex-wrap gap-2" aria-label="Kinds of work">
              {THEMES.map((t) => (
                <a key={t.id} href={`#${t.id}`} className="rounded-full bg-[var(--stone)] px-5 py-3 text-[15px] font-semibold text-[var(--ink)] no-underline hover:bg-[var(--stone2)]">
                  {t.name}
                </a>
              ))}
            </nav>
          </div>
        </section>
        {THEMES.map((t, i) => {
          const list = SLOTS.filter((x) => x.theme === t.id);
          return (
            <section key={t.id} id={t.id} className={`scroll-mt-24 py-[64px] md:py-[88px] ${i % 2 === 0 ? "band" : ""}`}>
              <div className="wrap">
                <div className="fade max-w-[720px]">
                  <h2 className="m-0 !text-[clamp(30px,3.4vw,42px)]">{t.name}</h2>
                  <p className="lead mt-3">{t.blurb}</p>
                </div>
                <ul className="m-0 mt-8 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((x) => (
                    <li key={x.id} className="fade">
                      <a href={`/services/${x.id}/`} className="flex h-full flex-col rounded-[18px] border border-[var(--line)] bg-white p-5 no-underline transition-colors hover:border-[var(--ink)]">
                        <span className="text-[17px] font-semibold text-[var(--ink)]">
                          {x.name}
                          {x.status === "soon" && <span className="ml-2 text-[13px] font-medium text-[var(--ink3)]">soon</span>}
                        </span>
                        <span className="mt-1.5 text-[15px] leading-snug text-[var(--ink2)]">{x.title}</span>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--red)]">
                          See the months <Arrow />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
        <section className="sec">
          <div className="wrap flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <h2 className="m-0 max-w-[620px]">Not sure where to start? Tell us what you want built first.</h2>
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
