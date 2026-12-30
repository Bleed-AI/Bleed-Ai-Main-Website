"use client";
import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import FooterCompact from "@/components/FooterCompact";
import HomeMotion from "@/components/home/HomeMotion";
import { MAP } from "./map";
import { SECTIONS } from "./registry";
import { usePicks } from "./picks";

/** The chosen versions as one homepage. ?pick=hero.A_ways.hers opens someone else's set; ?pick=hers is Sophiya's own page. */
export default function Together() {
  const { picks, ready } = usePicks(), [bare, setBare] = useState(true);
  useEffect(() => { setBare(new URLSearchParams(location.search).has("bare")); }, []);
  if (!ready) return <main className="bai bai-light lb-main" />;
  return (
    <>
      <main className="bai bai-light relative overflow-x-clip lb-main">
        <Navigation light />
        {SECTIONS.map((s) => { const V = picks[s.id] && MAP[`${s.id}/${picks[s.id]}`]; return V ? <div key={s.id} id={`s-${s.id}`} data-section={s.id}><V /></div> : null; })}
        <HomeMotion />
      </main>
      <div className="bai"><FooterCompact /></div>
      {!bare && <a className="lb-back" href="/lab/home/">Back to the options</a>}
    </>
  );
}
