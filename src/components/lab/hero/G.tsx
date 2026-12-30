"use client";
import { FreeButton, Scene } from "../kit/kit";
import Plate from "./Plate";
import "./plate.css";
import "./G.css";

/** G. The shelf. The picture of our own article ("ChatGPT Pulls Up 36 Pages and Shows You 3"), built and lit like a photograph: 36 books, three
 *  come forward. Taha, 30 Dec 2026, on F: "so much text ... on my face". So: one picture, one sentence, one button. */
export default function HeroG() {
  return (
    <Scene className="pl heroG" label="First screen" at={0}>
      <Plate src="/images/lab-hero/shelf" alt="A long shelf of books, as red as the wall behind them. Three white ones stand forward." />
      <div className="k-in pl-words heroG-words" data-penn-stage="">
        <h1 className="k-h1 pl-h">The last marketing <br />team you&rsquo;ll ever hire.</h1>
        <div><p className="pl-line">We make your posts, articles, films and emails, so buyers know your name.</p><FreeButton kind="is-white" /></div>
      </div>
      <a className="heroG-cap" href="/blog/what-sources-does-chatgpt-use"><span>ChatGPT pulls up 36 pages and shows you 3.</span> Our article</a>
    </Scene>
  );
}
