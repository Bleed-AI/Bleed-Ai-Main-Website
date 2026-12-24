import type { CSSProperties, ReactNode } from "react";
import c from "./WeekPlanner.module.css";

/** One week on a founder's profile, as a planner sheet with the work pinned to its day. */
type Slip = { kind: "post" | "list" | "note" | "you"; title: ReactNode; body?: ReactNode };
const DAYS: { day: string; slips: Slip[] }[] = [
  { day: "Monday", slips: [{ kind: "you", title: "Your 10 minutes", body: "Read this week's two posts. Change a word, or say yes." }, { kind: "list", title: "Invites", body: "The first 30 or so of the week go out, to people who buy what you sell." }] },
  { day: "Tuesday", slips: [{ kind: "post", title: "Before you send a LinkedIn request, check when they last posted", body: "Post one goes up. This is one of ours." }] },
  { day: "Wednesday", slips: [{ kind: "list", title: "Who liked it", body: "Everyone who reacted gets looked at. The ones who fit your buyer go on the list." }, { kind: "note", title: "Follow-up", body: "A short message to each of them, about the thing they reacted to." }] },
  { day: "Thursday", slips: [{ kind: "post", title: "One market where a single name is in every AI answer", body: "Post two goes up." }] },
  { day: "Friday", slips: [{ kind: "note", title: "What came back", body: "Questions answered. Anyone who wants to talk is handed to you, with the conversation so far." }] },
];

export default function WeekPlanner() {
  return (
    <figure className={c.fig}>
      <ol className={c.sheet}>
        {DAYS.map((d, i) => (
          <li key={d.day} className={c.day}>
            <h3>{d.day}</h3>
            {d.slips.map((s, k) => (
              <div key={k} className={`${c.slip} ${c[s.kind]} rv`} style={{ "--d": `${(i * 2 + k) * 90}ms`, "--rot": `${[-1.2, 0.9, 1.3, -0.8, 1.1][(i + k * 2) % 5]}deg` } as CSSProperties}>
                <b>{s.title}</b>{s.body && <span>{s.body}</span>}
              </div>
            ))}
          </li>
        ))}
      </ol>
      <figcaption className="sv-src">How a normal week runs. The two post titles are real ones from our own profile.</figcaption>
    </figure>
  );
}
