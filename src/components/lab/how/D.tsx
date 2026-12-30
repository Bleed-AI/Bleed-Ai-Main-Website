import { Scene, css } from "../kit/kit";
import { FREE_BUILD } from "@/lib/offer";
import { freeBuildHref } from "@/lib/free-build";
import "./D.css";
/* eslint-disable @next/next/no-img-element */

/** The whole thing is four emails. An example thread: asked, answered, delivered, priced. Prices from plans.ts, the promise about time from lib/free-build. */
const T = "/images/taha-headshot.jpg";
export default function HowD() {
  return (
    <Scene label="How it starts, in four emails" className="howD" at={0.3}>
      <div className="k-in howD-in">
        <div className="howD-l">
          <h2 className="k-h2">You&apos;re four emails from knowing.</h2>
          <p className="k-p">No call, no card, no deck. You ask for one thing, you get it finished, and only then does anybody talk about money.</p>
          <a className="k-btn" href={freeBuildHref()} data-penn-cta="">{FREE_BUILD.label}</a>
          <p className="k-cap">You fill in your website and what you want. That&apos;s email one.</p>
        </div>
        <div className="howD-r">
          <span className="k-red k-slide howD-red" aria-hidden="true" />
          <div className="k-win k-lay howD-win">
            <p className="howD-sub"><b>One article, please</b><span>Example</span></p>
            <ol>
              <li className="k-line" style={css({ "--i": -0.8 })}><i className="howD-av">M</i><div><p className="howD-h"><b>Megan</b><span>Monday, 10:12</span></p><p>Could you do the article? We sell shift planning software. rotafield.example</p></div></li>
              <li className="k-line" style={css({ "--i": 0.2 })}><img src={T} alt="" width={44} height={44} /><div><p className="howD-h"><b>Taha, BleedAI</b><span>Tuesday, 9:40</span></p><p>On it. We read your site. Your buyers ask one thing nobody answers well, so that&apos;s the one we&apos;ll write.</p></div></li>
              <li className="k-line" style={css({ "--i": 1.2 })}><img src={T} alt="" width={44} height={44} /><div><p className="howD-h"><b>Taha, BleedAI</b><span>When it&apos;s finished</span></p><p>Here it is. Publish it, change it, or leave it. It&apos;s yours either way.</p>
                <div className="howD-file"><p>How do you plan shifts across two warehouses?</p><span>Finished article, ready for your site</span></div></div></li>
              <li className="k-line" style={css({ "--i": 2.2 })}><i className="howD-av">M</i><div><p className="howD-h"><b>Megan</b><span>Whenever you like</span></p><p>This is good. What would a month of you cost?</p></div></li>
            </ol>
            <div className="howD-ans k-line" style={css({ "--i": 3 })}><b>$2,500 a month.</b><p>That&apos;s Launch: one goal pushed properly, unlimited posts (up to 5 a week), unlimited articles (up to 1 a week), and every email reply answered. Stop any month. <a className="k-link" href="/pricing/">See all three plans</a></p></div>
          </div>
        </div>
      </div>
    </Scene>
  );
}
