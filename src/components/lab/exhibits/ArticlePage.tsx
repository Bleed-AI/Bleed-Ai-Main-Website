import type { ReactNode } from "react";
import Icon from "./Icon";
import LengthChart from "./LengthChart";
import "./exhibits.css";

/** An article open in a browser. REAL by default: our article on email length, live since 31 October 2026. */
export default function ArticlePage({ url = "bleedai.com/blog/cold-email-length-microsoft-spam", title = "How Long Should a Cold Email Be? We Found a Cliff at Microsoft", by = "Taha Anwar", photo = "/images/taha-headshot.jpg", date = "Updated 23 December 2026", lead = "We sent our pitch at different lengths to 84 test inboxes. Gmail didn't care. On the Microsoft 365 ones, our 54 word version reached 85% of inboxes and the 84 word one 9.5%.", body, figure, chrome = true, example = false, className = "" }: {
  url?: string; title?: string; by?: string; photo?: string; date?: string; lead?: string; body?: ReactNode; figure?: ReactNode; /** the browser bar */ chrome?: boolean; example?: boolean; className?: string;
}) {
  return (
    <div className={`x xa k-win ${className}`} role="group" aria-label={`An article: ${title}${example ? ". Example" : ""}`}>
      {chrome && <div className="xa-bar" aria-hidden="true"><i /><i /><i /><span><Icon n="lock" s={14} />{url}</span></div>}
      <div className="xa-page">
        {example && <span className="x-ex">Example</span>}
        <h3>{title}</h3>
        <p className="xa-by"><img src={photo} alt="" width={36} height={36} /><b>{by}</b><span>{date}</span></p>
        <p className="xa-lead">{lead}</p>
        <figure>{figure ?? <LengthChart />}</figure>
        {body ?? <><p>At the end of August we had four campaigns running and the replies were too low for how good the lists were. We assumed the copy was weak, because that&apos;s what everybody assumes first.</p><p>Then we looked at eight placement tests that had run overnight.</p></>}
      </div>
    </div>
  );
}
