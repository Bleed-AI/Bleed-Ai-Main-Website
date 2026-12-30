import type { CSSProperties } from "react";
import Icon from "./Icon";
import { Message } from "./EmailThread";
import { DANA_SUBJECT, DANA_THREAD, ROWS, type Mail, type Row } from "./data";
import "./exhibits.css";

/** A mail app with a list and one reply open beside it. Under 760 px of its own width only the list, or only the open reply (`narrow`), shows. EXAMPLE. */
export default function Inbox({ rows = ROWS, subject = DANA_SUBJECT, messages = DANA_THREAD.slice(1), open = 0, side = true, play = false, narrow = "open", example = true, unread = 2, className = "" }: {
  rows?: Row[]; subject?: string; messages?: Mail[]; /** which row is open */ open?: number; /** the folder list at the left, from 1,000 px */ side?: boolean; play?: boolean; narrow?: "open" | "list"; example?: boolean; unread?: number; className?: string;
}) {
  return (
    <div className={`x xb k-win ${play ? "x-play" : ""} is-${narrow} ${side ? "has-side" : ""} ${className}`} role="group" aria-label={`An inbox with ${rows.length} replies, one open: ${subject}${example ? ". Example" : ""}`}>
      <div className="xb-top" aria-hidden="true"><Icon n="menu" /><img src="/images/brand/gmail.png" alt="" width={26} height={26} /><span className="xb-search"><Icon n="search" s={18} />Search mail</span>{example && <span className="x-ex">Example</span>}<i className="x-face" style={{ background: "#1F4E5F", width: 34, height: 34, fontSize: 15 }}>L</i></div>
      <div className="xb-cols">
        {side && <div className="xb-side" aria-hidden="true"><span className="xb-new"><Icon n="edit" s={18} />Compose</span><b><Icon n="inbox" s={18} />Inbox<em>{unread}</em></b><span><Icon n="star" s={18} />Starred</span><span><Icon n="clock" s={18} />Snoozed</span><span><Icon n="send" s={18} />Sent</span><span><Icon n="file" s={18} />Drafts</span></div>}
        <ul className="xb-list">
          {rows.map((r, i) => (
            <li key={r.from + i} className={`${i === open ? "is-open" : ""} ${r.unread ? "is-new" : ""} x-l`} style={{ "--d": `${120 + i * 70}ms` } as CSSProperties}>
              <p><b>{r.from}</b><time>{r.when}</time></p><p className="xb-sub">{r.subject}</p><p className="xb-say">{r.say}</p>{r.label && <em>{r.label}</em>}
            </li>
          ))}
        </ul>
        <div className="xb-read">
          <div className="xe-subject"><h3>{subject}</h3><span className="x-chip">Inbox</span></div>
          {messages.map((m, i) => <Message key={i} m={m} at={i === messages.length - 1 ? 1100 : 0} />)}
        </div>
      </div>
    </div>
  );
}
