import { PaperShell } from "@/components/paper";
import { LeadProvider } from "./lead";
import Hero from "./Hero";
import TryIt from "./TryIt";
import PageEdits from "./PageEdits";
import Doors from "./Doors";
import Routes from "./Routes";
import Plan from "./Plan";
import Questions from "./Questions";
import End from "./End";
import Tag from "./Tag";
import "@/components/paper/moves.css";
import "./inbound.css";

/**
 * /inbound-engine/. One trick, told all the way down: the reader is the visitor. A card that knows almost nothing about them,
 * a calculator that asks, their numbers in every scene after it, and the same card at the end, filled in or still blank.
 */
export default function InboundPage() {
  return (
    <PaperShell className="ib">
      <LeadProvider>
        <Hero />
        <TryIt />
        <PageEdits />
        <Doors />
        <Routes />
        <Plan />
        <Questions />
        <End />
        <Tag />
      </LeadProvider>
    </PaperShell>
  );
}
