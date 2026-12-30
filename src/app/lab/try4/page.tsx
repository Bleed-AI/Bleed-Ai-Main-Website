"use client";
/** Builder 4's private look: /lab/try4/?v=how.A or ?v=how.A,why.B */
import dynamic from "next/dynamic";
import { useEffect, useState, type ComponentType } from "react";
const M: Record<string, ComponentType> = {
  "how.A": dynamic(() => import("@/components/lab/how/A")), "how.B": dynamic(() => import("@/components/lab/how/B")), "how.C": dynamic(() => import("@/components/lab/how/C")), "how.D": dynamic(() => import("@/components/lab/how/D")),
  "why.A": dynamic(() => import("@/components/lab/why/A")), "why.B": dynamic(() => import("@/components/lab/why/B")), "why.C": dynamic(() => import("@/components/lab/why/C")), "why.D": dynamic(() => import("@/components/lab/why/D")),
  "missing.A": dynamic(() => import("@/components/lab/missing/A")), "missing.B": dynamic(() => import("@/components/lab/missing/B")), "missing.C": dynamic(() => import("@/components/lab/missing/C")),
  "logo.A": dynamic(() => import("@/components/lab/logo/A")), "logo.B": dynamic(() => import("@/components/lab/logo/B")), "logo.C": dynamic(() => import("@/components/lab/logo/C")),
};
export default function Try() {
  const [v, setV] = useState<string[]>([]);
  useEffect(() => setV((new URLSearchParams(location.search).get("v") || Object.keys(M).join(",")).split(",")), []);
  return <main className="bai bai-light relative overflow-x-clip lb-main">{v.map((k) => { const V = M[k]; return V ? <div key={k} id={k.replace(".", "")}><V /></div> : null; })}</main>;
}
