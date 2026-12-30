"use client";
import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import FooterCompact from "@/components/FooterCompact";
import HomeMotion from "@/components/home/HomeMotion";
import PennLive from "./penn/PennLive";
import { MAP } from "./map";
import { SECTIONS } from "./registry";
import { usePicks } from "./picks";

/** The chosen versions as one homepage, with Penn living on it (?penn=0 leaves him out). ?pick=hero.A_ways.hers opens someone else's set; ?pick=hers is Sophiya's own page. */
export default function Together() {
  const { picks, ready } = usePicks(), [bare, setBare] = useState(true), [penn, setPenn] = useState(false);
  useEffect(() => { const q = new URLSearchParams(location.search); setBare(q.has("bare")); setPenn(q.get("penn") !== "0"); }, []);
  if (!ready) return <main className="bai bai-light lb-main" />;
  return (
    <>
      <main className="bai bai-light relative overflow-x-clip lb-main">
        <Navigation light />
        {SECTIONS.filter((s) => !s.alone).map((s) => { const V = picks[s.id] && MAP[`${s.id}/${picks[s.id]}`]; return V ? <div key={s.id} id={`s-${s.id}`} data-penn={s.id}><V /></div> : null; })}
        <HomeMotion />
      </main>
      <div className="bai"><FooterCompact /></div>
      {penn && <PennLive />}
      {!bare && <a className="lb-back" href="/lab/home/">Back to the options</a>}
    </>
  );
}
