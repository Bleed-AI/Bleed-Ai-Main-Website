import SvcNav from "@/components/svc/SvcNav";
import FreeBuildForm from "@/components/svc/FreeBuildForm";
import Footer from "@/components/Footer";
import { BUILD, FREE_BUILD_PAGE as C, TEAM } from "@/lib/site-copy";

/** The free build page, served at /free-build/ and at the old /trial/ address. */
export default function FreeBuildPage({ path }: { path: string }) {
  const people = TEAM.filter((p) => !p.ai);
  return (
    <>
    <main className="svc overflow-x-clip">
      <SvcNav />
      <section className="pb-[72px] pt-12 sm:pt-16 md:pb-[110px]">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div>
            <h1 className="m-0 !text-[clamp(40px,5vw,62px)]">{C.headline}</h1>
            <p className="lead mt-6">{C.sub}</p>
          </div>
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <FreeBuildForm page={path} />
          </div>
          <div className="lg:col-start-1 lg:row-start-2">
            <ol className="m-0 list-none space-y-5 p-0">
              {BUILD.after.map((a, i) => (
                <li key={a.name} className="flex gap-4">
                  <span className="display flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--stone)] text-[15px] text-[var(--red)]">{i + 1}</span>
                  <div>
                    <p className="m-0 text-[17px] font-semibold text-[var(--ink)]">{a.name}</p>
                    <p className="m-0 mt-0.5 text-[16px]">{a.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex items-center gap-3">
              <div className="flex flex-none -space-x-3">
                {people.map((p) => (
                  <img key={p.id} src={p.photo} alt={p.name} width={44} height={44} className="face h-11 w-11 border-2 border-white" />
                ))}
              </div>
              <p className="m-0 text-[14px] text-[var(--ink3)]">Read by a person on the team, not a bot</p>
            </div>
          </div>
        </div>
      </section>
    </main>
      <Footer />
    </>
  );
}
