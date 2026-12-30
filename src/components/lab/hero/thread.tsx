import { DANA, DANA_THREAD, LEO, type Mail } from "../exhibits/data";
/** The Dana thread, said shorter, so the whole story stands above the fold. Same facts, same example. */
export const SHORT_THREAD: Mail[] = [
  DANA_THREAD[0],
  { ...DANA, to: "leo", when: "Tue, Jan 12, 11:26 AM", body: ["Sure, send it. How fast could you fill the first twelve? Thursday after 2 works."] },
  { ...LEO, to: "dana", when: "Tue, Jan 12, 11:41 AM", body: [<>Hi Dana, here&apos;s the plan, week by week: <u style={{ color: "#1155CC" }}>harrowlanestaffing.com/grove-city</u>. Twelve people inside two weeks, nights first. Thursday at 2:30 then.</>], invite: DANA_THREAD[2].invite },
];
