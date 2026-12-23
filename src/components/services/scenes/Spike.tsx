import type { CSSProperties } from "react";
import { Example } from "@/components/paper";
import c from "./Spike.module.css";

/** A desk spike with the comments nobody should leave, one on top of the other. All of them are examples. */
const BIN = ["Great post!", "Love this. So true.", "Very insightful, thanks for sharing.", "100% agree. We help companies with exactly this, DM me."];

export default function Spike() {
  return (
    <figure className={`${c.fig} rv`}>
      <span className={c.pin} aria-hidden="true" />
      <ul>
        {BIN.map((t, i) => <li key={t} style={{ "--r": `${[-4, 3, -2.4, 1.6][i]}deg`, "--x": `${[10, -14, 8, -4][i]}px`, "--d": `${(BIN.length - 1 - i) * 170}ms` } as CSSProperties}>{t}</li>)}
      </ul>
      <span className={c.foot} aria-hidden="true" />
      <figcaption><Example>Examples of lazy automatic comments</Example></figcaption>
    </figure>
  );
}
