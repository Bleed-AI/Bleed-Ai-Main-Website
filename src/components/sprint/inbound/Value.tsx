/** What the card knows, in plain type. `wait` paces the small scenes of this page. */
export const Value = ({ text, className = "" }: { text: string; className?: string }) => <span className={`ib-val ${className}`}>{text}</span>;
export const wait = (ms: number, stop: { off: boolean }) => new Promise<void>((yes) => setTimeout(() => { if (!stop.off) yes(); }, ms));
