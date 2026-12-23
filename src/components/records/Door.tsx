import type { ReactNode } from "react";
import type { By } from "./industry";
import c from "./Door.module.css";

/** The ways we reach someone, drawn by hand. The word always stands next to the drawing, so the drawing is decoration. */
const ART: Record<By, ReactNode> = {
  Email: <><path d="M4.4 8.6C14 7.8 26 8.2 35.6 8L36 31.6C25 32.4 14 31.8 4 32.2Z" /><path d="M4.8 9.4C10 14.4 14.6 18.6 20.2 22.4 25.4 18.4 30.6 13.8 35.4 8.8" /></>,
  LinkedIn: <><path d="M5.4 6.8C15 6 25.6 6.6 34.8 6.2L35 27.4C29 27.8 24 27.4 18.6 27.8L11.4 34 11.8 28 5 28.2Z" /><path d="M13.6 11.8C16.4 11.4 18 13 17.8 15 17.6 17 16 18 14.2 17.8 12.2 17.4 11.2 16 11.4 14.2 11.6 12.8 12.4 12 13.6 11.8ZM22 12.8H30M22 17.4H28" /></>,
  Post: <><path d="M3.6 9.2C14 8.4 26 8.8 36.2 8.4L36.6 30.8C25 31.4 14.6 30.8 3.8 31.4Z" /><path d="M20 12.6V27.6M24 21.4H32.4M24 25.6H30M26.4 12.2H32.6V17.4H26.4ZM8 15.2H15.4M8 19.4H14M8 23.6H15" /></>,
};
const WORD: Record<By, string> = { Email: "Email", LinkedIn: "LinkedIn", Post: "Direct mail" };

export function DoorArt({ kind }: { kind: By }) {
  return <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{ART[kind]}</svg>;
}
export function Door({ kind }: { kind: By }) {
  return <span className={c.door}><DoorArt kind={kind} />{WORD[kind]}</span>;
}
export function ReachedBy({ by }: { by: By[] }) {
  return <p className={c.by}><span>Reached by</span>{by.map((k) => <Door key={k} kind={k} />)}</p>;
}
