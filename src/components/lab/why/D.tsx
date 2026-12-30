import { Scene, css } from "../kit/kit";
import { freeBuildHref } from "@/lib/free-build";
import "./D.css";

/** 35 pages, 3 shown. One real ChatGPT answer of 23 December 2026 (OpenAI's API): every page its search pulled up, and the three it linked.
 *  Raw: authority-2026-12/night-2026-12-23/rooms/02a-articles-new/work/same-question/solar-chatgpt/1/answers.jsonl, line 2.
 *  Average of 180 answers, 36 and 3: /blog/what-sources-does-chatgpt-use/. Kinds below are read from the addresses, repeats kept. */
const SHOWN: [string, string][] = [["opensolar.com", "Project management and CRM"], ["enerflo.com", "Questions and answers"], ["jobnimbus.com", "Solar software"]];
const REST: [string, string][] = [
  ["tolodora.com", "Best CRM software for solar installers"], ["gilzor.com", "Best CRM for solar companies"], ["clearcrm.com", "Best CRM for the solar industry"], ["sunbasedata.com", "Choosing the best solar CRM in 2026"], ["surgepv.com", "Solar sales software guide"], ["reddit.com", "What's the best CRM for solar companies?"], ["reddit.com", "One platform for everything?"], ["reddit.com", "A thread in r/solar"], ["reddit.com", "A thread in r/Solarbusiness"], ["youtube.com", "A video"], ["youtube.com", "Another video"],
  ["aurorasolar.com", "Sales mode"], ["aurorasolar.com", "Sales mode, again"], ["aurorasolar.com", "Big book of solar software"], ["aurorasolar.com", "A return on investment paper"], ["aurorasolar.com", "A customer story"], ["aurorasolar.com", "Another customer story"], ["aurorasolar.com", "A help page"], ["solarplus.co", "Plans and pricing"], ["enerflo.com", "Home page"], ["enerflo.com", "Features"], ["techopspartners.com", "A case study"],
  ["opensolar.com", "Free"], ["opensolar.com", "Leads"], ["opensolar.com", "API"], ["opensolar.com", "Launch news"], ["opensolar.com", "A closer look at 3.0"], ["opensolar.com", "Data export pricing"], ["opensolar.com", "Sales tools news"], ["opensolar.com", "The new era"], ["opensolar.com", "The project lifecycle"], ["opensolar.com", "Switching platforms"],
];
// the three shown ones sit where the eye lands: middle of the table
const ALL = [...REST.slice(0, 9).map((p) => [...p, 0] as const), [...SHOWN[0], 1] as const, ...REST.slice(9, 16).map((p) => [...p, 0] as const), [...SHOWN[1], 1] as const, ...REST.slice(16, 23).map((p) => [...p, 0] as const), [...SHOWN[2], 1] as const, ...REST.slice(23).map((p) => [...p, 0] as const)];

export default function WhyD() {
  return (
    <Scene label="Anyone can write the page now, being picked is the hard part" className="whyD">
      <div className="k-in">
        <div className="whyD-top"><h2 className="k-h2">Anyone can write the page now. <span className="k-soft">Getting it picked is the job.</span></h2>
          <p className="k-p">A solar company asked ChatGPT which CRM to buy. It pulled up these 35 pages and showed the buyer 3. Four of the others are called &ldquo;best solar CRM&rdquo;.</p></div>
        <ul className="whyD-grid" aria-label="35 pages ChatGPT pulled up for one question, three of them shown to the buyer">
          {ALL.map(([site, what, on], i) => <li key={i} className={on ? "is-on" : ""} style={css({ "--n": i })}><b>{site}</b><span>{what}</span>{on ? <em>Shown</em> : <><i /><i /><i /></>}</li>)}
        </ul>
        <div className="whyD-foot"><p className="k-h3">So we don&apos;t stop when it&apos;s written. <span className="k-soft">We ask the assistants again every month, and work on the pages they open.</span></p><a className="k-btn" href={freeBuildHref("ai")} data-penn-cta="">See who AI names in your market, free</a></div>
        <p className="k-cap whyD-src">One of our test questions, 23 December 2026, through OpenAI&apos;s API. Over 180 answers it was 36 pages pulled up and 3 shown. <a className="k-link" href="/blog/what-sources-does-chatgpt-use/">The whole count</a></p>
      </div>
    </Scene>
  );
}
