"use client";
import { css, FreeButton, Scene } from "../kit/kit";
import { AiAnswer } from "../exhibits";
import Rate from "./Rate";
import "./hero.css";
import "./C.css";

/** C. The answer: what a buyer really gets when they ask ChatGPT. Three names, one line at a time. Real, asked on 20 December 2026. */
export default function HeroC() {
  return (
    <Scene className="hx heroC" label="First screen" at={0}>
      <i className="k-red k-slide" style={css({ "--from": "220px" })} />
      <div className="k-in heroC-in">
        <div className="heroC-say">
          <h1 className="k-h1 heroC-h">Be the <br />name they <br />bring up.</h1>
          <p className="hx-lead">When buyers ask who to hire, we work on making it you.</p>
          <FreeButton /><Rate />
        </div>
        <div className="heroC-side">
          <div className="k-lay" style={css({ "--i": 2 })}><AiAnswer big short play open={null} close="" /></div>
        </div>
      </div>
      <p className="heroC-cap hx-cap"><b>One question, three names.</b> A real ChatGPT answer through OpenAI&rsquo;s API, 20&nbsp;December 2026, shortened. None of them is our client.</p>
    </Scene>
  );
}
