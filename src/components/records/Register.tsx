import type { Industry } from "./industry";
import c from "./Register.module.css";

/** One figure from a public register, set large, with the way to look it up. */
export default function Register({ r }: { r: Industry["register"] }) {
  return (
    <div className={`${c.row} rv`}>
      <p className={c.big}>{r.big}</p>
      <div>
        <p className={c.text}>{r.text}</p>
        <p className={c.src}>{r.counted} <a href={r.link.href} target="_blank" rel="noopener" className="pp-link">{r.link.label}</a></p>
      </div>
    </div>
  );
}
