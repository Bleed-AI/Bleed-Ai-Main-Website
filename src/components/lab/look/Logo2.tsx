import { Bee } from "../logo/marks";
/** Logo C (the drop is the b) for the menu and the footer of the second look. Same proportions as logo/C.tsx. Shown only under html[data-look="2"] (paper.css). */
export default function Logo2({ h = 27 }: { h?: number }) {
  return <span className="look2-only" aria-hidden="true" style={{ fontSize: h * 1.02, gap: h * 0.075 }}><span style={{ display: "inline-flex", marginBottom: h * -0.014 }}><Bee size={h * 0.96} /></span><span>leedAI</span></span>;
}
