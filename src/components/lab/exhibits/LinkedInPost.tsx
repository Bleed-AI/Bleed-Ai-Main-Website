import type { ReactNode } from "react";
import Icon from "./Icon";
import NamesChart from "./NamesChart";
import { PT_POST } from "./data";
import "./exhibits.css";

/** One LinkedIn post in the feed. REAL by default: Taha's post of 23 Dec 2026 with its chart. No like or comment counts: we never invent them. */
export default function LinkedInPost({ name = "Taha Anwar", line = "Founder, BleedAI", photo = "/images/taha-headshot.jpg", when = "23 Dec", text = PT_POST.slice(0, 2), more = true, media, example = false, className = "" }: {
  name?: string; line?: string; photo?: string; when?: string; text?: ReactNode[]; /** "...more" after the last line */ more?: boolean; /** picture, film or anything 4:5 or 1:1; null for a text post */ media?: ReactNode; example?: boolean; className?: string;
}) {
  return (
    <div className={`x xl k-win ${className}`} role="group" aria-label={`A LinkedIn post by ${name}${example ? ". Example" : ""}`}>
      <div className="xl-head"><img src={photo} alt="" width={52} height={52} /><p><b>{name}</b><small>{line}</small><small>{when} <span aria-hidden="true">·</span> <Icon n="globe" s={14} /></small></p>{example && <span className="x-ex">Example</span>}<img className="xl-in" src="/images/brand/linkedin.png" alt="LinkedIn" width={24} height={24} /></div>
      <div className="xl-text">{text.map((t, i) => <p key={i}>{t}{more && i === text.length - 1 && <span aria-hidden="true"> …more</span>}</p>)}</div>
      {media !== null && <div className="xl-media">{media ?? <NamesChart />}</div>}
      <div className="xl-do" aria-hidden="true"><span><Icon n="like" />Like</span><span><Icon n="comment" />Comment</span><span><Icon n="repost" />Repost</span><span><Icon n="send" />Send</span></div>
    </div>
  );
}
