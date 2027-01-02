import { PaperShell } from "@/components/paper";
import { START } from "../offers";
import { FreeEnd, Openings } from "../kit";
import { HeroDesk, HeroFive } from "./heroes";
import { Bin, Hands, Story, Talk, Team } from "./rooms";
import { face, FIVE } from "./people";
import "./about.css";

/** /about/, the rebuild of 2 January 2027 (Taha's notes, campaign-master sprint-2027-01/PAGE-SECTIONS.md version 3, DECISIONS S107). The page before it: /before/about/. */
export default function About() {
  return (
    <PaperShell className="rb rb-about">
      <header><Openings items={[{ name: "All five", node: <HeroFive /> }, { name: "Taha’s desk", node: <HeroDesk /> }]} /></header>
      <Team />
      <Story />
      <Hands />
      <Bin />
      <Talk />
      <FreeEnd title="Let us make you something first." sub="One finished piece of work, free. Then decide if you like us." button={START.any.label} href={START.any.href} quiet="No card. If we’re not the right team for you, we’ll say so."
        art={<div className="at-pile"><ul>{FIVE.map((p) => (
          // eslint-disable-next-line @next/next/no-img-element
          <li key={p.id}><img src={face(p.id)} width={120} height={120} alt="" loading="lazy" />{p.first}{p.agent && <> (agent)</>}</li>))}</ul><p>Three people. The two agents are software.</p></div>} />
    </PaperShell>
  );
}
