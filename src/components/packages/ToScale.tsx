import t from "./ToScale.module.css";

/** One campaign as three papers cut to scale: 11,436 people written to, 952 wrote back (8.32%), 529 of those were interested (4.63%). */
export default function ToScale() {
  return (
    <figure className={`${t.fig} rv`}>
      <div className={t.sheet}>
        <p className={t.all}><b>11,436</b>people written to</p>
        <ul className={t.key}><li><i className={t.ink} aria-hidden="true" /><b>952</b> wrote back</li><li><i className={t.redKey} aria-hidden="true" /><b>529</b> wanted the next step</li></ul>
        <span className={t.back} aria-hidden="true"><span className={t.yes}>529</span></span>
      </div>
      <figcaption className="sv-src">One campaign of ours for a software company&apos;s sign-ups. The three papers are cut to scale.</figcaption>
    </figure>
  );
}
