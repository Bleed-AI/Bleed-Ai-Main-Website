import type { CSSProperties } from "react";
import c from "./AppWindow.module.css";

const Calendar = () => (
  <svg viewBox="0 0 80 80"><path d="M12 18.5C31 17.4 50 18.6 68 17.8L68.6 67C49 68.2 31 66.8 11.4 67.6Z" /><path d="M11.8 31C31 30.2 50 31.4 68.2 30.6M26 11V23M54 10.6V22.8" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={19.5 + (i % 4) * 11.6} y={38 + Math.floor(i / 4) * 13} width="7" height="7" rx="1.2" className={i === 5 ? c.red : c.dot} />)}</svg>
);
const Search = () => (
  <svg viewBox="0 0 80 80"><path d="M34 13.6C47 13 56.4 22.6 56 35 55.6 47.4 46.6 56.4 34.2 56 21.6 55.6 12.6 46.4 13 34 13.4 21.8 22.4 14.2 34 13.6Z" /><path d="M50 50.4C56 56 61.6 61.8 67.4 68" strokeWidth="5.5" /><path className={c.redLine} d="M22.6 40C26.4 36.4 29.4 33.4 32.6 36.6 36.4 40 41 31.4 46 27.4" /></svg>
);
const Visits = () => (
  <svg viewBox="0 0 80 80"><path d="M11 68.4C31 67.6 50 68.6 70 67.8" /><path className={c.fill} d="M17 67V52.6L27.6 52V67.2Z" /><path className={c.fill} d="M35 67.2V39.4L46 38.8V67Z" /><path className={c.red} d="M53.4 67V17.4L64.4 16.6V67.2Z" /></svg>
);

const TABS = [{ name: "Calendar", art: <Calendar /> }, { name: "Search Console", art: <Search /> }, { name: "Analytics", art: <Visits /> }];

/** The app as the client meets it: a post waits for a yes, with the three connected tools as tabs behind it. One picture for a screen reader. */
export default function AppWindow() {
  return (
    <div className={`${c.wrap} rv`} role="img" aria-label="Example of the client app: a LinkedIn post waiting for the client, with the buttons Approve and Change. Behind it three tabs: Calendar, Search Console and Analytics.">
      <div className={c.tabs}>
        {TABS.map((t, i) => <span key={t.name} style={{ "--d": `${200 + i * 130}ms` } as CSSProperties}>{t.art}{t.name}</span>)}
      </div>
      <div className={c.win}>
        <div className={c.bar}><b>Waiting for your yes</b><span>Example</span></div>
        <div className={c.post}>
          <p className={c.meta}><i /><span><b>LinkedIn post</b>Goes out on Thursday</span></p>
          <p className={c.title}>I answered every support ticket myself until customer number ten</p>
          <p className={c.text}>Then I went on holiday for a week. Here is what the team changed while I was gone, and what I left that way.</p>
          <div className={c.buttons}><span className={c.yes}>Approve</span><span className={c.change}>Change</span></div>
        </div>
      </div>
    </div>
  );
}
