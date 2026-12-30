import Show from "./Show";
import { Tile } from "./marks";
/** The letter alone. The only colour is the red of the square it becomes in a browser tab. */
const Lock = ({ h, dark }: { h: number; dark?: boolean }) => <span className={`logo-lock ${dark ? "is-dark" : ""}`} style={{ fontSize: h, fontWeight: 800, letterSpacing: "-.06em" }}>BleedAI</span>;
export default function LogoB() { return <Show name="the letter alone" lock={(h, d) => <Lock h={h} dark={d} />} icon={(n) => <Tile size={n}><b style={{ fontSize: n * 0.72, lineHeight: 1, fontWeight: 800, letterSpacing: 0 }}>B</b></Tile>} />; }
