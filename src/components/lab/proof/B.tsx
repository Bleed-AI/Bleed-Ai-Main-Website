"use client";
import { css, Scene } from "../kit/kit";
import { CLIPS, Play, useWatch, type Clip } from "./Watch";
import "./B.css";

/** THREE FACES. Portraits edge to edge; press one and he talks. Quote marks only round words they really wrote or said (sheet sections 1a and 3).
 *  What each one does: only where the sheet says it (Martijn's conference, section 1a; Ahmad, section 3); it says nothing about Minute Call.
 *  Numbers: sheet 1a, first row. Our usual: sheet 1c (23 Dec), 599 interested of 119,967 (April to December 2026) = 0.5%; without the best campaign IN THAT COUNT 0.3%.
 *  That one is not the 529 campaign (529 cannot sit inside 599 and leave 0.3%), so never write "without that campaign". The sheet says always print both. */
const PEOPLE: { clip: Clip; photo: string; first: string; does?: string; quote?: string; about?: string }[] = [
  { clip: CLIPS.martijn, photo: "martijn", first: "Martijn", does: "Group Effort, runs a conference", quote: "1st confirmed ticket sale through you!" },
  { clip: CLIPS.alberto, photo: "alberto", first: "Alberto", about: "One minute on the advice he got from us." },
  { clip: CLIPS.ahmad, photo: "ahmad", first: "Ahmad", about: "One minute on getting his spam rate down." },
];
const WROTE = [
  { say: "I have a letter of intent coming from a big player!", name: "John Speights", co: "JAMS Media" },
  { say: "First leads starting to come in after the rebuild.", name: "Hunter Owens", co: "Umbrella" },
];
export default function ProofB() {
  const { watch, dialog } = useWatch();
  return (
    <Scene className="proofB" label="Client videos">
      <div className="k-in"><h2 className="k-h2">Ask them. Three clients, on camera.</h2></div>
      <ul className="proofB-row k-in">{PEOPLE.map((p, i) => (
        <li key={p.photo}>
          <button type="button" className="k-lay" style={css({ "--i": i })} onClick={() => watch(p.clip)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/images/lab-media/people/${p.photo}.webp`} alt="" width={840} height={1050} loading="eager" />
            <span className="proofB-play"><Play />Hear {p.first}</span>
          </button>
          <div className="proofB-say">
            <p className="proofB-who"><b>{p.clip.name}</b>{p.does ?? p.clip.co}</p>
            {p.quote ? <blockquote>“{p.quote}”</blockquote> : <p className="proofB-about">{p.about}</p>}
          </div>
        </li>))}
      </ul>
      <div className="k-in">
        <ul className="proofB-wrote">{WROTE.map((w) => <li key={w.name}><blockquote>“{w.say}”</blockquote><p className="proofB-who"><b>{w.name}</b>{w.co}</p></li>)}</ul>
        <div className="proofB-sum">
          <p className="k-num proofB-num">529</p>
          <div>
            <p className="proofB-big">people wrote back interested, from one campaign. We emailed 11,436.</p>
            <p className="proofB-usual">Our usual: about 1 interested person for every 200 we email. Leave out the best campaign in that count, and it’s 1 in 300.</p>
          </div>
        </div>
      </div>
      {dialog}
    </Scene>
  );
}
