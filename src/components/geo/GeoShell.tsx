import type { ReactNode } from "react";
import Navigation from "@/components/Navigation";
import { jakarta } from "@/app/blog/_paper/font";
import "@/app/home-light.css";

/** The /shortlisted page frame: this branch's header, Taha's paper footer (new file, this page only), the reveal observer. */
export default function GeoShell({ children }: { children: ReactNode }) {
  return (
    <div className={`${jakarta.variable} bai-jakarta`}>
      <div className="bai bai-light"><Navigation light /></div>
      <main id="main">{children}</main>
    </div>
  );
}
