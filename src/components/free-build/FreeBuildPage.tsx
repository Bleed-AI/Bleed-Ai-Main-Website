import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Testimonials from "@/components/Testimonials";
import FreeBuildForm from "./FreeBuildForm";
import { FREE_BUILD_PAGE as C } from "@/lib/free-build";

/**
 * The free build page, served at /free-build/ and at the old /trial/ address (cold emails and old posts link there).
 * The 2 free weeks are retired (Taha 2026-12-16 and 2026-12-17, campaign-master direction-2026-12 DECISIONS #18 #33 #75).
 * Same dark look as the rest of the live site; the client testimonials stay under the form as proof.
 * The old trial page is in git history (main, 39697bd and earlier).
 */
export default function FreeBuildPage({ path }: { path: string }) {
  return (
    <main className="bai relative overflow-x-clip">
      <Navigation />
      <section className="px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
          <div className="min-w-0">
            <div className="sec-label">First build free</div>
            <h1 className="font-display text-[38px] font-bold leading-[1.06] text-white sm:text-[56px]">
              {C.headline} <em className="hd-em">{C.headlineEm}</em>
            </h1>
            <p className="mt-5 max-w-lg text-[16.5px] leading-relaxed text-[#c3c8dc]">{C.sub}</p>
            <h2 className="mt-10 text-[12px] font-bold uppercase tracking-[0.14em] text-[#ff5a52]">{C.afterTitle}</h2>
            <ol className="mt-4 list-none space-y-5 p-0">
              {C.after.map((a, i) => (
                <li key={a.name} className="flex gap-4">
                  <span className="font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#B1130F]/50 bg-[#1a0d10] text-[15px] font-bold text-white">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="m-0 text-[16.5px] font-semibold text-white">{a.name}</p>
                    <p className="m-0 mt-0.5 text-[15px] leading-relaxed text-[#9099b8]">{a.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="min-w-0">
            <FreeBuildForm page={path} />
          </div>
        </div>
      </section>
      <Testimonials />
      <Footer />
    </main>
  );
}
