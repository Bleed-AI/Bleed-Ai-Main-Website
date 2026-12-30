import { PaperShell } from "@/components/paper";
import FinalAsk from "@/components/home/FinalAsk";
import { ARTICLE, openArticle } from "./article";
import { LeadProvider } from "./lead";
import Hero from "./Hero";
import TryIt from "./TryIt";
import PageEdits from "./PageEdits";
import OpenArticle from "./OpenArticle";
import Giveaway from "./Giveaway";
import Routes from "./Routes";
import Plan from "./Plan";
import Ask from "./Ask";
import Questions from "./Questions";
import "./inbound.css";

/** /inbound-engine/. The page is the demonstration: the reader is the visitor, and their own numbers land in the inbox. */
export default async function InboundPage() {
  const a = await openArticle();
  const day = new Date(a.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  return (
    <PaperShell className="ib">
      <LeadProvider>
        <Hero />
        <TryIt />
        <PageEdits />
        <OpenArticle href={ARTICLE.href} meta={<div className="ib-paper-h"><p>{day}, by {a.author}</p><h3>{a.title}</h3><p className="is-l">{a.excerpt}</p></div>}>
          <div className="ib-prose" dangerouslySetInnerHTML={{ __html: a.html }} />
        </OpenArticle>
        <Giveaway />
        <Routes />
        <Plan />
        <Ask />
        <Questions />
      </LeadProvider>
      <FinalAsk />
    </PaperShell>
  );
}
