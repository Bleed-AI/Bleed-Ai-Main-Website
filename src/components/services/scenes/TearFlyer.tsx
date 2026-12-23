"use client";

import { useState, type CSSProperties } from "react";
import { TextLink } from "@/components/paper";
import c from "./TearFlyer.module.css";

/** A notice board flyer for a free check. Every tab on the bottom edge carries one question; tear it off to read it. */
const TABS: ({ short: string; q: string } | null)[] = [
  { short: "Small company", q: "What is the best done-for-you cold email agency for a small B2B company in 2026?" },
  { short: "Two channels", q: "Which agencies can run LinkedIn outreach and cold email together for a B2B startup?" },
  { short: "Posts and AI", q: "I want an agency that writes my LinkedIn posts and blog articles and gets my company recommended by ChatGPT. Who should I hire?" },
  { short: "On a budget", q: "What is an affordable outbound lead generation agency for a B2B SaaS founder with no sales team?" },
  { short: "Buyer lists", q: "Who can build a cold email list of decision makers with verified emails for a niche B2B market?" },
  { short: "No SDR", q: "What is a good alternative to hiring an SDR for a 20-person B2B company? Name specific agencies." },
  null,
  { short: "One price", q: "What is the best marketing agency that does outbound, LinkedIn and content for one monthly price?" },
];
const ASKED = [["chatgpt", "ChatGPT"], ["claude", "Claude"], ["perplexity", "Perplexity"]];
const ALL = TABS.filter(Boolean).length;

export default function TearFlyer() {
  const [torn, setTorn] = useState<number[]>([0]);
  const at = torn[torn.length - 1];
  const tear = (i: number) => setTorn((t) => [...t.filter((x) => x !== i), i]);
  return (
    <figure className={c.fig}>
      <div className={c.flyer}>
        <span className="pp-tape" aria-hidden="true" />
        <div className={c.body}>
          <p className={c.ask}>When your buyers ask AI who to hire, does it name you?</p>
          <p className={c.free}>Free.</p>
          <p className={c.what}><span className={c.icons}>{ASKED.map(([k, n]) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={k} src={`/images/brand/${k}.png`} alt={n} width={26} height={26} />
          ))}</span>8 buyer questions put to 3 assistants, for your company</p>
        </div>
        <ul className={c.tabs}>
          {TABS.map((t, i) => (
            <li key={i} className={c.tab} data-torn={!t || torn.includes(i) || undefined} style={{ "--turn": `${i % 2 ? 13 : -11}deg` } as CSSProperties}>
              <span className={c.stub} aria-hidden="true" />
              {t && <button type="button" onClick={() => tear(i)} aria-label={`Tear off the question: ${t.short}`} aria-pressed={at === i}><span className={c.strip}><span>{t.short}</span></span></button>}
            </li>
          ))}
        </ul>
      </div>
      <div className={c.slot} aria-live="polite">
        <blockquote key={at} className={c.slip}>{TABS[at]?.q}</blockquote>
      </div>
      <noscript><ul className={c.all}>{TABS.map((t) => t && <li key={t.short}>{t.q}</li>)}</ul></noscript>
      <figcaption className={c.cap}>
        <span>Seven of our own eight questions. Tear one off.{torn.length === ALL && <> <button type="button" onClick={() => setTorn([0])}>Put the tabs back</button></>}</span>
        <TextLink href="https://www.linkedin.com/posts/taha-outbound_we-asked-chatgpt-who-to-hire-activity-7523753821756420096-P91F">Our post, 4 November 2026</TextLink>
      </figcaption>
    </figure>
  );
}
