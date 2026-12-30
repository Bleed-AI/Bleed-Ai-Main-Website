import Show from "./Show";
import { Drop, Tile } from "./marks";
/** The same drop, drawn flat, beside the site's own letter. */
const Lock = ({ h, dark }: { h: number; dark?: boolean }) => <span className={`logo-lock ${dark ? "is-dark" : ""}`} style={{ fontSize: h * 0.86, gap: h * 0.27 }}><Drop size={h * 1.08} />BleedAI</span>;
export default function LogoA() { return <Show name="the same drop, flat" lock={(h, d) => <Lock h={h} dark={d} />} icon={(n) => (n < 20 ? <Drop size={n} /> : <Tile size={n}><Drop size={n * 0.66} /></Tile>)} />; }
