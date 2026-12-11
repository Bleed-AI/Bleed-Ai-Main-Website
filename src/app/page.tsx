import Navigation from "@/components/Navigation";
import HeroV3 from "@/components/home-v3/HeroV3";
import WorkTabs from "@/components/home-v3/WorkTabs";
import StepsV3 from "@/components/home-v3/StepsV3";
import HybridPackage from "@/components/home/HybridPackage";
import RepliesMarquee from "@/components/RepliesMarquee";
import Testimonials from "@/components/Testimonials";
import ResultsMarqueeTest from "@/components/ResultsMarqueeTest";
import HomeFounder from "@/components/home/HomeFounder";
import HomeFaq from "@/components/home/HomeFaq";
import HomeFinalCta from "@/components/home/HomeFinalCta";
import Footer from "@/components/Footer";

// Homepage, slot model (2026-10-30). Inherits indexed SEO metadata from app/layout.tsx; do not add noindex here.
// REDESIGN BRANCH redesign-hero-2026-12 (2026-12-11): the hero and the first sections are rebuilt with far less text
// (design/redesign-hero-2026-12/DESIGN-PLAN.md). Hero words: lib/hero-copy.ts (ACTIVE_HERO is the one-line switch).
// Replaced on this branch: HomeHero, StatsStrip, Outcomes, Demos, HowItWorks (files kept, only unhooked here).
// ProofStrip (home-v3) is built but off the page: judge round 2 found it repeated the hero rating line.
// Proof components (RepliesMarquee, Testimonials, ResultsMarqueeTest with id="results-section") stay unchanged (D12 veto).
// Previous homepage: branch pre-home-v2-swap-backup (the /home-v2 and /home-test copies were removed 2026-12-09: they sold the retired Sprint).
export default function Home() {
  return (
    <main className="bai relative overflow-x-clip">
      <Navigation />
      <HeroV3 />
      <WorkTabs />
      <StepsV3 />
      <HybridPackage />
      <RepliesMarquee />
      <Testimonials />
      <ResultsMarqueeTest />
      <HomeFounder />
      <HomeFaq />
      <HomeFinalCta />
      <Footer />
    </main>
  );
}
