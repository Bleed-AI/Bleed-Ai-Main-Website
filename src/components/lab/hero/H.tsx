"use client";
import { FreeButton, Scene } from "../kit/kit";
import "./plate.css";
import "./H.css";

/** H. One short email and its yes, very large, in a dark room. The people are the made-up Dana and Leo of the exhibits, shortened. */
export default function HeroH() {
  return (
    <Scene className="pl heroH" label="First screen" at={0}>
      <div className="k-in pl-words heroH-in" data-penn-stage="">
        <div className="heroH-words">
          <h1 className="k-h1 pl-h">The last marketing team you&rsquo;ll ever hire.</h1>
          <p className="pl-line">We find your buyers, email them, answer the replies, and post in your name.</p>
          <FreeButton kind="is-white" />
        </div>
        <figure className="heroH-mail">
          <div className="heroH-one"><p className="heroH-who"><i style={{ background: "#1F4E5F" }}>L</i><b>Leo Marsh</b><span>9:04 AM</span></p>
            <p>Dana, eleven night shift jobs went up for Grove City in nine days.</p><p>We staffed two warehouses like yours last year. Want the plan we used?</p></div>
          <div className="heroH-yes"><p className="heroH-who"><i style={{ background: "#8A4B2A" }}>D</i><b>Dana Whitlock</b><span>11:26 AM</span></p><p>Sure, send it.</p></div>
          <figcaption>Example</figcaption>
        </figure>
      </div>
    </Scene>
  );
}
