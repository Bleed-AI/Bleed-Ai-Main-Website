/** The pieces only this section shows, so nobody meets the first screen's email and post twice.
 *  THREAD: EXAMPLE. A firm that repairs loading dock doors writes to a furniture wholesaler. Made-up people and companies; no client works in either trade.
 *  FilmPost: REAL. Taha's post of 28 December 2026 with its film, first lines word for word (content_pieces, "let's circle back after Easter", campaign-master content/posts/2027-01-25-circle-back-film). */
import { LinkedInPost } from "../exhibits";
import type { Mail } from "../exhibits/data";
import { Film } from "../kit/kit";

const OWEN = { from: "Owen Tarrant", addr: "owen@ridgelinedock.com", tone: "#3F4A5A" };
export const RUTH = { from: "Ruth Kessler", addr: "ruth@aldermoorfurniture.com", tone: "#6B4E71" };
export const SUBJECT = "dock 4, Columbus";
export const THREAD: Mail[] = [
  { ...OWEN, to: "ruth", when: "Tue, 8:12 AM", body: ["Ruth,", "I read the driver reviews of your Columbus warehouse. Six of them since October say the same thing: dock 4 is down again.", "We fix dock doors and nothing else. Want to see what a year of looking after all eleven would cost?", "Owen, Ridgeline Dock"] },
  { ...RUTH, to: "owen", when: "Tue, 8:47 AM", body: ["Ha. The drivers told you before they told me.", "Yes, send it. And what’s wrong with 4, any idea?"] },
  { ...OWEN, to: "ruth", when: "Tue, 8:59 AM", body: ["Ruth, here it is, door by door, parts included.", "On 4, going by what the drivers write, I’d look at the bottom sensor before the motor. It’s the cheap one. Page 2 shows how to check it in five minutes.", "Owen"], file: { name: "Eleven doors, one year.pdf", size: "2 pages" } },
];
export const FilmPost = () => (
  <LinkedInPost when="28 Dec" text={["Phil sends Nadia a proposal in March. She doesn’t want it, but he’s so nice.", "So she writes “love this, let’s circle back after Easter”."]} media={<div className="ways-film"><Film src="/images/lab/wall/l-circle-back" label="Our film: two nice people, nobody can say no" /></div>} />
);
