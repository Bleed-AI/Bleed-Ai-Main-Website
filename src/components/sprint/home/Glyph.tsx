/** What lands on the desk of each job: thirty small pieces of cut paper. Ink, cream, grey and one red each. 60 x 44. */
const K = "#17171A", R = "#C4161C", G = "#B9B09C", W = "#fff", L = "#D9D3C5";
const Lines = ({ x, y, w, n = 3, c = L, gap = 5 }: { x: number; y: number; w: number; n?: number; c?: string; gap?: number }) => (
  <>{Array.from({ length: n }, (_, i) => <rect key={i} x={x} y={y + i * gap} width={i === n - 1 ? w * 0.6 : w} height="2" fill={c} />)}</>
);
const Sheet = ({ x = 16, y = 5, w = 28, h = 36 }: { x?: number; y?: number; w?: number; h?: number }) => <rect x={x} y={y} width={w} height={h} fill={W} stroke={K} strokeOpacity=".14" />;
const Env = ({ x, y, w = 26, h = 18, f = W }: { x: number; y: number; w?: number; h?: number; f?: string }) => (
  <g><rect x={x} y={y} width={w} height={h} fill={f} stroke={K} strokeOpacity=".16" /><path d={`M${x} ${y}l${w / 2} ${h * 0.58}l${w / 2} ${-h * 0.58}`} fill="none" stroke={f === R ? W : K} strokeWidth="1.6" /></g>
);
const Bub = ({ x, y, w, h, f }: { x: number; y: number; w: number; h: number; f: string }) => <path d={`M${x} ${y}h${w}v${h}h${-w + 9}l-6 5v-5h-3Z`} fill={f} stroke={K} strokeOpacity=".12" />;

