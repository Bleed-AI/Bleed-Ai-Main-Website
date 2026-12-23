import { Example } from "@/components/paper";
import Spike from "./Spike";
import c from "./SpikeBeside.module.css";

/** The opening of the comment page: the ones nobody should leave on a desk spike, and one real comment of ours held beside it. */
export default function SpikeBeside() {
  return (
    <div className={c.desk}>
      <div className={c.left}><Spike /></div>
      <figure className={`${c.note} rv`}>
        <svg className={c.clip} viewBox="0 0 34 84" aria-hidden="true"><path d="M9 26V63c0 11 16 11 16 0V17C25 4 4.500 4 4.500 17v48c0 18 25 18 25 0V24" /></svg>
        <p className={c.under}>Under a post where a database company lists what is in its new release</p>
        <blockquote>Of the [release] list, I&apos;d pick multi-AZ by default. Dashboards tell you something is going wrong, but spreading the nodes is the job everyone means to do and keeps putting off. Making it the default takes that decision away.</blockquote>
        <figcaption>One of ours, 22 December 2026</figcaption>
      </figure>
      <span className="sr-only"><Example>The comments on the spike are examples</Example></span>
    </div>
  );
}
