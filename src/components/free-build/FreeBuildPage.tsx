import { PaperShell, Section, SectionHead, Steps, Strip } from "@/components/paper";
import TrustStrip from "@/components/home/TrustStrip";
import FreeBuildForm from "./FreeBuildForm";
import { FREE_BUILD_PAGE as C } from "@/lib/free-build";

/**
 * The free build page. The old /trial/ address forwards here (vercel.json).
 * The 2 free weeks are retired (Taha 2026-12-16 and 2026-12-17, campaign-master direction-2026-12 DECISIONS #18 #33 #75).
 * 2026-12-30: pick a choice, see a finished one, ask for yours, all in one place.
 */
export default function FreeBuildPage({ path }: { path: string }) {
  return (
    <PaperShell>
      <div className="pp-in" style={{ paddingTop: "clamp(32px, 4vw, 56px)" }}>
        <h1 className="pp-h1">{C.headline} <Strip>{C.headlineEm}</Strip></h1>
        <p className="pp-sub mt-4" style={{ maxWidth: "46em" }}>{C.sub} {C.pick}</p>
        <FreeBuildForm page={path} />
      </div>
      <Section>
        <SectionHead title={C.afterTitle} />
        <div className="fb-after mt-9"><Steps items={C.after.map((s) => ({ title: s.name, body: s.body }))} /></div>
      </Section>
      <div style={{ padding: "clamp(56px, 7vw, 88px) 0 72px" }}><TrustStrip /></div>
    </PaperShell>
  );
}
