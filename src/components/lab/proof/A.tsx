"use client";
import { css, Scene } from "../kit/kit";
import { CLIPS, Play, useWatch } from "./Watch";
import "./A.css";

/** THE WITNESS. One client, large, saying it; what other clients wrote and what we counted sit under him on hairlines.
 *  Sources: PROOF-AND-CREDIBILITY.md 1a (his words on video 2:11; the health software article, unnamed; 529) and 3 (John, Hunter). */
export default function ProofA() {
  const { watch, dialog } = useWatch();
  return (
    <Scene className="proofA" label="What clients say">
      <div className="k-in">
        <blockquote className="k-h2 proofA-q">&ldquo;<span className="k-soft">I think communication and speed is super relevant and</span> those are really good with Bleed.&rdquo;</blockquote>
        <div className="proofA-stage">
          <span className="k-red k-slide" aria-hidden="true" />
          <button type="button" className="proofA-film k-lay" style={css({ "--i": 1 })} onClick={() => watch(CLIPS.martijn)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/lab-media/people/martijn-video.webp" alt="Martijn Versteeg talking to the camera in his office" width={1568} height={980} />
            <span className="proofA-bar"><span className="proofA-play"><Play /></span><span><b>Martijn Versteeg</b>Group Effort. Hear him say it.</span></span>
          </button>
        </div>
        <ul className="proofA-rows">
          <li><blockquote className="k-h3">&ldquo;I have a letter of intent coming from a big player!&rdquo;</blockquote><p className="k-cap">John Speights, JAMS Media</p></li>
          <li><p className="proofA-n">529</p><p className="proofA-t">people wrote back interested, from one campaign.</p></li>
          <li><blockquote className="k-h3">&ldquo;First leads starting to come in after the rebuild.&rdquo;</blockquote><p className="k-cap">Hunter Owens, Umbrella</p></li>
          <li><p className="proofA-n">2 days</p><p className="proofA-t">after we sent one finished article, a stalled client paid for month one.</p></li>
        </ul>
      </div>
      {dialog}
    </Scene>
  );
}
