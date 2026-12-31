"use client";
/** "See one first": the six kinds of build, finished, opened in place. */
import { useState } from "react";
import Finished, { TAG } from "./Finished";
import { KIND } from "./words";
import type { Kind } from "./types";

const TABS: { id: Kind | "page"; name: string }[] = [
  { id: "article", name: KIND.article.name }, { id: "ai", name: KIND.ai.name }, { id: "outbound", name: KIND.outbound.name },
  { id: "inbound", name: "A calculator" }, { id: "page", name: "A landing page" }, { id: "linkedin", name: KIND.linkedin.name },
];
export default function Shelf() {
  const [at, setAt] = useState<Kind | "page">("article"), t = TAG[at];
  return (
    <section className="sc-shelf" aria-labelledby="sc-shelf-h">
      <div className="sc-wrap">
        <h2 id="sc-shelf-h" className="k-h2">See one first.</h2>
        <div className="sc-shelf-in">
          <div className="sc-tabs" role="group" aria-label="Finished builds">
            {TABS.map((x) => <button key={x.id} type="button" aria-pressed={at === x.id} onClick={() => setAt(x.id)}>{x.name}</button>)}
          </div>
          <figure>
            <figcaption>{t.says} {t.href && <a className="k-link" href={t.href} target="_blank" rel="noopener">{t.open}</a>}</figcaption>
            <div className={`k-swap sc-on-shelf is-${at}`} key={at}><Finished kind={at} /></div>
          </figure>
        </div>
      </div>
    </section>
  );
}
