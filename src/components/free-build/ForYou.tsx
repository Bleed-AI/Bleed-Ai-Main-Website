"use client";

import { useEffect, useState } from "react";
import "@/components/paper/moves.css";

/** The label on the sample. Once the visitor has typed their address and stopped, it stands on it, on red. */
export default function ForYou({ site }: { site: string }) {
  const [name, setName] = useState("");
  const typed = site.trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/[/?#].*$/, "").trim().toLowerCase();
  useEffect(() => {
    const t = setTimeout(() => setName(/^[^\s]+\.[^\s.]{2,}$/.test(typed) ? typed.slice(0, 40) : ""), 500);
    return () => clearTimeout(t);
  }, [typed]);
  return (
    <div className="fb-for">
      <span>{name ? "The next one is for" : "The next one is for you"}</span>{" "}
      {name && <b key={name} className="fb-for-n on"><i className="mv-red mv-slide" aria-hidden="true" /><span>{name}</span></b>}
    </div>
  );
}
