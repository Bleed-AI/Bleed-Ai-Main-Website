"use client";
import { css, Film, FreeButton, Scene } from "../kit/kit";
import { ArticlePage, EmailThread, LinkedInPost } from "../exhibits";
import { SHORT_THREAD } from "./thread";
import Rate from "./Rate";
import "./hero.css";
import "./D.css";

/** D. The poster: the whole screen is the red sheet. Our line as large as it goes, four finished pieces standing along the bottom edge. */
export default function HeroD() {
  return (
    <Scene room="redroom" className="hx heroD" label="First screen" at={0}>
      <div className="k-in heroD-top">
        <h1 className="k-h1 heroD-h">The last marketing team you&rsquo;ll ever hire.</h1>
        <div className="heroD-do"><FreeButton kind="is-white" /><Rate /></div>
      </div>
      <div className="heroD-row" role="group" aria-label="Four finished pieces: a film, an email and its reply, a post, an article">
        <div className="k-lay heroD-film" style={css({ "--i": 0 })}><div className="k-win"><Film src="/images/lab-hero/ovens-tall" label="A frame of our film Just say ovens" /></div></div>
        <div className="k-lay heroD-mail" style={css({ "--i": 1 })}><EmailThread messages={SHORT_THREAD.slice(1)} tools={false} end={false} /></div>
        <div className="k-lay heroD-post" style={css({ "--i": 2 })}><LinkedInPost /></div>
        <div className="k-lay heroD-art" style={css({ "--i": 3 })}><ArticlePage /></div>
      </div>
    </Scene>
  );
}
