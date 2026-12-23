import { Fragment } from "react";
import type { Part } from "./industry";

/** A sentence whose links are written into it. Links to other sites open in a new tab. */
export default function Words({ parts }: { parts: Part[] }) {
  return (
    <>
      {parts.map((p, i) =>
        typeof p === "string" ? <Fragment key={i}>{p}</Fragment> : (
          <a key={i} href={p.href} className="pp-link" {...(p.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>{p.label}</a>
        ))}
    </>
  );
}
