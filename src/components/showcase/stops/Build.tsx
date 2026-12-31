"use client";
/** Stop 4. The pick in front with a finished one of that kind; pressing another swaps it. */
import type { Kind } from "../types";
import { KIND, ORDER, PICK } from "../words";
import Finished, { TAG } from "../Finished";

export default function Build({ picked, ours, locked, onPick }: { picked: Kind | null; ours: Kind | null; locked: boolean; onPick: (k: Kind) => void }) {
  const at = picked ?? "article", t = TAG[at], order = ours ? [ours, ...ORDER.filter((k) => k !== ours)] : ORDER;
  return (
    <div className="sc-build">
      <fieldset className="sc-picks" disabled={locked}>
        <legend className="sr-only">What should we make first?</legend>
        {order.map((k) => (
          <label key={k} className={picked === k ? "is-on" : ""}>
            <input type="radio" name="showcase-build" value={k} checked={picked === k} onChange={() => onPick(k)} />
            <b>{PICK[k] ?? KIND[k].name}</b>{(k === at || k === ours) && <span>{k === ours && <em>Our pick. </em>}{k === at && KIND[k].line}</span>}
          </label>
        ))}
      </fieldset>
      <figure className="sc-big-piece">
        <div className="sc-crop k-swap" key={at}><Finished kind={at} /></div>
        <figcaption>{t.real ? "A finished one. " : ""}{t.says} {t.href && <a className="k-link" href={t.href} target="_blank" rel="noopener">{t.open}</a>}</figcaption>
      </figure>
    </div>
  );
}
