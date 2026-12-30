"use client";
import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import { AiAnswer, ArticlePage, EmailThread, Inbox, LinkedInPost } from "@/components/lab/exhibits";
import "@/components/lab/kit/kit.css";
/** Builder 1's private look page: /lab/try1/?v=A for a version, nothing for the exhibits. */
export default function Try() {
  const [v, setV] = useState<string | null>(null), [View, setView] = useState<null | React.ComponentType>(null);
  useEffect(() => { const q = new URLSearchParams(location.search).get("v") ?? ""; setV(q); if (q) import(`@/components/lab/hero/${q}`).then((m) => setView(() => m.default)); }, []);
  if (v === null) return null;
  if (v) return <main className="bai bai-light relative overflow-x-clip">{View && <><Navigation light /><View /></>}</main>;
  return <main className="bai bai-light k" style={{ background: "#eee", padding: "40px 20px", display: "grid", gap: 40 }}>
    <div data-x="email" style={{ maxWidth: 760 }}><EmailThread /></div><div data-x="inbox" style={{ maxWidth: 1120 }}><Inbox /></div><div data-x="post" style={{ maxWidth: 560 }}><LinkedInPost /></div><div data-x="article" style={{ maxWidth: 860 }}><ArticlePage /></div><div data-x="ai" style={{ maxWidth: 640 }}><AiAnswer /></div><div data-x="aibig" style={{ maxWidth: 640 }}><AiAnswer big short /></div>
  </main>;
}
