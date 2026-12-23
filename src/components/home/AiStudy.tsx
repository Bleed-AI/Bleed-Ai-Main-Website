import { TextLink } from "@/components/paper/Pieces";
import names from "./names.json";

/** Our own measurement of AI answers, drawn: one square per provider the assistants named, red when the name came back eight days later. */
export default function AiStudy() {
  return (
    <section id="ai-study" className="pp-sec">
      <div className="pp-in hm-study">
        <div className="rv">
          <h2 className="pp-h2">Nobody owns the answer yet.</h2>
          <p className="pp-sub mt-4">On 3 November 2026 we asked ChatGPT, Claude, Perplexity and Google&apos;s AI the 20 questions small B2B buyers ask when they look for help. They recommended 341 different providers. Eight days later we asked again.</p>
          <p className="pp-sub mt-3">Only 146 of those names came back. The four that stood out the first time were still there. We run this same check for you every month, with your buyers&apos; questions.</p>
          <p className="mt-6 text-[16px]"><TextLink href="/blog/ai-search-citation-study-2026/">Read the study and every question</TextLink></p>
        </div>
        <figure className="pp-sheet hm-names rv" style={{ "--rot": "0.5deg", "--d": "90ms" } as React.CSSProperties}>
          <svg viewBox="0 0 620 220" role="img" aria-label="341 squares, one for each provider named on 3 November. 146 of them are red: those were named again on 11 November."><path className="hm-gone" d={names.gone} /><path className="hm-came" d={names.back} /></svg>
          <figcaption><span><i /><b>146</b> named again on 11 November</span><span><i className="is-gone" /><b>195</b> gone after eight days</span></figcaption>
        </figure>
      </div>
    </section>
  );
}
