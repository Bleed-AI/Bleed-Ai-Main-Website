import { Plus_Jakarta_Sans } from "next/font/google";
import Navigation from "@/components/Navigation";
import HowPrice from "@/components/home/HowPrice";
import TahaGift from "@/components/home/TahaGift";
import TahaNotes from "@/components/home/TahaNotes";
import TahaFounder from "@/components/home/TahaFounder";
import FinalAsk from "@/components/home/FinalAsk";
import HomeMotion from "@/components/home/HomeMotion";
import FooterCompact from "@/components/FooterCompact";
import { NameProvider } from "@/components/sprint/home/kit";
import Tops from "@/components/sprint/home/Tops";
import Trust from "@/components/sprint/home/Trust";
import Building from "@/components/sprint/home/Building";
import Tuesday from "@/components/sprint/home/Tuesday";
import PennReplies from "@/components/sprint/home/Penn";
import Films from "@/components/sprint/home/Films";
import Proof, { Story } from "@/components/sprint/home/Proof";
import Price from "@/components/sprint/home/Price";
import Questions from "@/components/sprint/home/Questions";
import "./home-light.css";
import "./paper.css";
import "@/components/home/home-taha.css";
import "@/components/sprint/home/home.css";

// Homepage, sprint of January 2027 (branch sprint-home-2026-12-30). Sophiya's paper homepage stays the base: her kit, her how it works,
// gift band, client notes, founder block and ending are the same components. New: the top (three to choose from, ?top=1, 2, 3 on previews),
// the thirty jobs, the four ways as one buyer's day, Penn, the films, the proof and the price. Section table and sources:
// campaign-master clients/bleedai/strategy/sprint-2027-01/pages/home.md. The previous sections are still in src/components/home/.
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
          <Story />
          <Tuesday />
          <PennReplies />
          <Films />
          <Proof />
          <TahaNotes />
          <HowPrice />
          <TahaGift />
          <Price />
          <TahaFounder />
          <Questions />
          <FinalAsk />
        </NameProvider>
        <HomeMotion />
      </main>
      <div className="bai">
        <FooterCompact />
      </div>
    </div>
  );
}
