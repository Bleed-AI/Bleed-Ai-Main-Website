"use client";
import { FreeButton, Scene } from "../kit/kit";
import Plate from "./Plate";
import "./plate.css";
import "./I.css";

/** I. The gallery. One finished piece of ours, printed big and leaned on a wall, and Penn next to it. The piece is the picture of our live
 *  article "Does ChatGPT read your website?". Penn is the same model as the live one, lit by the same lamp as the frame. */
export default function HeroI() {
  return (
    <Scene className="pl heroI" label="First screen" at={0}>
      <Plate src="/images/lab-hero/gallery" alt="A large framed print leans on a wall: thirteen doors, one of them shut. It says: The sign says open. The door is locked. Penn stands next to it." />
      <div className="k-in pl-words heroI-words" data-penn-stage="">
        <h1 className="k-h1 pl-h">The last marketing team you&rsquo;ll ever hire.</h1>
        <p className="pl-line">We make your posts, articles, films and emails. You say yes.</p>
        <FreeButton />
      </div>
    </Scene>
  );
}
