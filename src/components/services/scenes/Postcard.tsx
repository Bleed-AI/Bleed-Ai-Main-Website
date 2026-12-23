"use client";

import { useState } from "react";
import c from "./Postcard.module.css";

/**
 * A 6 by 9 inch postcard that turns over. Front: a laptop with the reader's own website on it (type one and it appears on the
 * screen; it stays in this browser). Back: the machine pen text, a stamp, a postmark and a sketched code that cannot be scanned.
 * Without scripts both sides lie under each other.
 */
const PLACE = "[your website]";
const clean = (v: string) => v.trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/\/.*$/, "").slice(0, 32);

function Laptop({ site }: { site: string }) {
  const size = Math.min(46, Math.floor(640 / Math.max(site.length, 8)));
  return (
    <svg className={c.laptop} viewBox="0 0 640 420" role="img" aria-label={`A laptop on a desk with the homepage of ${site === PLACE ? "the person who gets the card" : site} on its screen`}>
      <path d="M78 16Q78 6 89 6L553 9Q563 9 562 20L560 344L80 341Z" fill="#17171A" />
      <path d="M96 25L545 27 543 326 97 324Z" fill="#fff" />
      <path d="M96 25L545 27 545 57 96 55Z" fill="#EAE5DA" />
      <circle cx="113" cy="41" r="4.5" fill="#BFB6A2" /><circle cx="128" cy="41" r="4.5" fill="#BFB6A2" /><circle cx="143" cy="41" r="4.5" fill="#BFB6A2" />
      <path d="M166 33L470 34 470 49 166 48Z" fill="#fff" />
      <path d="M118 72l26 1v17l-26-1zM398 77l30 0v7h-30zM440 77l30 0v7h-30zM482 72l42 1v16l-42-1z" fill="#0E0E10" />
      <text x="320" y={182 + size * 0.2} textAnchor="middle" fontSize={size} fontWeight="650" letterSpacing="-1.2" fill="#0E0E10">{site}</text>
      <path d="M190 216l262 1v8l-262-1zM224 236l192 1v8l-192-1z" fill="#CFC8B8" />
      <path d="M262 266l116 1 1 30-118-1z" fill="#0E0E10" />
      <path d="M18 352Q14 342 28 342L612 344Q626 344 622 355L606 384Q602 392 590 392L48 390Q38 390 33 381Z" fill="#D9D1BF" />
      <path d="M262 343L380 344 374 357 268 356Z" fill="#B9AF99" />
      <path d="M33 381Q38 390 48 390L590 392Q602 392 606 384L603 390Q598 399 588 399L50 397Q38 397 33 381Z" fill="#A79E8A" />
    </svg>
  );
}

