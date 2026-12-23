import type { CSSProperties } from "react";
import c from "./PagePile.module.css";

/** 36 pages pulled up, 3 shown: the average of 180 ChatGPT answers. Data: /blog/what-sources-does-chatgpt-use/. */
const SHOWN = [10, 15, 29];

export default function PagePile() {
  return (
    <figure className={`${c.fig} rv`}>
      <div className={c.pile} role="img" aria-label="36 sheets of paper. Three of them are lifted out and marked in red.">
        {Array.from({ length: 36 }, (_, i) => {
          const up = SHOWN.includes(i);
          return (
            <span key={i} className={up ? c.up : undefined} style={{ "--t": `${((i * 37) % 9) - 4}deg`, "--x": `${((i * 53) % 9) - 4}px`, "--w": `${300 + SHOWN.indexOf(i) * 180}ms` } as CSSProperties}>
              <i style={{ width: `${62 + ((i * 29) % 30)}%` }} /><i style={{ width: `${48 + ((i * 41) % 40)}%` }} /><i style={{ width: `${56 + ((i * 17) % 34)}%` }} />
            </span>
          );
        })}
      </div>
      <figcaption><span><b>36</b> pulled up</span><span><b className={c.red}>3</b> shown to your buyer</span></figcaption>
    </figure>
  );
}
