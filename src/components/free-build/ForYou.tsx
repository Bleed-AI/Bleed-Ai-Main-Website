"use client";

import { useEffect, useState } from "react";
import { useCompany } from "@/components/lab/kit/company";
import "@/components/paper/moves.css";

/** The label on the sample: their address once they have typed it, before that the company name they gave on the homepage. */
export default function ForYou({ site }: { site: string }) {
  const [address, setName] = useState(""), company = useCompany(), name = address || company;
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
