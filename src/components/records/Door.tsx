import type { ReactNode } from "react";

/** The ways we reach someone, drawn by hand. The word always stands next to the drawing, so the drawing is decoration. */
const ART: Record<string, ReactNode> = {
  Email: <><path d="M4.4 8.6C14 7.8 26 8.2 35.6 8L36 31.6C25 32.4 14 31.8 4 32.2Z" /><path d="M4.8 9.4C10 14.4 14.6 18.6 20.2 22.4 25.4 18.4 30.6 13.8 35.4 8.8" /></>,
  LinkedIn: <><path d="M5.4 6.8C15 6 25.6 6.6 34.8 6.2L35 27.4C29 27.8 24 27.4 18.6 27.8L11.4 34 11.8 28 5 28.2Z" /><path d="M13.6 11.8C16.4 11.4 18 13 17.8 15 17.6 17 16 18 14.2 17.8 12.2 17.4 11.2 16 11.4 14.2 11.6 12.8 12.4 12 13.6 11.8ZM22 12.8H30M22 17.4H28" /></>,
  Post: <><path d="M3.6 9.2C14 8.4 26 8.8 36.2 8.4L36.6 30.8C25 31.4 14.6 30.8 3.8 31.4Z" /><path d="M20 12.6V27.6M24 21.4H32.4M24 25.6H30M26.4 12.2H32.6V17.4H26.4ZM8 15.2H15.4M8 19.4H14M8 23.6H15" /></>,
  Phone: <path d="M10.2 5.6C12 4.8 13.4 5.6 14.2 7.4L16.6 13C17.2 14.6 16.6 15.8 15.4 16.8L13.4 18.4C15.4 22.4 18.2 25.2 22 27L23.6 25C24.6 23.8 25.8 23.4 27.4 24L32.8 26.4C34.6 27.2 35.2 28.6 34.4 30.4 32.8 34 30 35.6 26 34.8 15.6 32.8 7.8 24.8 5.8 14.4 5 10.2 6.6 7.2 10.2 5.6Z" />,
};

export const DoorArt = ({ kind, className }: { kind: string; className?: string }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{ART[kind]}</svg>
);
