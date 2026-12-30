import type { ReactNode } from "react";
import { Message } from "../exhibits";

/** Penn's threads in the shared email window (exhibits/EmailThread), so every email on the homepage looks the same. He writes in the name of the person
 *  whose campaign it is: Taha in ours, the client's own people in theirs. The page says "Penn wrote this" outside the window. */
export const TAHA = { from: "Taha Anwar", photo: "/images/taha-anwar-640.webp" };
export type Line = { from?: string; tone?: string; to: string; when: string; body: ReactNode[] };
export default function MailWin({ lines, className = "", foot, label }: { lines: Line[]; className?: string; foot?: ReactNode; label: string }) {
  return (
    <div className={`x k-win ps-win ${className}`} role="group" aria-label={label}>
      {lines.map((l, i) => <Message key={i} m={{ ...(l.from ? { from: l.from, tone: l.tone } : TAHA), to: l.to, when: l.when, body: l.body }} />)}
      {foot}
    </div>
  );
}
