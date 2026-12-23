import { ReachedBy } from "./Door";
import type { Route, Stop } from "./industry";
import c from "./ReturnTrip.module.css";

/** One truck. Full it carries a solid trailer, empty only the outline of one. */
const Truck = ({ x, y, full, back }: { x: number; y: number; full?: boolean; back?: boolean }) => (
  <g transform={`translate(${x} ${y})${back ? " scale(-1 1)" : ""}`}>
    <path className={full ? c.full : c.empty} d="M0 -46 92 -47 92.500 -9 0.500 -8.500Z" />
    <path className={c.cab} d="M97 -36 113 -36.500 124 -23 124.500 -8.500 97 -8Z" />
    <circle className={c.wheel} cx="20" cy="-5" r="7.500" /><circle className={c.wheel} cx="38" cy="-5" r="7.500" /><circle className={c.wheel} cx="110" cy="-5" r="7.500" />
  </g>
);

/** The road there and back: full trucks going out, empty ones coming home, and the three people along it we'd write to. */
export default function ReturnTrip({ route, stops }: { route: Route; stops: Stop[] }) {
  return (
    <div className={`${c.trip} rv`}>
      <div className={c.map}>
        <p className={c.city}>{route.from}</p>
        <svg viewBox="0 0 1000 214" aria-hidden="true" focusable="false">
          <path className={c.road} d="M6 82C240 78 520 85 986 80M970 68 988 80 971 93" />
          <g className={c.out}><Truck x={90} y={74} full /><Truck x={410} y={76} full /><Truck x={730} y={74} full /></g>
          <path className={c.roadBack} d="M994 190C700 186 420 193 14 188" /><path className={c.road} d="M30 176 12 188 29 201" />
          <g className={c.home}><Truck x={900} y={182} back /><Truck x={580} y={184} back /><Truck x={260} y={182} back /></g>
        </svg>
        <p className={`${c.city} ${c.far}`}>{route.to}</p>
      </div>
      <p className={c.cap}><span><i className={c.boxFull} aria-hidden="true" />{route.out}</span><span><i className={c.boxEmpty} aria-hidden="true" />{route.back}</span></p>
      <ol className={c.stops}>
        {stops.map((s) => (
          <li key={s.who}>
            <h3>{s.who}</h3>
            <p>{s.text}</p>
            <p className={c.to}>To: {s.to}</p>
            <ReachedBy by={s.by} />
          </li>
        ))}
      </ol>
    </div>
  );
}
