"use client";
import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import HomeMotion from "@/components/home/HomeMotion";
import { MAP } from "./map";
import { SECTIONS } from "./registry";
import { usePicks } from "./picks";

/** One version of one section at full size, with a bar to move between versions. ?bare=1 hides the bar (pictures, the phone frame). */
export default function Stage({ section, version }: { section: string; version: string }) {
  const i = SECTIONS.findIndex((s) => s.id === section), s = SECTIONS[i], v = s.versions.find((x) => x.id === version)!;
  const View = MAP[`${section}/${version}`], { picks, choose, ready } = usePicks();
  const [bare, setBare] = useState(false), [phone, setPhone] = useState(false), [run, setRun] = useState(0);
  useEffect(() => { const q = new URLSearchParams(location.search); setBare(q.has("bare")); }, []);
  // her version is shown as it is today: today's logo and letter
  useEffect(() => { if (version === "hers") document.documentElement.removeAttribute("data-look"); }, [version]);
  const to = (sec: number, ver?: string) => { const x = SECTIONS[(sec + SECTIONS.length) % SECTIONS.length]; return `/lab/home/${x.id}/${ver ?? (picks[x.id] || x.versions[0].id)}/`; };
  const chosen = ready && picks[section] === version;
  return (
    <>
      {!bare && (
        <header className="lb">
          <div className="lb-row">
            <a className="lb-all" href="/lab/home/">All sections</a>
            <p className="lb-name"><b>{s.name}</b><span>{i + 1} of {SECTIONS.length}</span></p>
            <nav className="lb-tabs" aria-label="Versions">{s.versions.map((x) => <a key={x.id} href={to(i, x.id)} aria-current={x.id === version ? "page" : undefined}>{x.hers ? x.name : x.id}{x.pick && <i>Claude&apos;s pick</i>}</a>)}</nav>
            <div className="lb-do">
              <button type="button" onClick={() => setRun((n) => n + 1)}>Play again</button>
              <button type="button" aria-pressed={phone} onClick={() => setPhone(!phone)}>Phone</button>
              <button type="button" className="is-main" aria-pressed={chosen} onClick={() => choose(section, version)}>{chosen ? "Chosen" : "Choose this"}</button>
            </div>
          </div>
          <p className="lb-idea"><b>{v.name}.</b> {v.idea}</p>
        </header>
      )}
      {phone && !bare ? (
        <div className="lb-phone"><iframe key={run} title={`${v.name} on a phone`} src={`/lab/home/${section}/${version}/?bare=1`} width={390} height={844} /></div>
      ) : (
        <main key={run} className="bai bai-light relative overflow-x-clip lb-main">
          {section === "hero" && <Navigation light />}
          <View />
          <HomeMotion />
        </main>
      )}
      {!bare && <footer className="lb-foot"><a href={to(i - 1)}>Previous: {SECTIONS[(i - 1 + SECTIONS.length) % SECTIONS.length].name}</a><a href={to(i + 1)}>Next: {SECTIONS[(i + 1) % SECTIONS.length].name}</a></footer>}
    </>
  );
}
