"use client";
import type { CSSProperties } from "react";
import { App } from "../kit";
import { Clip, Post, Wave, Who } from "./bits";
import { IMG } from "./paths";

/* The large pictures of the tour below the opening (kit: OneLook, ?below=2). About 620 by 480, on a phone 340 by 300. Real posts, film, comment and counts of ours. */
export const BigTalk = () => (
  <div className="rt-talk">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/images/taha-headshot.jpg" width={120} height={120} alt="" /><Wave on n={30} />
    <p>“So this customer calls me on a Sunday…”</p><span><i />12 of 30 minutes</span>
  </div>
);
export const BigPost = () => <div className="rt-post"><Post when="8 December" img="bumping" acts={false}><p><b>“Just bumping this to the top of your inbox.”</b></p><p className="rt-more">Penn is not allowed to send that. It’s checked in code before anything goes out.</p></Post></div>;
export const BigFilm = () => <div className="rt-film"><Clip className="is-w" src={`${IMG}/open-wide.mp4`} poster={`${IMG}/open-wide.webp`} w={1280} h={720} label="Our film Let’s circle back" /></div>;
export const BigComment = () => (
  <div className="rt-com">
    <p><App n="linkedin" s={24} />Under a ranking of 100 sales tools</p>
    <div><Who when="29 December" s={44} /><p>We looked for a decision maker at the same 60 companies in three people databases. The best one found 40, all three together got to 47.</p></div>
    <div className="is-back"><b>The author wrote back</b><p>“40 to 47 on the same list, i’d bump it up too.”</p></div>
  </div>
);
export const BigFound = () => <div className="rt-found"><b>1st</b><p>for one search on a software marketplace. Five days earlier this client’s page wasn’t in the first 72.</p><div>{Array.from({ length: 48 }, (_, k) => <i key={k} />)}<u /></div></div>;
export const BigStudy = () => <div className="rt-study"><p>We asked AI which agency to hire, 400 times.</p><div>{Array.from({ length: 400 }, (_, k) => <i key={k} className={k < 65 ? "on" : ""} style={k < 65 ? { "--k": k } as CSSProperties : undefined} />)}</div><p>The most named one: <b>65</b></p></div>;
