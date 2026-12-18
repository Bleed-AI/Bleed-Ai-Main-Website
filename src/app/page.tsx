import Navigation from "@/components/Navigation";
import HomeHero from "@/components/home/HomeHero";
import StatsStrip from "@/components/StatsStrip";
import Outcomes from "@/components/home/Outcomes";
import HowItWorks from "@/components/home/HowItWorks";
import Demos from "@/components/home/Demos";
import HybridPackage from "@/components/home/HybridPackage";
import RepliesMarquee from "@/components/RepliesMarquee";
import Testimonials from "@/components/Testimonials";
import ResultsMarqueeTest from "@/components/ResultsMarqueeTest";
import HomeFounder from "@/components/home/HomeFounder";
import HomeFaq from "@/components/home/HomeFaq";
import HomeFinalCta from "@/components/home/HomeFinalCta";
import PennGuide from "@/components/home/PennGuide";
import Footer from "@/components/Footer";

// Revised in place 2026-12-17 (campaign-master direction-2026-12 DECISIONS #75 #76): every proof section kept; tighter hero line,
// services as problems solved, the free first build as the door, minimum 4 services, and Penn walking the page.
// The 16 Dec redo (branch site-service-2026-12-16) was rejected and is parked, not merged.
// Homepage, slot model (2026-10-30). Inherits indexed SEO metadata from app/layout.tsx; do not add noindex here.
// The old outbound sections (NotATool, SignalSheet, PassSystem, EveryDoor, InfraLine, AiFollowUp, TrialFlow,
// Pricing, WhoIsThisFor) moved off the homepage; their files are kept for the Outbound page and older routes.
// Proof components (RepliesMarquee, Testimonials, ResultsMarqueeTest with id="results-section") stay unchanged (D12 veto).
// Round 2 (2026-10-30): visitor word is "service" (code keeps "slot"). The strategy-call popups (ExitPopup,
// SidePopup, BookWidget) and the ROI band left the homepage; the ROI calculator lives on /outbound.
// Outcome cards are text only; Demos holds the four realistic examples.
// Previous homepage: branch pre-home-v2-swap-backup (the /home-v2 and /home-test copies were removed 2026-12-09: they sold the retired Sprint).
export default function Home() {
  return (
    <main className="bai relative overflow-x-clip">
      <Navigation />
      <div aria-hidden="true" className="read-progress" />
      {/* data-penn: which line Penn shows while that section is mid-screen (PennGuide, 2026-12-17). */}
      <div data-penn="hero">
        <HomeHero />
        <StatsStrip />
      </div>
      <div data-penn="outcomes"><Outcomes /></div>
      <div data-penn="demos"><Demos /></div>
      <div data-penn="how"><HowItWorks /></div>
      <div data-penn="plan"><HybridPackage /></div>
      <div data-penn="replies"><RepliesMarquee /></div>
      <div data-penn="testimonials"><Testimonials /></div>
      <div data-penn="results"><ResultsMarqueeTest /></div>
      <div data-penn="founder"><HomeFounder /></div>
      <div data-penn="faq"><HomeFaq /></div>
      <div data-penn="close"><HomeFinalCta /></div>
      <Footer />
      <PennGuide />
    </main>
  );
}
