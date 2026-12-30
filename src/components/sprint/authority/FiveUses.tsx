"use client";
import { useSeen } from "./hooks";

/** One sheet of paper with one idea on it. The scissors cross it and it comes apart into the five things it becomes. */
export default function FiveUses() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.4);
  return (
    <div ref={ref} className={`sa-five ${seen ? "is-cut" : ""}`}>
      <div className="sa-idea">
        <p>&ldquo;Ask ChatGPT once and you&apos;ve learned nothing.&rdquo;</p>
        <small>One of our own ideas, December</small>
      </div>
      <div className="sa-scis" aria-hidden="true">
        {/* eslint-disable @next/next/no-img-element */}
        <img className="u" src="/images/paper/scissor-under.webp" alt="" width={420} height={322} loading="lazy" />
        <img className="t" src="/images/paper/scissor-top.webp" alt="" width={420} height={322} loading="lazy" />
      </div>
      <ul className="sa-pieces">
        <li className="p-film">
          <h3>A film</h3>
          <img src="/images/home-tiles/video/same-question-100-poster.jpg" alt="Our film: I asked ChatGPT the same question 100 times" loading="lazy" />
          <p>All 100 answers go up on a wall, one slip each.</p>
          {/* eslint-enable @next/next/no-img-element */}
        </li>
        <li className="p-you">
          <h3>A post on your profile</h3>
          <p><b>&ldquo;ChatGPT recommends us&rdquo; can mean it did once.</b></p>
          <p>We sent it one question a hundred times, word for word. 33 different agencies came back.</p>
        </li>
        <li className="p-car">
          <h3>A carousel</h3>
          <div className="sa-mini" aria-hidden="true"><span><b>100</b>times asked</span><span><b>33</b>names came back</span><span><b>15</b>came up only once</span></div>
        </li>
        <li className="p-co">
          <h3>A post on your company page</h3>
          <p><b>Before you trust a screenshot of an AI answer, ask it twenty times.</b></p>
          <p>Then count the names.</p>
        </li>
        <li className="p-art">
          <h3>An article on your site</h3>
          <p className="t">Ask ChatGPT Once and You&apos;ve Learned Nothing</p>
          <p>It also comes back as a LinkedIn article draft, ready for your click.</p>
          <a className="pp-link" href="/blog/chatgpt-same-question-different-answers/">Read it</a>
        </li>
      </ul>
    </div>
  );
}
