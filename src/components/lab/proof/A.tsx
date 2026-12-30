"use client";
import { css, Scene } from "../kit/kit";
import { CLIPS, Play, useWatch } from "./Watch";
import "./A.css";

/** THE WITNESS. The strongest outcome a client wrote, large; then Martijn beside his own words; then one more message and two results.
 *  Sources: PROOF-AND-CREDIBILITY.md 1a (his words on video 2:11; the finished article, client unnamed; 529) and 3 (John, Hunter). */
export default function ProofA() {
  const { watch, dialog } = useWatch();
  return (
    <Scene className="proofA" label="What clients say">
      <div className="k-in">
        <blockquote className="k-h1 proofA-big">“I have a letter of intent coming from a big player!”</blockquote>
        <p className="proofA-by"><b>John Speights</b>JAMS Media</p>
        <div className="proofA-duo">
          <button type="button" className="proofA-film k-lay" style={css({ "--i": 1 })} onClick={() => watch(CLIPS.martijn)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/lab-media/people/martijn-video.webp" alt="Martijn Versteeg talking to the camera in his office" width={1568} height={980} />
            <span className="proofA-play"><Play /> Hear him say it</span>
          </button>
          <div>
            <blockquote className="proofA-said">“I think communication and speed is super relevant and those are really good with Bleed.”</blockquote>
            <p className="proofA-by"><b>Martijn Versteeg</b>Group Effort</p>
          </div>
        </div>
        <ul className="proofA-rows">
          <li><blockquote className="k-h3">“First leads starting to come in after the rebuild.”</blockquote><p className="proofA-t"><b>Hunter Owens</b>, Umbrella</p></li>
          <li><p className="proofA-n">529</p><p className="proofA-t">people wrote back interested, from one campaign.</p></li>
          <li><p className="proofA-n">2 days</p><p className="proofA-t">after we sent one finished article, a client paid for month one.</p></li>
        </ul>
      </div>
      {dialog}
    </Scene>
  );
}