const ART: Record<string, React.ReactNode> = {
  list: <><Sheet x={12} w={36} />{[10, 18, 26, 34].map((y, i) => <g key={y}><circle cx="18" cy={y + 1} r="2.6" fill={i === 1 ? R : G} /><rect x="24" y={y} width={i === 1 ? 20 : 16} height="2.4" fill={i === 1 ? R : L} /></g>)}</>,
  check: <><Env x={8} y={12} w={30} h={21} /><circle cx="42" cy="28" r="10" fill={R} /><path d="M37 28.5l3.6 3.8L47.4 24" stroke={W} strokeWidth="2.8" fill="none" /></>,
  inbox: <><rect x="10" y="8" width="17" height="30" fill={W} stroke={K} strokeOpacity=".14" /><rect x="33" y="8" width="17" height="30" fill={W} stroke={K} strokeOpacity=".14" /><rect x="13" y="24" width="11" height="11" fill={R} /><rect x="36" y="15" width="11" height="20" fill={R} /><path d="M13 20h11M13 15h11M36 11h11" stroke={L} strokeWidth="1.6" /></>,
  email: <><Sheet x={13} w={34} /><rect x="17" y="10" width="13" height="2.6" fill={K} /><Lines x={17} y={17} w={26} n={3} /><rect x="17" y="33" width="11" height="4" fill={R} /></>,
  test: <><rect x="10" y="22" width="16" height="18" fill={G} /><rect x="34" y="8" width="16" height="32" fill={R} /><path d="M15 35.5L18 27.5L21 35.5M16.2 33H19.8M39.6 27.5V35.5H42.6C45.4 35.5 45.4 31.4 42.6 31.4H39.6M42.4 31.4C44.8 31.4 44.8 27.5 42.4 27.5H39.6" stroke={W} strokeWidth="1.7" fill="none" /></>,
  reply: <><Bub x={7} y={6} w={30} h={13} f={W} /><Bub x={22} y={24} w={31} h={13} f={R} /><Lines x={11} y={10} w={20} n={2} gap={4} /><Lines x={26} y={28} w={21} n={2} gap={4} c="#F0B9BA" /></>,
  follow: <><rect x="10" y="7" width="40" height="33" fill={W} stroke={K} strokeOpacity=".14" /><rect x="10" y="7" width="40" height="8" fill={K} />{[0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) => <rect key={`${r}${c}`} x={14 + c * 7} y={19 + r * 7} width="4.6" height="4.6" fill={r === 1 && c === 3 ? R : r === 0 && c === 1 ? G : "#ECE7DB"} />))}</>,
  meet: <><circle cx="30" cy="23" r="17" fill={W} stroke={K} strokeOpacity=".16" /><path d="M30 12v11l8 5" stroke={K} strokeWidth="2.6" fill="none" strokeLinecap="round" /><circle cx="30" cy="23" r="2.6" fill={R} /></>,
  linkedin: <><rect x="8" y="10" width="44" height="25" fill={W} stroke={K} strokeOpacity=".14" /><circle cx="18" cy="22" r="6" fill={G} /><Lines x={28} y={16} w={18} n={2} /><rect x="28" y="26" width="18" height="6" fill={R} /></>,
  old: <><path d="M12 14h13l3 4h20v22H12Z" fill={G} /><rect x="18" y="8" width="24" height="24" fill={W} stroke={K} strokeOpacity=".12" /><Lines x={22} y={13} w={16} n={2} /><path d="M10 22h40l-3 18H13Z" fill="#CFC6B1" /><rect x="24" y="28" width="12" height="3" fill={R} /></>,
  post: <><Sheet x={11} w={38} /><circle cx="18" cy="12" r="3.6" fill={K} /><rect x="24" y="10" width="16" height="2.4" fill={K} /><Lines x={15} y={19} w={30} n={2} /><rect x="15" y="28" width="30" height="9" fill={R} /></>,
  carousel: <><rect x="6" y="12" width="20" height="24" fill={G} /><rect x="18" y="8" width="24" height="30" fill={W} stroke={K} strokeOpacity=".16" /><rect x="22" y="13" width="16" height="3" fill={R} /><Lines x={22} y={20} w={14} n={3} /><rect x="46" y="12" width="9" height="24" fill={L} /></>,
  schedule: <><rect x="13" y="9" width="34" height="30" fill={W} stroke={K} strokeOpacity=".14" /><rect x="13" y="9" width="34" height="8" fill={R} /><path d="M21 6v6M39 6v6" stroke={K} strokeWidth="2.4" /><path d="M22 27l5.4 5.4L39 21.6" stroke={K} strokeWidth="3" fill="none" /></>,
  script: <><Sheet x={14} w={32} />{[10, 20, 30].map((y, i) => <g key={y}><rect x="18" y={y} width="7" height="2.4" fill={i === 1 ? R : K} /><rect x="22" y={y + 4} width={20 - i * 3} height="2" fill={L} /></g>)}</>,
  animate: <>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${6 + i * 17} 11)`}><rect width="15" height="23" fill={K} /><rect x="2" y="4" width="11" height="15" fill={W} /><circle cx={5 + i * 1.6} cy={14 - i * 3} r="2.6" fill={R} /></g>)}</>,
  sound: <>{[8, 18, 30, 14, 24, 34, 12, 20, 9].map((h, i) => <rect key={i} x={8 + i * 5} y={23 - h / 2} width="3" height={h} fill={i === 5 ? R : K} />)}</>,
  cut: <><rect x="8" y="9" width="17" height="28" fill={R} /><path d="M14 18l7 5l-7 5Z" fill={W} /><rect x="29" y="16" width="24" height="15" fill={K} /><path d="M38 19.6l6 4l-6 4Z" fill={W} /></>,
  research: <><Sheet x={9} w={26} /><Lines x={13} y={11} w={18} n={4} /><circle cx="38" cy="24" r="9" fill="#F4F1EA" stroke={K} strokeWidth="3" /><path d="M44.6 31l7 7.6" stroke={R} strokeWidth="4" strokeLinecap="round" /></>,
  article: <><Sheet x={12} w={36} /><rect x="16" y="9" width="28" height="4" fill={K} /><rect x="16" y="16" width="28" height="8" fill={R} /><Lines x={16} y={28} w={28} n={3} gap={4} /></>,
  chart: <><path d="M10 6v33h41" stroke={K} strokeWidth="2" fill="none" />{[10, 16, 14, 28].map((h, i) => <rect key={i} x={15 + i * 9} y={38 - h} width="6.4" height={h} fill={i === 3 ? R : G} />)}</>,
  fact: <><Sheet x={10} w={30} /><Lines x={14} y={11} w={21} n={5} /><path d="M12 22.4h24" stroke={R} strokeWidth="2.6" /><path d="M44 12l6 6l-9 14l-6 2l0-6Z" fill={R} /></>,
  aicheck: <>{[[8, 5], [32, 5], [8, 25], [32, 25]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width="20" height="15" fill={W} stroke={K} strokeOpacity=".14" /><rect x={x + 3} y={y + 4} width="13" height="2" fill={L} /><rect x={x + 3} y={y + 8.6} width="9" height="2.4" fill={i === 2 ? R : L} /></g>)}</>,
  rival: <><rect x="8" y="24" width="14" height="16" fill={G} /><rect x="23" y="13" width="14" height="27" fill={K} /><rect x="38" y="29" width="14" height="11" fill={R} /><path d="M45 25v-12M40.6 17l4.4-5l4.4 5" stroke={R} strokeWidth="2.4" fill="none" /></>,
  site: <><rect x="8" y="8" width="44" height="30" fill={W} stroke={K} strokeOpacity=".16" /><rect x="8" y="8" width="44" height="6" fill={K} />{[19, 26, 32].map((y, i) => <g key={y}><rect x="20" y={y} width={24 - i * 4} height="2" fill={L} /><rect x="13" y={y - 1.4} width="4.4" height="4.4" fill={i === 1 ? R : G} /></g>)}</>,
  listing: <><path d="M8 40V28h14v12ZM23 40V12h14v28ZM38 40V32h14v8Z" fill={G} /><rect x="23" y="12" width="14" height="28" fill={R} /><path d="M27.4 22.2L30.6 20V31" stroke={W} strokeWidth="2.4" fill="none" /></>,
  chase: <><Sheet x={12} w={26} /><Lines x={16} y={11} w={18} n={4} /><path d="M29 31c5-8 13-8 17-3" stroke={R} strokeWidth="2.6" fill="none" /><path d="M48.6 21.6L47 30l-7.6-3Z" fill={R} /></>,
  page: <><rect x="8" y="5" width="44" height="35" fill={W} stroke={K} strokeOpacity=".16" /><rect x="14" y="11" width="32" height="4.4" fill={K} /><rect x="19" y="18" width="22" height="2" fill={L} /><rect x="21" y="24" width="18" height="7" fill={R} /></>,
  calc: <><rect x="15" y="4" width="30" height="37" fill={K} /><rect x="19" y="8" width="22" height="8" fill="#F4F1EA" />{[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={19 + c * 8} y={20 + r * 6.6} width="6" height="4.6" fill={r === 2 && c === 2 ? R : G} />))}</>,
  guide: <><path d="M30 11C24 7 15 7 9 9v27c6-2 15-2 21 2Z" fill={W} stroke={K} strokeOpacity=".16" /><path d="M30 11c6-4 15-4 21-2v27c-6-2-15-2-21 2Z" fill={W} stroke={K} strokeOpacity=".16" /><path d="M41 7v15l3.6-3l3.6 3V8" fill={R} /><Lines x={13} y={15} w={13} n={3} /></>,
  report: <><Sheet x={12} w={36} /><path d="M17 30l7-7l6 4l12-13" stroke={R} strokeWidth="2.8" fill="none" /><rect x="17" y="35" width="26" height="2" fill={L} /></>,
};
export default function Glyph({ id }: { id: string }) {
  return <svg className="sh-glyph" viewBox="0 0 60 44" aria-hidden="true" focusable="false">{ART[id]}</svg>;
}
