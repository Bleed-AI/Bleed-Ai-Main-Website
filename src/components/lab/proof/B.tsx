"use client";
import { css, Scene } from "../kit/kit";
import { CLIPS, Play, useWatch, type Clip } from "./Watch";
import "./B.css";

/** THREE FACES. Portraits edge to edge; press one and he talks. Quote marks only round words they really wrote or said (sheet sections 1a and 3).
 *  Numbers: sheet 1a, first row (529 of 11,436 is the most interested people one campaign ever brought; a small one, 33 of 423, had the higher rate, so it says
 *  "biggest result", not "best"). Average: sheet 1c, 599 of 119,967 = 0.5%, without our best campaign 0.3%; the sheet says always print both. */
const PEOPLE: { clip: Clip; photo: string; first: string; quote?: string; about?: string }[] = [
  { clip: CLIPS.martijn, photo: "martijn", first: "Martijn", quote: "1st confirmed ticket sale through you!" },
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
      <ul className="proofB-row">{PEOPLE.map((p, i) => (
        <li key={p.photo}>
          <button type="button" className="k-lay" style={css({ "--i": i })} onClick={() => watch(p.clip)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/images/lab-media/people/${p.photo}.webp`} alt="" width={840} height={1050} loading="lazy" />
            <span className="proofB-play"><Play />Hear {p.first}</span>
          </button>
          <div className="proofB-say">
            <p className="proofB-who"><b>{p.clip.name}</b>{p.clip.co}</p>
            {p.quote ? <blockquote>“{p.quote}”</blockquote> : <p className="proofB-about">{p.about}</p>}
          </div>
        </li>))}
      </ul>
      <div className="k-in">
        <ul className="proofB-wrote">{WROTE.map((w) => <li key={w.name}><blockquote>“{w.say}”</blockquote><p className="proofB-who"><b>{w.name}</b>{w.co}</p></li>)}</ul>
        <div className="proofB-sum">
          <p>Our biggest result so far: we emailed 11,436 people for a software trial, 952 wrote back, 529 were interested.</p>
          <p>On our average it is about 1 in 200. Without our best campaign, about 1 in 300.</p>
        </div>
      </div>
      {dialog}
    </Scene>
  );
}
