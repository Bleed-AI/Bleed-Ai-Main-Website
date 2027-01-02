/* eslint-disable @next/next/no-img-element */
import { App, Face, Tick } from "../kit";

/** The large pictures of the tour (?below=2). Each fills the stage and sets its type by the stage's own width. */
export const BigApp = () => <div className="bt bt-app"><p className="u">yourcompany.com<i>Read my website</i></p><div><span>The sentence that loses them</span><s>A leading provider of innovative solutions</s></div><div className="g"><span>Say this first</span><b>We repair cold rooms for restaurants, day and night.</b></div></div>;
export const BigPost = () => <div className="bt bt-post"><p className="o"><Face name="Priya Raman" tone={3} s={54} /><span><b>Priya used your app</b>You get her name, just now</span></p><p><App n="gmail" s={46} /><span><b>Your newsletter</b>“The first sign is ice on the back wall.”</span></p><p className="r"><App n="gcal" s={46} /><span><b>The spring check</b>She picked Thursday, 8:30</span></p></div>;
export const BigAi = () => <div className="bt bt-ai"><p className="q">Who looks after cold rooms in Columbus?</p><ol><li>A rival of yours</li><li>Another rival</li><li className="n"><Tick s={22} />Larkfield</li></ol><p className="a">{(["chatgpt", "claude", "perplexity", "google"] as const).map((x) => <App key={x} n={x} s={38} />)}</p></div>;
const AGE: [string, number][] = [["0 to 5", 3], ["5 to 10", 9], ["10 to 15", 31], ["Over 15", 58]];
/** The chart of the example article. Made-up numbers, and the room says so. */
export const Ages = () => <div className="ages" role="img" aria-label="Example chart: 3, 9, 31 and 58 of 100 cold rooms needed a big repair, by age">{AGE.map(([a, n]) => <p key={a}><b>{n}</b><i style={{ height: `${n * 0.95}%` }} className={n > 20 ? "on" : ""} /><span>{a}</span></p>)}</div>;
export const BigArticle = () => <div className="bt bt-art"><b>How long does a cold room last?</b><p>About 15 years, if somebody looks at the door seals.</p><Ages /></div>;
export const BigPage = () => <div className="bt bt-page"><p><b>Larkfield</b><i />Joy is on call now</p><h4>Cold room down? We pick up at 3 AM.</h4><span>Call me back in 10 minutes</span></div>;
export const BigExtra = () => <div className="bt bt-ex"><p className="t"><Face name="Tom Brandt" tone={4} s={60} /><span><b>Tom Brandt, Kestrel Parts</b>Looked at prices three times</span></p><p><App n="gmail" s={36} />A message you approved goes out</p><p className="r"><App n="gcal" s={36} />Tuesday, 10:00. Booked.</p></div>;
