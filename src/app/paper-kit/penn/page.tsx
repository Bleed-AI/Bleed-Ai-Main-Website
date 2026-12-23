import { generateMetadata as meta } from "@/lib/seo";
import PennFace, { type Mood } from "@/components/penn/PennFace";
import "@/app/home-light.css";
import "@/app/paper.css";
import "@/components/penn/penn.css";
export const metadata = meta({ title: "Penn moods", description: "Working page.", path: "/paper-kit/penn/", noindex: true });
const M: Mood[] = ["calm", "waving", "thinking", "reading", "happy", "proud", "celebrating", "sleeping"];
export default function P() {
  return <main style={{ display: "grid", gridTemplateColumns: "repeat(4, 230px)", gap: 40, padding: 40 }}>{M.map((m) => <figure key={m} style={{ width: 190 }}><PennFace mood={m} /><figcaption>{m}</figcaption></figure>)}</main>;
}
