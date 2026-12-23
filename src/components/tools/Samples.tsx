import type { ReactNode } from "react";
import { Example } from "@/components/paper";
import s from "./Samples.module.css";

/** One small paper example for each tool: what it hands back. Every company and person here is made up. */
const Note = ({ children }: { children: ReactNode }) => <span className={s.note}>{children}</span>;

const mail = (
  <div className={`${s.paper} ${s.mail}`}>
    <p className={s.part}><b>The second depot in Leeds</b><Note>subject</Note></p>
    <p className={s.part}><span>Hi Dana, I saw you opened a second depot in Leeds this month.</span><Note>about them</Note></p>
    <p className={s.part}><span>We write the driver rota for depot teams. Nobody has to do it by hand on a Sunday night.</span><Note>what you sell</Note></p>
    <p className={s.part}><span><span className="pp-mark">Who looks after the rota in Leeds?</span></span><Note>one question</Note></p>
  </div>
);

const card = (
  <div className={`${s.paper} ${s.card}`}>
    <p className={s.name}>Freight forwarders</p>
    <dl>
      <div><dt>Company</dt><dd>20 to 80 people, UK and Ireland</dd></div>
      <div><dt>Software</dt><dd>HubSpot and Xero</dd></div>
      <div><dt>Right now</dt><dd>Hiring a second operations lead</dd></div>
      <div><dt>Who signs</dt><dd>Operations director</dd></div>
    </dl>
  </div>
);

const slip = (
  <div className={`${s.paper} ${s.slip}`}>
    <p className={s.name}>6,000 emails a month</p>
    <ul className={s.domains} aria-hidden="true">
      {[0, 1, 2, 3].map((d) => (
        <li key={d}><svg viewBox="0 0 74 62"><path d="M3 17L37 3L71 17V58L3 59Z" /><path className={s.slots} d="M13 27.500H61M13 38H61M13 48.500H61" /></svg></li>
      ))}
    </ul>
    <dl className={s.sums}>
      <div><dt>domains, bought for this</dt><dd>4</dd></div>
      <div><dt>inboxes, three on each</dt><dd>12</dd></div>
      <div><dt>weeks of warm-up first</dt><dd>2 to 4</dd></div>
    </dl>
  </div>
);

const fix = (
  <div className={`${s.paper} ${s.fix}`}>
    <p className={s.label}>You paste</p>
    <p className={s.bad}><del>Act now</del> for a <del>100% free</del> audit, <del>guaranteed</del> to double your traffic!!!</p>
    <p className={s.label}>You send</p>
    <p className={s.good}>I read your pricing page and wrote down three things I would change. Want the list?</p>
  </div>
);

const SAMPLES: Record<string, ReactNode> = {
  "cold-email-generator": mail,
  "b2b-icp-builder": card,
  "cold-email-domain-calculator": slip,
  "cold-email-spam-checker": fix,
};

export default function Sample({ id }: { id: string }) {
  if (!SAMPLES[id]) return null;
  return <figure className={s.wrap}><figcaption><Example>Example, made up</Example></figcaption>{SAMPLES[id]}</figure>;
}
