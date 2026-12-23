import t from "./ToScale.module.css";

/** One campaign as three papers cut to scale: 11,436 people written to, 952 wrote back (8.32%), 529 of those were interested (4.63%). */
export default function ToScale() {
  return (
    <figure className={`${t.fig} rv`}>
      <div className={t.sheet}>
        <p className={t.all}><b>11,436</b>people written to</p>
        <ul className={t.key}><li><i className={t.ink} aria-hidden="true" /><b>952</b> wrote back</li><li><i className={t.redKey} aria-hidden="true" /><b>529</b> wanted the next step</li></ul>
        <span className={t.back} aria-hidden="true">952</span><span className={t.yes} aria-hidden="true">529</span>
      </div>
      <figcaption className={t.cap}>One campaign of ours. The offer was a free trial of a software product, and 529 people answered that they wanted it. The papers are cut to scale.</figcaption>
    </figure>
  );
}
