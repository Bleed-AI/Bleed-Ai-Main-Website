"use client";
import dynamic from "next/dynamic";
import { useEffect, useState, type ComponentType } from "react";
const V: Record<string, ComponentType> = {
  "proof.A": dynamic(() => import("@/components/lab/proof/A")), "proof.B": dynamic(() => import("@/components/lab/proof/B")), "proof.C": dynamic(() => import("@/components/lab/proof/C")),
  "results.A": dynamic(() => import("@/components/lab/results/A")), "results.B": dynamic(() => import("@/components/lab/results/B")), "results.C": dynamic(() => import("@/components/lab/results/C")), "results.D": dynamic(() => import("@/components/lab/results/D")),
  "films.A": dynamic(() => import("@/components/lab/films/A")), "films.B": dynamic(() => import("@/components/lab/films/B")), "films.C": dynamic(() => import("@/components/lab/films/C")), "films.D": dynamic(() => import("@/components/lab/films/D")),
  "ending.A": dynamic(() => import("@/components/lab/ending/A")), "ending.B": dynamic(() => import("@/components/lab/ending/B")), "ending.C": dynamic(() => import("@/components/lab/ending/C")), "ending.D": dynamic(() => import("@/components/lab/ending/D")),
};
export default function Try() {
  const [v, setV] = useState("");
  useEffect(() => setV(new URLSearchParams(location.search).get("v") || Object.keys(V)[0]), []);
  const C = V[v];
  return <main className="bai bai-light relative overflow-x-clip lb-main">{C && <C />}<nav hidden>{Object.keys(V).map((k) => <a key={k} href={`?v=${k}`}>{k}</a>)}</nav></main>;
}
