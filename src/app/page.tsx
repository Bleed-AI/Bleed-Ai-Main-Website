import { Plus_Jakarta_Sans } from "next/font/google";
import Navigation from "@/components/Navigation";
import TahaFounder from "@/components/home/TahaFounder";
import HomeMotion from "@/components/home/HomeMotion";
import FooterCompact from "@/components/FooterCompact";
import { NameProvider } from "@/components/sprint/home/kit";
import Tops from "@/components/sprint/home/Tops";
import Trust from "@/components/sprint/home/Trust";
import Building from "@/components/sprint/home/Building";
import Day from "@/components/sprint/home/Day";
import PennReplies from "@/components/sprint/home/Penn";
import Films from "@/components/sprint/home/Films";
import Proof from "@/components/sprint/home/Proof";
import Price from "@/components/sprint/home/Price";
import Deal from "@/components/sprint/home/Deal";
import Questions from "@/components/sprint/home/Questions";
import End from "@/components/sprint/home/End";
import "./home-light.css";
import "./paper.css";
import "@/components/home/home-taha.css";
import "@/components/sprint/home/home.css";

// Homepage, sprint of January 2027, round 2 (branch sprint-home-2026-12-30). On Sophiya's paper kit. The top has three versions to choose
// from (?top=1, 2, 3 on previews only). Section table, sources and rules: campaign-master
// clients/bleedai/strategy/sprint-2027-01/pages/home.md and ROUND-2.md. A phone may be at most 12 screens long.
// The earlier sections (tiles, marquees, how it works, gift band) are still in src/components/home/.
// Inherits indexed SEO metadata from app/layout.tsx; do not add noindex here.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["400", "500", "600", "700"] });

export default function Home() {
  return (
    <div className={`${jakarta.variable} bai-jakarta`}>
      <main className="bai bai-light sh relative overflow-x-clip">
        <Navigation light />
        <NameProvider>
          <Tops />
          <Trust />
          <Building />
          <Proof />
          <Day />
          <PennReplies />
          <Films />
          <Price />
          <Deal />
          <TahaFounder />
          <Questions />
          <End />
        </NameProvider>
        <HomeMotion />
      </main>
      <div className="bai">
        <FooterCompact />
      </div>
    </div>
  );
}
