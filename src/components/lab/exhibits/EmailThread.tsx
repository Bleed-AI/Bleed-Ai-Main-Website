import type { CSSProperties } from "react";
import Icon from "./Icon";
import { DANA_SUBJECT, DANA_THREAD, type Mail } from "./data";
import "./exhibits.css";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
export const Face = ({ name, tone = "#55555F", photo, s = 40 }: { name: string; tone?: string; photo?: string; s?: number }) => photo
  ? <img className="x-face" src={photo} alt="" width={s} height={s} />
  : <i className="x-face" style={{ background: tone, width: s, height: s, fontSize: s * 0.45 }} aria-hidden="true">{name[0]}</i>;

export function Message({ m, at = 0 }: { m: Mail; at?: number }) {
  if (m.folded) return <div className="xe-msg is-folded"><Face name={m.from} tone={m.tone} photo={m.photo} /><b>{m.from}</b><p>{m.body.filter((b) => typeof b === "string").join(" ")}</p><time>{m.when.replace(/^\w+, /, "").replace(/, .*$/, "")}</time></div>;
  return (
    <div className={`xe-msg ${at ? "x-l" : ""}`} style={d(at)}>
      <Face name={m.from} tone={m.tone} photo={m.photo} />
      <div className="xe-head"><p><b>{m.from}</b>{m.addr && <span>&lt;{m.addr}&gt;</span>}</p><small>to {m.to ?? "me"} <Icon n="down" s={14} /></small></div>
      <div className="xe-when"><time><span>{m.when.replace(/[^,]*$/, "")}&nbsp;</span>{m.when.replace(/^.*, /, "")}</time><Icon n="star" s={18} /><Icon n="reply" s={18} /><Icon n="more" s={18} /></div>
      <div className="xe-body">
        {m.body.map((b, i) => <p key={i}>{b}</p>)}
        {m.file && <div className="xe-file"><i>PDF</i><span><b>{m.file.name}</b><small>{m.file.size}</small></span></div>}
        {m.invite && <div className="xe-cal x-l" style={d(at + 500)}><i><small>{m.invite.month}</small>{m.invite.day}</i><span><b>{m.invite.title}</b><small>{m.invite.when}</small></span><em><Icon n="check" s={16} />{m.invite.state}</em></div>}
      </div>
    </div>
  );
}

/** One email thread, open, as Gmail shows it. `play`: the last message arrives. EXAMPLE by default; pass example={false} only for a real thread we may show. */
export default function EmailThread({ subject = DANA_SUBJECT, messages = DANA_THREAD, fold = 0, count = "1 of 38", play = false, example = true, tools = true, end = true, className = "" }: {
  subject?: string; messages?: Mail[]; /** how many of the oldest messages are folded to one line */ fold?: number; count?: string; play?: boolean; example?: boolean; tools?: boolean; /** the Reply and Forward buttons */ end?: boolean; className?: string;
}) {
  return (
    <div className={`x xe k-win ${play ? "x-play" : ""} ${className}`} role="group" aria-label={`An email thread: ${subject}${example ? ". Example" : ""}`}>
      {tools && <div className="xe-tools" aria-hidden="true"><Icon n="back" /><s /><Icon n="archive" /><Icon n="trash" /><Icon n="mail" /><Icon n="clock" /><Icon n="more" /><span>{count}<Icon n="left" s={18} /><Icon n="right" s={18} /></span></div>}
      <div className="xe-subject"><h3>{subject}</h3><span className="x-chip">Inbox</span>{example && <span className="x-ex">Example</span>}</div>
      {messages.map((m, i) => <Message key={i} m={i < fold ? { ...m, folded: true } : m} at={i === messages.length - 1 ? 700 : 0} />)}
      {end && <div className="xe-end" aria-hidden="true"><span><Icon n="reply" s={18} />Reply</span><span><Icon n="forward" s={18} />Forward</span></div>}
    </div>
  );
}
