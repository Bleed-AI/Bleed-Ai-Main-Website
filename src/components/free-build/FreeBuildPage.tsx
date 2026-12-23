import PaperShell from "@/components/paper-sub/PaperShell";
import TrustStrip from "@/components/home/TrustStrip";
import FreeBuildForm from "./FreeBuildForm";
import { FREE_BUILD_PAGE as C } from "@/lib/free-build";

/**
 * The free build page, served at /free-build/ and at the old /trial/ address (cold emails and old posts link there).
 * The 2 free weeks are retired (Taha 2026-12-16 and 2026-12-17, campaign-master direction-2026-12 DECISIONS #18 #33 #75).
 * One-action page in the paper theme (SUBPAGES-24DEC/PRINCIPLES.md): one line, the form, a little proof.
 * The old page (4 steps, testimonial wall) is in git history (branch site-paper-all-pages-2026-12-24, 9879b10).
 */
export default function FreeBuildPage({ path }: { path: string }) {
  return (
    <PaperShell>
      <section className="ps-hero ps-wrap">
        <div className="ps-center" style={{ maxWidth: 720 }}>
          <h1 className="ps-h1">
            {C.headline} <span className="ps-swap">{C.headlineEm}</span>
          </h1>
          <p className="ps-lead ps-center mt-6">{C.sub}</p>
        </div>
        <div className="mt-12" style={{ maxWidth: 680, marginLeft: "auto", marginRight: "auto" }}>
          <FreeBuildForm page={path} />
        </div>
      </section>
      <div className="ps-blk ps-last">
        <TrustStrip />
      </div>
    </PaperShell>
  );
}
