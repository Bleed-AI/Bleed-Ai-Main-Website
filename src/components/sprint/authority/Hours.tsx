"use client";
import { useSeen } from "./hooks";

/**
 * The founder's time, drawn to scale: one month is 20 working days of 8 hours, so 160 squares of one hour. Two are his.
 * 30 minutes interview + 4 x 15 minutes reading + a 30 minute strategy call = 120 minutes. Estimate, see the notes file.
 */
export default function Hours() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.4);
  return (
    <div ref={ref} className={`sa-hours ${seen ? "is-on" : ""}`}>
      <div className="sa-grid" role="img" aria-label="A working month drawn as 160 squares, one for each hour. Two of them are marked.">
        {Array.from({ length: 160 }, (_, i) => <i key={i} className={i === 67 || i === 68 ? "is-you" : ""} />)}
        <span className="sa-two" aria-hidden="true">yours</span>
      </div>
      <ul>
        <li><b>30 min</b><span>The interview. You talk, we listen.</span></li>
        <li><b>15 min</b><span>Once a week. Read what&apos;s waiting, press yes, or tell us what&apos;s off.</span></li>
        <li><b>30 min</b><span>A strategy call about what to make next.</span></li>
      </ul>
    </div>
  );
}
