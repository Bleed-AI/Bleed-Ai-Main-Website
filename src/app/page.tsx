import { Plus_Jakarta_Sans } from "next/font/google";
import Navigation from "@/components/Navigation";
import HeroLight from "@/components/home/HeroLight";
import TrustStrip from "@/components/home/TrustStrip";
import ServiceTiles from "@/components/home/ServiceTiles";
import ProofBlock from "@/components/home/ProofBlock";
import HowPrice from "@/components/home/HowPrice";
import TahaGift from "@/components/home/TahaGift";
import TahaNotes from "@/components/home/TahaNotes";
import TahaFounder from "@/components/home/TahaFounder";
import FaqLight from "@/components/home/FaqLight";
import FinalAsk from "@/components/home/FinalAsk";
import HomeMotion from "@/components/home/HomeMotion";
import FooterCompact from "@/components/FooterCompact";
import "./home-light.css";
import "./paper.css";
import "@/components/home/home-taha.css";

// Homepage redesign PREVIEW (branch site-redesign-2026-12-22, campaign-master direction-2026-12/website-22dec-slop-audit
// DESIGN-PLAN.md): white page, ink and red pen, 7 sections, one face (Plus Jakarta Sans, self-hosted by next/font so the
// headline font can no longer fail to load). Proof components stay intact inside ProofBlock (D12 veto). The previous dark
// homepage lives on branch site-motion-2026-12-18 and its components are still in src/components/home/.
// Inherits indexed SEO metadata from app/layout.tsx; do not add noindex here.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["400", "500", "600", "700"] });

export default function Home() {
  return (
    <div className={`${jakarta.variable} bai-jakarta`}>
      <main className="bai bai-light relative overflow-x-clip">
        <Navigation light />
        {/* data-penn: which line Penn shows while that section is mid-screen (PennGuide). */}
        <div data-penn="hero" className="snap">
          <HeroLight />
          <TrustStrip />
        </div>
        <div data-penn="outcomes" className="snap"><ServiceTiles /></div>
        <div className="snap"><ProofBlock part="video" /></div>
        <div data-penn="how" className="snap"><HowPrice /><TahaGift /></div>
        <div className="snap"><ProofBlock part="results" /><TahaNotes /></div>
        <div data-penn="founder" className="snap"><TahaFounder /></div>
        <div data-penn="faq" className="snap"><FaqLight /></div>
        <div data-penn="close" className="snap"><FinalAsk /></div>
        <HomeMotion />
        {/* Penn removed for now (Sophiya 2026-12-22); component file and data-penn attributes kept. */}
      </main>
      {/* the one dark band */}
      <div className="bai">
        <FooterCompact />
      </div>
    </div>
  );
}
