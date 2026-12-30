"use client";
import { useEffect, useRef, useState } from "react";
import { css, Scene } from "../kit/kit";
import { useCompany } from "../kit/company";
import { ENDING } from "@/lib/offer";
import { BUILDS, freeBuildHref, type BuildId } from "@/lib/free-build";
import "./A.css";

/** THE EMPTY SHEET. The only full red room; one blank sheet.
 *  The company typed in the first screen (kit/company.ts) stands in the headline.
 *  The website goes to the free build form through sessionStorage "fb-site" (FreeBuildForm reads it once). Neither goes into the address. */
const PLAIN: Partial<Record<BuildId, string>> = { outbound: "25 buyers to write to", ai: "Who ChatGPT recommends" };
const PIECES = BUILDS.filter((b) => b.id !== "any");
const isSite = (s: string) => /^[^\s@]+\.[a-z]{2,}$/i.test(s);
const tidy = (s: string) => s.trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/\/.*$/, "");
/** "Hollis’ next customer", "Acme’s next customer". */
const whose = (n: string) => `${n}${/s$/i.test(n) ? "’" : "’s"}`;
export default function EndingA() {
  const company = useCompany(), field = useRef<HTMLInputElement | null>(null);
  const [typed, setTyped] = useState<string | null>(null), [what, setWhat] = useState<BuildId | null>(null), [say, setSay] = useState("");
  const site = typed ?? (isSite(tidy(company)) ? tidy(company) : ""); // a website typed in the first screen fills the field until they change it here
  // The piece they looked at last in "See our work" (sessionStorage "lab-piece") is chosen here, until they press one themselves. It is on the
  // same page, so it is read again each time the sheet comes near the screen.
  const sheet = useRef<HTMLFormElement | null>(null), pressed = useRef(false);
  useEffect(() => {
    const el = sheet.current; if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || pressed.current) return;
      try { const id = sessionStorage.getItem("lab-piece"); if (PIECES.some((b) => b.id === id)) setWhat(id as BuildId); } catch {}
    }, { rootMargin: "300px 0px" });
    io.observe(el); return () => io.disconnect();
  }, []);
  const go = (e: React.FormEvent) => {
    e.preventDefault(); const s = tidy(site);
    if (!isSite(s)) { setSay(s ? "Almost. We need the web address, like yourcompany.com." : "Where can we read about you? Type your website and we’ll start there."); field.current?.focus(); return; }
    try { sessionStorage.setItem("fb-site", s); } catch {} location.href = freeBuildHref(what ?? "any");
  };
  return (
    <Scene room="redroom" className="endA" label="Get your first piece free">
      <div className="k-in">
        <h2 className="k-h1" data-long={company.length > 34 ? "very" : company.length > 9 ? "yes" : undefined}>{company ? <>{whose(company)} next customer is already looking.</> : ENDING.title}</h2>
        <p className="endA-sub">{ENDING.sub}</p>
        <form ref={sheet} className="k-sheet endA-sheet k-lay" style={css({ "--i": 1 })} onSubmit={go} noValidate>
          <label htmlFor="endA-site">{company ? `${whose(company)} website` : "Your website"}</label>
          <input id="endA-site" ref={field} value={site} onChange={(e) => { setTyped(e.target.value); setSay(""); }} aria-invalid={!!say} aria-describedby="endA-say" placeholder="yourcompany.com" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} maxLength={200} />
          <p id="endA-say" className="endA-say" role="status">{say}</p>
          <fieldset><legend>What should we make first?</legend>{PIECES.map((b) => <label key={b.id}><input type="radio" name="endA-what" checked={what === b.id} onChange={() => { pressed.current = true; setWhat(b.id); }} /><span>{PLAIN[b.id] ?? b.name}</span></label>)}</fieldset>
          <div className="endA-foot"><button type="submit" className="k-btn">Make my first one free</button><p>No card, no call needed.</p></div>
        </form>
        <p className="endA-or">Rather talk? <a className="k-link" href="/book-call/">Book 15 minutes with Taha</a></p>
      </div>
    </Scene>
  );
}
