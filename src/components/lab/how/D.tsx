import { Scene, css } from "../kit/kit";
import { FREE_BUILD } from "@/lib/offer";
import { freeBuildHref } from "@/lib/free-build";
import { EmailThread, type Mail } from "../exhibits";
import "./D.css";

/** The whole thing is four emails. An example thread: asked, answered, delivered, priced. Prices from plans.ts, the promise about time from lib/free-build. */
const TAHA = { from: "Taha Anwar", photo: "/images/taha-headshot.jpg", to: "megan" }, MEGAN = { from: "Megan Cole", addr: "megan@rotafield.example", tone: "#1F4E5F", to: "taha" };
const THREAD: Mail[] = [
  { ...MEGAN, when: "Mon, 10:12 AM", body: ["Could you do the article? We sell shift planning software."] },
  { ...TAHA, when: "Tue, 9:40 AM", body: ["On it. We read your site. Your buyers keep asking one thing nobody answers well, so that's the one we'll write."] },
  { ...TAHA, when: "when it's finished", body: ["Here it is. Publish it, change it, or leave it. It's yours either way.", <span key="f" className="howD-file"><b>How do you plan shifts across two warehouses?</b><small>Finished article, ready for your site</small></span>] },
  { ...MEGAN, when: "whenever you like", body: ["This is good. What would a month of you cost?"] },
];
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
          <div className="k-lay howD-win">
            <EmailThread subject="One article, please" messages={THREAD} end={false} tools={false} />
            <div className="howD-ans"><b className="k-line" style={css({ "--i": 0.3 })}>$2,500 a month.</b><p className="k-line" style={css({ "--i": 1 })}>That&apos;s Launch: one goal pushed properly, unlimited posts (up to 5 a week), unlimited articles (up to 1 a week), and every email reply answered. Stop any month. <a className="k-link" href="/pricing/">See all three plans</a></p></div>
          </div>
        </div>
      </div>
    </Scene>
  );
}
