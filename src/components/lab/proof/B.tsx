"use client";
import { css, Scene } from "../kit/kit";
import { CLIPS, Play, useWatch, type Clip } from "./Watch";
import "./B.css";

/** THREE FACES. Portraits edge to edge; press one and he talks. Alberto has no quote on the proof sheet that he says himself, so his line has no quote marks. */
const PEOPLE: { clip: Clip; photo: string; long: string; quote?: string; about?: string }[] = [
  { clip: CLIPS.martijn, photo: "martijn", long: "3 min 40", quote: "I think communication and speed is super relevant and those are really good with Bleed." },
  { clip: CLIPS.alberto, photo: "alberto", long: "1 min 11", about: "One minute on the advice he got from us." },
  { clip: CLIPS.ahmad, photo: "ahmad", long: "1 min 7", quote: "My spam rate dropped and I finally started seeing results." },
];
export default function ProofB() {
  const { watch, dialog } = useWatch();
  return (
    <Scene className="proofB" label="Client videos">
      <div className="k-in"><h2 className="k-h2">Ask them. <span className="k-soft">Three clients, on camera, in their own words.</span></h2></div>
      <ul className="proofB-row">{PEOPLE.map((p, i) => (
        <li key={p.photo}>
          <button type="button" className="k-lay" style={css({ "--i": i })} onClick={() => watch(p.clip)} aria-label={`Watch ${p.clip.name}, ${p.long}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/images/lab-media/people/${p.photo}.webp`} alt="" width={840} height={1050} />
            <span className="proofB-play"><Play />{p.long}</span>
          </button>
          <div className="proofB-say">
            {p.quote ? <blockquote>&ldquo;{p.quote}&rdquo;</blockquote> : <p className="proofB-about">{p.about}</p>}
            <p className="k-cap"><b>{p.clip.name}</b>{p.clip.co}</p>
          </div>
        </li>))}
      </ul>
      {dialog}
    </Scene>
  );
}
