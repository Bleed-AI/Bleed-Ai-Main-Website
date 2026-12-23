import type { CountText } from "./industry";
import Words from "./Words";
import c from "./Register.module.css";

const num = (t: string) => Number(t.replace(/,/g, ""));

/** Two real, checkable numbers. `side` puts them next to the words, `scale` draws the second as its true share of the first, `stack` sets the first across the page, between the heading and the words. */
export default function Register({ r }: { r: CountText }) {
  const [all, part] = r.figures;
  const stack = r.look === "stack";
  const head = <h2 className="pp-h2">{r.title}</h2>;
  const words = <><p className={c.lead}>{r.lead}</p><p className={c.src}>{r.note} <Words parts={[r.link]} /></p></>;
  return (
    <div className={`${c.count} ${c[r.look]} rv`}>
      {stack ? head : <div>{head}{words}</div>}
      <dl className={c.figures}>
        <div className={c.all}><dt>{all.text}</dt><dd>{all.n}</dd></div>
        {r.look === "scale" && <div className={c.bar} aria-hidden="true"><i style={{ width: `${((num(part.n) / num(all.n)) * 100).toFixed(2)}%` }} /></div>}
        <div className={c.part}><dt>{part.text}</dt><dd>{part.n}</dd></div>
      </dl>
      {stack && <div className={c.tail}>{words}</div>}
    </div>
  );
}
