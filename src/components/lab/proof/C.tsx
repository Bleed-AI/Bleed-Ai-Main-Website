import { css, Scene } from "../kit/kit";
import "./C.css";

/** WORD FOR WORD. Four messages set like posters. No chat window is drawn, because we do not say where each one was sent. Source: PROOF-AND-CREDIBILITY.md section 3. */
const SAID: { a?: string; b: string; c?: string; name: string; co: string }[] = [
  { a: "Great job on the emails boss.", b: "I have a letter of intent coming from a big player!", name: "John Speights", co: "JAMS Media" },
  { b: "1st confirmed ticket sale through you!", name: "Martijn Versteeg", co: "Group Effort" },
  { a: "Great job, Taha!", b: "We can scale easily with this campaign.", c: "You're always great to work with.", name: "Jayanthi Raja", co: "Rebus AI" },
  { a: "Love to hear it, thank you again.", b: "First leads starting to come in after the rebuild.", name: "Hunter Owens", co: "Umbrella" },
];
export default function ProofC() {
  return (
    <Scene room="ink" className="proofC" label="Messages from clients">
      <div className="k-in">
        <h2 className="proofC-h">What clients write to us, word for word.</h2>
        <ul>{SAID.map((s, i) => (
          <li key={s.name} className="k-lay" style={css({ "--i": i })}>
            <p className="proofC-who"><b>{s.name}</b>{s.co}</p>
            <blockquote>&ldquo;{s.a && <span>{s.a} </span>}{s.b}{s.c && <span> {s.c}</span>}&rdquo;</blockquote>
          </li>))}
        </ul>
      </div>
    </Scene>
  );
}
