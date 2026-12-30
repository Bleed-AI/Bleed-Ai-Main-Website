import type { Mail } from "../exhibits/data";
/** The thread on the first screens. EXAMPLE, made up. A carton maker writes to a coffee roaster: anybody gets it in one read, and nobody
 *  takes us for a carton maker. Not a client's trade. */
const TOM = { from: "Tom Halden", addr: "tom@haldencartons.com", tone: "#1F4E5F" }, INES = { from: "Ines Duarte", addr: "ines@northquayroasters.com", tone: "#8A4B2A" };
export const BOX_SUBJECT = "the new bag, the old box";
export const BOX_THREAD: Mail[] = [
  { ...TOM, to: "ines", when: "Tue, Jan 12, 9:04 AM", body: ["Ines, your new coffee bag is taller than the old one, and the shipping box isn't. Four reviews since October mention crushed corners. We cut boxes to size in small runs. Want one sample made for the new bag?"] },
  { ...INES, to: "tom", when: "Tue, Jan 12, 11:26 AM", body: ["Ha, you noticed. Yes, send one. What would 500 cost?"] },
  { ...TOM, to: "ines", when: "Tue, Jan 12, 11:41 AM", body: ["Hi Ines, about $1.10 a box at 500. Your sample is cut tomorrow, so try it first and order later. Thursday at 2:30 to go over sizes?"], invite: { month: "Jan", day: "14", title: "Ines and Tom: box sizes", when: "Thu, Jan 14, 2:30 to 2:50 PM", state: "Ines accepted" } },
];
