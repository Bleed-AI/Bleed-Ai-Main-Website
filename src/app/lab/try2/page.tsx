"use client";
/** Builder 2's private bench: /lab/try2/?v=team-A . Not linked, not a version page. */
import dynamic from "next/dynamic";
import { useEffect, useState, type ComponentType } from "react";
const V: Record<string, ComponentType> = {
  "team-A": dynamic(() => import("@/components/lab/team/A")),
  "team-B": dynamic(() => import("@/components/lab/team/B")),
  "team-C": dynamic(() => import("@/components/lab/team/C")),
  "part-A": dynamic(() => import("@/components/lab/part/A")),
  "part-B": dynamic(() => import("@/components/lab/part/B")),
  "part-C": dynamic(() => import("@/components/lab/part/C")),
  "ways-A": dynamic(() => import("@/components/lab/ways/A")),
  "ways-B": dynamic(() => import("@/components/lab/ways/B")),
  "ways-C": dynamic(() => import("@/components/lab/ways/C")),
  "ways-D": dynamic(() => import("@/components/lab/ways/D")),
};
export default function Try2() {
  const [v, setV] = useState("");
  useEffect(() => setV(new URLSearchParams(location.search).get("v") || ""), []);
  const View = V[v];
  return <main className="bai bai-light relative overflow-x-clip" style={{ background: "#fff" }}>{View ? <View /> : <ul style={{ padding: 40 }}>{Object.keys(V).map((k) => <li key={k}><a href={`?v=${k}`}>{k}</a></li>)}</ul>}</main>;
}
