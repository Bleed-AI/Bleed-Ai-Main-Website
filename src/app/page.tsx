import { PaperShell } from "@/components/paper";
import Penn from "@/components/penn/Penn";
import WrittenIn, { HomeEnding } from "@/components/written";
import TrustStrip from "@/components/home/TrustStrip";
import AiStudy from "@/components/home/AiStudy";
import ServiceTiles from "@/components/home/ServiceTiles";
import ProofBlock from "@/components/home/ProofBlock";
import HowPrice from "@/components/home/HowPrice";
import HomeFounder from "@/components/home/HomeFounder";
import FaqLight from "@/components/home/FaqLight";
import "@/components/home/home.css";

// The homepage in the paper style. It opens inside its one story and ends on the same answer.
// Title, description and schema come from app/layout.tsx; do not add noindex here.
// data-penn names the part Penn is standing beside.
export default function Home() {
  return (
    <PaperShell>
      <WrittenIn foot={<TrustStrip />} />
      <div className="hm-trust-below"><TrustStrip /></div>
      <AiStudy />
      <div data-penn="outcomes"><ServiceTiles /></div>
      <ProofBlock part="video" />
      <div data-penn="how"><HowPrice /></div>
      <ProofBlock part="results" />
      <div data-penn="founder"><HomeFounder /></div>
      <div data-penn="faq"><FaqLight /></div>
      <HomeEnding />
      <Penn />
    </PaperShell>
  );
}
