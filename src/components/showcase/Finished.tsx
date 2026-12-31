"use client";
/** One real finished piece of each kind, for the shelf and beside the choice. The outbound one is made up and says so. */
import { ArticlePage, LinkedInPost } from "@/components/lab/exhibits";
import { ARTICLE, BOARD, BUYERS, EMAILS, PAGE, POST, TOOL } from "@/components/free-build/examples.data";
import type { Kind } from "./types";

export const TAG: Record<Kind | "page", { real: boolean; says: string; href?: string; open?: string }> = {
  article: { real: true, says: "Ours, live on this site.", href: ARTICLE.href, open: "Read it" },
  ai: { real: true, says: "Ours, from a count of 100 ChatGPT answers, live on this site.", href: BOARD.article.href, open: "Read it" },
  outbound: { real: false, says: "Made up for show, for a seller of shift planning software. Yours has names, people and addresses." },
  inbound: { real: true, says: "Ours, live on this site.", href: TOOL.href, open: "Try it" },
  page: { real: true, says: "Ours, live on this site.", href: PAGE.href, open: "Open it" },
  linkedin: { real: true, says: "Taha's post of 23 December 2026.", href: POST.href, open: "See it on LinkedIn" },
};
function Shot({ p }: { p: typeof TOOL }) {
  return (
    <div className="k-win sc-shot">
      <div className="sc-bar" aria-hidden="true"><i /><i /><i /><span>{p.bar}</span></div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.img} alt={p.alt} width={p.w} height={p.h} loading="lazy" />
    </div>
  );
}
export default function Finished({ kind }: { kind: Kind | "page" }) {
  if (kind === "article") return <ArticlePage />;
  if (kind === "ai") return (
    <ArticlePage url={`bleedai.com${BOARD.article.href.replace(/\/$/, "")}`} title={BOARD.article.title} date="23 December 2026" lead="Unless you move freight, you've never heard of Salesdash. It's a CRM for freight people and for nobody else."
      figure={/* eslint-disable-next-line @next/next/no-img-element */<img src={BOARD.article.img} alt="" width={1200} height={675} loading="lazy" style={{ width: "100%", height: "auto" }} />} body={<p>On 23 December 2026 we asked ChatGPT for a CRM, with web search on, 20 times, as a freight brokerage. It put Salesdash first in all 20 answers.</p>} />
  );
  if (kind === "linkedin") return <div className="sc-post"><LinkedInPost text={POST.lines} /></div>;
  if (kind === "inbound") return <Shot p={TOOL} />;
  if (kind === "page") return <Shot p={PAGE} />;
  return (
    <div className="k-sheet sc-list">
      <h3>25 companies, and why now</h3>
      <ol>{BUYERS.slice(0, 8).map(([co, why, who], i) => <li key={co}><b>{i + 1}</b><span>{co}<small>{who}</small></span><em>{why}</em></li>)}</ol>
      <p className="k-cap">Eight of the 25. Then the emails, this one goes to number 1:</p>
      <div className="sc-list-mail"><b>{EMAILS[0].subject}</b>{EMAILS[0].body.split("\n\n").map((p) => <p key={p}>{p}</p>)}</div>
    </div>
  );
}
