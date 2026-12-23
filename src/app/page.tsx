import { FinalCta, PaperShell } from "@/components/paper";
import Penn from "@/components/penn/Penn";
import "@/components/home/home.css";
import HeroLight from "@/components/home/HeroLight";
import TrustStrip from "@/components/home/TrustStrip";
import WrittenIn from "@/components/written";
import ServiceTiles from "@/components/home/ServiceTiles";
import ProofBlock from "@/components/home/ProofBlock";
import HowPrice from "@/components/home/HowPrice";
import HomeFounder from "@/components/home/HomeFounder";
import FaqLight from "@/components/home/FaqLight";

// The homepage in the paper style: Sophiya's page of 22 Dec 2026 with the story "Written in", Penn, the client names and the
// current offer. Title, description and schema come from app/layout.tsx; do not add noindex here.
// data-penn says which line Penn has while that part is mid screen.
export default function Home() {
  return (
    <PaperShell>
      <div data-penn="hero">
        <HeroLight />
        <TrustStrip />
      </div>
      <WrittenIn />
      <div data-penn="outcomes"><ServiceTiles /></div>
      <ProofBlock part="video" />
      <div data-penn="how"><HowPrice /></div>
      <ProofBlock part="results" />
      <div data-penn="founder"><HomeFounder /></div>
      <div data-penn="faq"><FaqLight /></div>
      <div data-penn="close"><FinalCta /></div>
      <Penn />
    </PaperShell>
  );
}