export default function Postcard() {
  const [back, setBack] = useState(false);
  const [site, setSite] = useState("");
  const turn = () => setBack((b) => !b);
  return (
    <figure className={c.fig}>
      <div className={`${c.stage} rv`} onClick={turn}>
        <span className={c.behind} aria-hidden="true"><svg viewBox="0 0 90 90"><rect x="8" y="8" width="74" height="74" rx="3" fill="#C4161C" /><path d="M45 24c10 13 17 21 17 30a17 17 0 0 1-34 0c0-9 7-17 17-30z" fill="#fff" /></svg></span>
        <div className={c.card} data-back={back}>
          <div className={`${c.face} ${c.front}`}>
            <span className={c.sheet} aria-hidden="true" />
            <svg className={c.pencil} viewBox="0 0 220 34" aria-hidden="true"><path d="M2 17L34 5 34 28Z" fill="#EAD9BC" /><path d="M2 17L13 13 13 21Z" fill="#17171A" /><path d="M34 5L186 3 187 29 34 28Z" fill="#C4161C" /><path d="M34 12.5L186 11 186 20 34 20.5Z" fill="#a31217" /><path d="M186 3L202 3 203 29 187 29Z" fill="#CFC8B8" /><path d="M202 4Q217 5 217 16 217 28 203 28Z" fill="#E7B9B2" /></svg>
            <Laptop site={clean(site) || PLACE} />
            <svg className={c.cup} viewBox="0 0 170 170" aria-hidden="true"><circle cx="76" cy="88" r="70" fill="#fff" /><circle cx="76" cy="88" r="70" fill="none" stroke="#DED6C6" strokeWidth="2" /><path d="M118 62Q150 34 164 46 172 56 134 84Z" fill="#17171A" /><circle cx="76" cy="88" r="48" fill="#17171A" /><path d="M76 48C100 46 117 66 115 90 114 114 96 128 74 127 52 127 36 110 37 87 38 65 54 49 76 48Z" fill="#5A3B25" /><path d="M50 78C56 62 72 56 88 60" fill="none" stroke="#8A6242" strokeWidth="4" strokeLinecap="round" /></svg>
          </div>
          <div className={`${c.face} ${c.backside}`}>
            <div className={c.msg}>
              <span className={c.bar} aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/services/direct-mail/message.svg" width={253} height={272} alt="Hi [first name], it's Taha from BleedAI. You asked for the [product] strategy doc, I sent it, and then it went quiet. We do done-for-you outbound, cold email and LinkedIn, to book qualified calls. Happy to pick it back up. Taha" />
              <div className={c.scan}>
                <svg viewBox="0 0 90 90" aria-hidden="true"><path d="M9 10L31 8 33 30 10 32ZM15 15L26 14 27 25 16 26ZM60 8L82 10 80 32 58 30ZM65 14L76 15 75 26 64 25ZM8 58L31 60 30 82 9 80ZM14 64L25 65 24 76 14 75ZM42 10C46 16 40 22 47 30M10 42C18 46 24 40 34 46 42 50 50 42 60 47 68 50 74 42 82 46M42 38L50 36M44 58C52 54 50 66 58 62 66 58 64 70 74 66M45 72C52 78 58 70 64 78 70 82 76 74 82 80M72 54L82 56" /></svg>
                <p><b>LET&apos;S CATCH UP</b>scan to grab a time</p>
              </div>
            </div>
            <div className={c.addr}>
              <p className={c.from}>www.bleedai.com<br />LinkedIn</p>
              <svg className={c.post} viewBox="0 0 250 120" aria-hidden="true">
                <g transform="rotate(2.5 200 56)"><path d="M158 6h76v98h-76z" fill="#FBF8F1" stroke="#D9D1BF" strokeWidth="6" strokeDasharray="0 9" strokeLinecap="round" /><path d="M166 14h60v82h-60z" fill="#EAE5DA" /><path d="M196 24C202 40 217 52 215 68 213 82 205 88 196 88 186 88 178 81 178 68 178 52 191 40 196 24Z" fill="#C4161C" /></g>
                <g fill="none" stroke="#33333A" strokeWidth="2.4" strokeLinecap="round" opacity=".72"><path d="M118 20C146 17 165 34 165 58 165 82 146 97 121 96 96 95 79 78 80 56 81 35 96 21 118 20Z" /><path d="M120 31C139 30 154 42 154 59 154 76 139 86 121 85 103 84 91 73 91 57 91 42 103 32 120 31Z" /><path d="M4 36C18 28 32 44 46 36 58 30 68 38 78 36M2 52C16 44 30 60 44 52 56 46 66 54 76 52M4 68C18 60 32 76 46 68 58 62 68 70 78 68M160 40C176 33 190 48 206 40 220 34 232 44 246 38M164 58C180 51 194 66 210 58 224 52 234 62 247 56M160 76C176 69 190 84 206 76 220 70 232 80 246 74" /></g>
              </svg>
              <ul><li>[first name]</li><li>[their company]</li><li>[their street]</li></ul>
            </div>
          </div>
        </div>
      </div>
      <div className={c.under}>
        <button type="button" className={`pp-btn is-plain ${c.turn}`} onClick={turn}>{back ? "See the front" : "Turn it over"}</button>
        <span role="status" className="sr-only">{back ? "The back of the card is up." : ""}</span>
        <label className={c.site}><span>Put your website on it</span><input className="pp-input" type="text" inputMode="url" autoComplete="off" spellCheck={false} maxLength={60} placeholder="yourcompany.com" value={site} onChange={(e) => { setSite(e.target.value); setBack(false); }} /></label>
      </div>
      <figcaption className="sv-src">One of 22 cards we mailed on 3 October 2026, 6 by 9 inches. The front showed that company&apos;s own homepage, so here it is drawn. The back was written by a machine that holds a pen. Names are out, and the code is a sketch.</figcaption>
    </figure>
  );
}
