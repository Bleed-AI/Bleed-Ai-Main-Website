/* eslint-disable @next/next/no-img-element */
import data from "@/components/sprint/ai/askAgain.json";
import { App, Tick, type AppName } from "../kit";

/** The large pictures of the tour (?below=2). Each fills the stage and sets its type by the stage's own width. */
const Q = (data.questions as { text: string; names: { n: string; c: number }[] }[])[0], TOP = [...Q.names].sort((a, b) => b.c - a.c).slice(0, 3);
export const BigCount = () => <div className="bt bt-count"><p className="q">{Q.text}</p>{TOP.map((x) => <p key={x.n}><b>{x.n}</b><i><u style={{ width: `${(x.c / 12) * 100}%` }} /></i><em>{x.c}</em></p>)}<p className="you"><b>You</b><i /><em>?</em></p><small>Named in 12 real answers, December 2026</small></div>;
export const BigWrite = () => <div className="bt bt-write"><p className="miss">Nobody names you here: <b>best IT firm for lawyers?</b></p><div><b>What a law firm should ask an IT company</b><p>Ask how fast they pick up when court starts at nine.</p><table><tbody><tr><td>Picked up in a minute</td><td>6</td></tr><tr><td>Called back that day</td><td>9</td></tr><tr><td>Never called back</td><td>7</td></tr></tbody></table></div><small>Example article, made-up numbers</small></div>;
export const BigFix = () => <div className="bt bt-fix"><s>IT solutions for businesses of all sizes.</s><b>We run IT for law firms of 20 to 150 people in Copenhagen.</b><p><Tick s={26} />Now a machine knows what you do, and for whom</p></div>;
export const BigAsk = () => <div className="bt bt-ask"><p className="m"><App n="gmail" s={34} /><span><b>To Karen, who runs the list</b>Nobody on it works only with law firms. We do. Would you add us?</span></p><ol><li>A rival</li><li>Another rival</li><li className="you"><Tick s={22} />You</li></ol><p className="a">{(["chatgpt", "claude", "perplexity", "google"] as AppName[]).map((x) => <App key={x} n={x} s={34} />)}<span>read that list</span></p></div>;
