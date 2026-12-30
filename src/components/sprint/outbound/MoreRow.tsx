"use client";
import { useSeen } from "./useSeen";

/** What is waiting under the first three: the other 22, on the red sheet. */
export default function MoreRow() {
  const { ref, seen } = useSeen<HTMLDivElement>(0.8);
  return <div ref={ref} className={`more ${seen ? "on" : ""}`}><i className="mv-red mv-slide" style={{ "--from": "-120px" } as React.CSSProperties} /><span>and 22 more</span></div>;
}
