"use client";
import { useState } from "react";
import { css, Scene } from "../kit/kit";
import { ENDING, FREE_BUILD } from "@/lib/offer";
import { BUILDS, freeBuildHref, type BuildId } from "@/lib/free-build";
import "./A.css";

/** THE EMPTY SHEET. The only full red room; one blank sheet. What they type becomes its heading.
 *  The site is kept in sessionStorage "fb-site" for the free build form (the form has to read it: one line, named in the builder's report). It never goes into the address. */
export default function EndingA() {
  const [site, setSite] = useState(""), [what, setWhat] = useState<BuildId>("article");
  const clean = site.trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/\/.*$/, "");
  const pick = BUILDS.filter((b) => b.id !== "any");
  const go = (e: React.FormEvent) => { e.preventDefault(); try { if (clean) sessionStorage.setItem("fb-site", clean); } catch {} location.href = freeBuildHref(what); };
  return (
    <Scene room="redroom" className="endA" label="Get your first build free">
      <div className="k-in">
        <h2 className="k-h1">{ENDING.title}</h2>
        <p className="endA-sub">{ENDING.sub}</p>
        <form className="k-sheet endA-sheet k-lay" style={css({ "--i": 1 })} onSubmit={go}>
          <label htmlFor="endA-site">Your website</label>
          <input id="endA-site" value={site} onChange={(e) => setSite(e.target.value)} placeholder="yourcompany.com" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} maxLength={200} />
          <fieldset><legend>What should we make first?</legend>{pick.map((b) => <label key={b.id}><input type="radio" name="endA-what" checked={what === b.id} onChange={() => setWhat(b.id)} /><span>{b.name}</span></label>)}</fieldset>
          <div className="endA-foot"><button type="submit" className="k-btn">Build my first one free</button><p className="k-cap">{FREE_BUILD.sub.replace("One finished piece of work made for your company. ", "")}</p></div>
        </form>
        <p className="endA-or">Rather talk? <a className="k-link" href="/book-call/">Book 15 minutes with Taha</a></p>
      </div>
    </Scene>
  );
}
