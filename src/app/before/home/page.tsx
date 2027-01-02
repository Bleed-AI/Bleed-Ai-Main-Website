import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import { Plus_Jakarta_Sans, Special_Gothic_Condensed_One } from "next/font/google";
import Navigation from "@/components/Navigation";
import SiteFooter from "@/components/SiteFooter";
import { LOOK } from "@/components/lab/look/script";
import HomeMotion from "@/components/home/HomeMotion";
import Hero from "@/components/lab/hero/N";
import Ways from "@/components/lab/ways/B";
import Proof from "@/components/lab/proof/B";
import Penn from "@/components/lab/penn/B";
import Why from "@/components/lab/why/A";
import How from "@/components/lab/how/A";
import Founder from "@/components/lab/missing/C";
import Faq from "@/components/lab/faq/A";
import Ending from "@/components/lab/ending/A";
import PennLive from "@/components/lab/penn/PennLive";
import "@/app/home-light.css";
import "@/app/paper.css";
import "@/components/lab/look/look.css";

// The homepage before the rebuild of 2 January 2027, kept at /before/home/ (the new one: components/rb/home/).
// The PROPOSED homepage, 30 December 2026 evening (campaign-master sprint-2027-01 DECISIONS S27 to S36): Claude's pick for every section.
// 1 January 2027: first screen N instead of the shelf (Taha), so why/A instead of why/C, which makes the same point as N.
// All other versions, Sophiya's own first, stand on /lab/home/. Sophiya decides; when she has chosen, change the imports here and leave
// /lab/ out of the build. The earlier homepages: branch sprint-home-2026-12-30 (morning), origin/paper-preview (Sophiya's).
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["400", "500", "600", "700"] });
// The headline letter of look 2 (components/lab/look/); /?look=1 shows today's letter and logo.
const look = Special_Gothic_Condensed_One({ subsets: ["latin"], variable: "--font-look", display: "swap", weight: "400", preload: false });
const PAGE = [["hero", Hero], ["ways", Ways], ["proof", Proof], ["penn", Penn], ["why", Why], ["how", How], ["founder", Founder], ["faq", Faq], ["ending", Ending]] as const;

export const metadata: Metadata = buildMeta({ title: "The homepage before 2 January 2027", description: "Kept for comparison.", path: "/before/home", noindex: true });

export default function Home() {
  return (
    <div className={`${jakarta.variable} ${look.variable} bai-jakarta`}>
      <script dangerouslySetInnerHTML={{ __html: LOOK }} />
      <main className="bai bai-light relative overflow-x-clip">
        <Navigation light />
        {PAGE.map(([id, Part]) => <div key={id} data-penn={id}><Part /></div>)}
        <HomeMotion />
      </main>
      <div className="bai"><SiteFooter plain /></div>
      <PennLive />
    </div>
  );
}
