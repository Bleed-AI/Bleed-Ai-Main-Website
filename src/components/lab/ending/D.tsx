import { css, Film, FreeButton, Scene } from "../kit/kit";
import { ArticlePage, LinkedInPost } from "../exhibits";
import "./D.css";

/** YOURS IS NEXT. Finished work across the table and, in front, one sheet with nothing on it yet. Real pieces: our article, Taha's post of 24 Dec 2026, a published film. */
export default function EndingD() {
  return (
    <Scene className="endD" label="Get your first build free">
      <div className="k-in endD-head"><h2 className="k-h1">Yours could be next.</h2></div>
      <div className="endD-table">
        <div className="endD-p is-post k-lay" style={css({ "--i": 0 })} aria-hidden="true"><LinkedInPost /></div>
        <div className="endD-p is-film k-lay" style={css({ "--i": 1 })} aria-hidden="true"><Film src="/images/lab-media/circle-back" label="Let's circle back" /></div>
        <div className="endD-p is-art k-lay" style={css({ "--i": 2 })} aria-hidden="true"><ArticlePage /></div>
        <span className="k-red k-slide" aria-hidden="true" />
        <div className="k-sheet endD-blank k-lay" style={css({ "--i": 5 })}>
          <p className="endD-for">Made for <b>your company</b></p>
          <div><p className="endD-line">This one&apos;s empty because we haven&apos;t met yet.</p><FreeButton /><p className="k-cap">No card, no call needed.</p></div>
        </div>
      </div>
    </Scene>
  );
}
