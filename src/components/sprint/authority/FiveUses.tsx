"use client";
import "@/components/paper/moves.css";
import { useSeen } from "./hooks";

const at = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** One sheet with one idea on it. The five things it becomes land under it, one after the other. */
export default function FiveUses() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.4);
  return (
    <div ref={ref} className={`sa-five ${seen ? "on" : ""}`}>
      <div className="sa-idea">
        <p>&ldquo;Ask ChatGPT once and you&apos;ve learned nothing.&rdquo;</p>
        <small>One of our own ideas</small>
      </div>
      <ul className="sa-pieces">
        <li className="p-film mv-lay" style={at(0)}>
          <h3>A film</h3>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/home-tiles/video/same-question-100-poster.jpg" alt="Our film: I asked ChatGPT the same question 100 times" loading="lazy" />
          <p>All 100 answers, on one wall.</p>
        </li>
        <li className="p-you mv-lay" style={at(1)}>
          <h3>A post on your profile</h3>
          <p><b>&ldquo;ChatGPT recommends us&rdquo; can mean it did once.</b></p>
          <p>We sent it one question a hundred times. 33 different agencies came back.</p>
        </li>
        <li className="p-car mv-lay" style={at(2)}>
          <h3>A carousel</h3>
          <div className="sa-mini" aria-hidden="true"><span><b>100</b>times asked</span><span><b>33</b>names came back</span><span><b>15</b>came up only once</span></div>
        </li>
        <li className="p-co mv-lay" style={at(3)}>
          <h3>A post on your company page</h3>
          <p><b>Before you trust a screenshot of an AI answer, ask it twenty times.</b></p>
          <p>Then count the names.</p>
        </li>
        <li className="p-art mv-lay" style={at(4)}>
          <h3>An article on your site</h3>
          <p className="t">Ask ChatGPT Once and You&apos;ve Learned Nothing</p>
          <p>And again as a LinkedIn article draft, ready for your click.</p>
          <a className="pp-link" href="/blog/chatgpt-same-question-different-answers/">Read it</a>
        </li>
      </ul>
    </div>
  );
}
