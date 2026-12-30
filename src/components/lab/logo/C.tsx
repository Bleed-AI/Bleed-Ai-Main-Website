import Show from "./Show";
import { Bee, Tile } from "./marks";
/** The drop is the b. One shape: the drop from the old logo, its back straightened, and the last dot of the circuit is the hole of the letter. It starts the name, so there is no picture beside the name any more. */
const Lock = ({ h, dark }: { h: number; dark?: boolean }) => <span role="img" aria-label="BleedAI" className={`logo-lock ${dark ? "is-dark" : ""}`} style={{ fontSize: h * 1.02, alignItems: "baseline", gap: h * 0.075 }}><span aria-hidden="true" style={{ display: "inline-flex", marginBottom: h * -0.014 }}><Bee size={h * 0.96} /></span><span aria-hidden="true">leedAI</span></span>;
export default function LogoC() { return <Show name="the drop is the b" lock={(h, d) => <Lock h={h} dark={d} />} icon={(n) => (n < 20 ? <Bee size={n} /> : <Tile size={n}><Bee size={n * 0.62} /></Tile>)} />; }
