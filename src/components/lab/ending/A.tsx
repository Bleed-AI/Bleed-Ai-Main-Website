"use client";
import { useEffect, useRef, useState } from "react";
import { css, Scene } from "../kit/kit";
import { ENDING } from "@/lib/offer";
import { BUILDS, freeBuildHref, type BuildId } from "@/lib/free-build";
import "./A.css";

/** THE EMPTY SHEET. The only full red room; one blank sheet. What they type becomes its heading.
 *  A company name typed in the first screen (sessionStorage "lab-name") already stands on the sheet when they get here.
 *  The website goes to the free build form through sessionStorage "fb-site" (FreeBuildForm reads it once). Neither goes into the address. */
const PLAIN: Partial<Record<BuildId, string>> = { outbound: "25 buyers to write to", ai: "Who ChatGPT recommends" };
const isSite = (s: string) => /^[^\s@]+\.[a-z]{2,}$/i.test(s);
const tidy = (s: string) => s.trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/\/.*$/, "");
export default function EndingA() {
  const [site, setSite] = useState(""), [name, setName] = useState(""), [what, setWhat] = useState<BuildId>("article"), sheet = useRef<HTMLFormElement | null>(null), touched = useRef(false);
  useEffect(() => {
    const read = () => { try {
      const typed = (sessionStorage.getItem("lab-name") || "").replace(/\s+/g, " ").trim().slice(0, 40);
      if (isSite(tidy(typed))) { setName(""); if (!touched.current) setSite(tidy(typed)); } else setName(typed);
    } catch {} };
    read();
    // The first screen is on the same page, so the name is read again each time the sheet comes near the screen.
    const el = sheet.current; if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) read(); }, { rootMargin: "300px 0px" });
    io.observe(el); return () => io.disconnect();
  }, []);
  const go = (e: React.FormEvent) => { e.preventDefault(); const s = tidy(site); try { if (s) sessionStorage.setItem("fb-site", s); } catch {} location.href = freeBuildHref(what); };
  return (
    <Scene room="redroom" className="endA" label="Get your first piece free">
      <div className="k-in">
        <h2 className="k-h1">{ENDING.title}</h2>
        <p className="endA-sub">{ENDING.sub}</p>
        <form ref={sheet} className="k-sheet endA-sheet k-lay" style={css({ "--i": 1 })} onSubmit={go}>
          {name && <p className="endA-name">For <b>{name}</b></p>}
          <label htmlFor="endA-site">Your website</label>
          <input id="endA-site" value={site} onChange={(e) => { touched.current = true; setSite(e.target.value); }} placeholder="yourcompany.com" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} maxLength={200} />
          <fieldset><legend>What should we make first?</legend>{BUILDS.filter((b) => b.id !== "any").map((b) => <label key={b.id}><input type="radio" name="endA-what" checked={what === b.id} onChange={() => setWhat(b.id)} /><span>{PLAIN[b.id] ?? b.name}</span></label>)}</fieldset>
          <div className="endA-foot"><button type="submit" className="k-btn">Make my first one free</button><p>No card, no call needed.</p></div>
        </form>
        <p className="endA-or">Rather talk? <a className="k-link" href="/book-call/">Book 15 minutes with Taha</a></p>
      </div>
    </Scene>
  );
}
