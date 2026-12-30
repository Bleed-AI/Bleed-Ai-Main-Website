import { css, Scene } from "../kit/kit";
import "./C.css";

/** EVERY TWELFTH. Twelve letters on the table; one has an answer in it. 11,436 people / 952 replies = one in 12.01.
 *  Source: PROOF-AND-CREDIBILITY.md 1a row 1. */
function Envelope({ open = false }: { open?: boolean }) {
  return (
    <svg viewBox="0 0 300 200" className="resC-env" aria-hidden="true">
      {open ? <path d="M2 74 150 -26 298 74z" fill="#DDD5C4" /> : null}
      <rect width="300" height="200" rx="2" fill={open ? "#D3CAB7" : "#F1ECE1"} />
      {!open && <path d="M0 0H300L159 107a14 14 0 0 1-18 0z" fill="#E6DFD0" />}
      {!open && <path d="M0 .5 141 107.6a14 14 0 0 0 18 0L300 .5" fill="none" stroke="#C9BFAB" strokeWidth="1.2" />}
      {!open && <path d="M0 200 112 86M300 200 188 86" fill="none" stroke="#DED6C6" strokeWidth="1.2" />}
    </svg>
  );
}
export default function ResultsC() {
  return (
    <Scene className="resC" label="One in twelve wrote back">
      <div className="k-in resC-head">
        <h2 className="k-h1"><span className="k-soft">We wrote to strangers.</span> Every twelfth wrote back.</h2>
      </div>
      <div className="resC-row" role="img" aria-label="Twelve envelopes. Eleven are closed. The twelfth is open, with an answer in it.">
        <span className="k-red k-slide" aria-hidden="true" />
        {Array.from({ length: 11 }, (_, i) => <span key={i} className="resC-e k-lay" style={css({ "--n": i, "--i": i * 0.6 })}><Envelope /></span>)}
        <span className="resC-e is-open k-lay" style={css({ "--n": 11, "--i": 7 })}>
          <Envelope open />
          <span className="resC-pocket"><span className="resC-letter"><b>952</b>people wrote back</span></span>
          <svg viewBox="0 0 300 200" className="resC-front" aria-hidden="true"><path d="M0 0 150 112 300 0V198a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2z" fill="#F1ECE1" /><path d="M0 200 128 95M300 200 172 95" fill="none" stroke="#DED6C6" strokeWidth="1.2" /><path d="M0 0 150 112 300 0" fill="none" stroke="#CFC6B3" strokeWidth="1.2" /></svg>
        </span>
      </div>
      <div className="k-in"><p className="k-p resC-p">One campaign for a software trial offer. We emailed 11,436 people, 952 wrote back, and 529 of them were interested.</p></div>
    </Scene>
  );
}
