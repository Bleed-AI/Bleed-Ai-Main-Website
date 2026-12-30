/** The drop, redrawn. Outlines measured on public/favicon.svg: a teardrop, a gap, and the crescent it sits in. One flat colour, no texture. */
type P = { size?: number; className?: string; title?: string };
const svg = (vb: string, w: number, h: number) => ({ size = 40, className, title }: P, kids: React.ReactNode) => (
  <svg className={className} viewBox={vb} width={(size * w) / h} height={size} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>{kids}</svg>
);
const drop = svg("34 0 282 409", 282, 409), bee = svg("0 0 84 132", 84, 132);
/** A: the same drop in its crescent. */
export const Drop = (p: P) => drop(p, <>
  <path fill="#C4161C" d="M175 0C186 44 202 72 222 105C252 152 295 196 295 247A120 120 0 0 1 55 247C55 196 98 152 128 105C148 72 164 44 175 0Z" />
  <path fill="#C4161C" d="M71.900 171.800A141 141 0 1 0 278.100 171.800A130 130 0 1 1 71.900 171.800Z" />
</>);
/** C: the drop is the letter b. Straight back, round belly, and the one dot left from the old circuit is the hole of the letter. */
export const Bee = (p: P) => bee(p, <path fill="#C4161C" fillRule="evenodd" d="M0 0C5 23 24 37 45 48C68 59 84 71 84 90A42 42 0 0 1 0 90ZM42 73.500A16.500 16.500 0 1 0 42 106.500A16.500 16.500 0 1 0 42 73.500Z" />);
/** On a red tile: what a browser tab, a phone and a LinkedIn page show. */
export const Tile = ({ size = 32, children }: { size?: number; children: React.ReactNode }) => <span className="logo-tile" style={{ width: size, height: size, borderRadius: size * 0.22 }}>{children}</span>;
