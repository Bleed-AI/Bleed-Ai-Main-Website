import { THREE, RoundedBoxGeometry, mat, shoot, camera } from "/lib2.js";
const SETS = {
  light: { wall: "#fbfbfa", board: "#fbfaf8", tones: ["#e4e0d8", "#d8d3c9", "#eeebe5", "#cbc5b9", "#e0dbd2", "#d2ccc0", "#f1efea", "#dad5cb"], pick: "#d01a20", page: "#fffdf8" },
  red: { wall: "#d2262c", board: "#d62a30", tones: ["#b01118", "#a30f16", "#c4161d", "#970d13", "#b81319", "#a81017", "#cc1a21", "#9d0e14"], pick: "#fffdf9", page: "#e9d6cf" },
};
function cloth(seed) { const c = document.createElement("canvas"); c.width = c.height = 512; const x = c.getContext("2d"); let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; x.fillStyle = "#808080"; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 512; i += 2) { x.fillStyle = `rgba(${r() > .5 ? "255,255,255" : "0,0,0"},${r() * .22})`; x.fillRect(i, 0, 1.4, 512); x.fillStyle = `rgba(${r() > .5 ? "255,255,255" : "0,0,0"},${r() * .22})`; x.fillRect(0, i, 512, 1.4); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); t.anisotropy = 8; return t; }
export default async function ({ w, h, samples, opt }) {
  const s = new THREE.Scene(), P = SETS[opt.set ?? "light"], n = opt.n ?? 36; let seed = opt.seed ?? 11; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647, bump = cloth(5);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(160, 90), mat(P.wall, 1)); wall.position.z = -1.5; wall.receiveShadow = true; s.add(wall);
  const board = new THREE.Mesh(new RoundedBoxGeometry(160, 0.62, 5.6, 4, 0.05), mat(P.board, 0.85)); board.position.set(0, -0.31, 1.3); board.receiveShadow = board.castShadow = true; s.add(board);
  const reds = []; const RED = new Set(opt.pick ?? [8, 19, 28]); let x = 0; const all = [];
  for (let i = 0; i < n; i++) { const red = RED.has(i), a = r(), b = r(), c = r(), e = r(), f = r(), d = red ? 0.7 : 0.3 + a * a * 0.5, H = red ? 4.15 : 2.75 + b * 0.95, D = red ? 2.4 : 2.05 + c * 0.35; all.push({ x: x + d / 2, d, H, D, red, z: e, c: red ? P.pick : P.tones[Math.floor(f * P.tones.length)] }); x += d + 0.016; }
  for (const b of all) {
    const g = new THREE.Group(), cover = mat(b.c, b.red ? 0.72 : 0.94, { bumpMap: bump, bumpScale: 0.6 }), page = mat(P.page, 1), t = 0.045, put = (m, X, Y, Z) => { m.position.set(X, Y, Z); m.castShadow = m.receiveShadow = true; g.add(m); };
    for (const k of [-1, 1]) put(new THREE.Mesh(new RoundedBoxGeometry(t, b.H, b.D, 2, 0.015), cover), k * (b.d / 2 - t / 2), b.H / 2, 0);
    const sp = new THREE.Mesh(new THREE.CylinderGeometry(b.d / 2, b.d / 2, b.H, 40, 1, false, -Math.PI / 2, Math.PI), cover); sp.scale.z = Math.min(0.42, 0.13 / b.d + 0.12); put(sp, 0, b.H / 2, b.D / 2 - 0.02);
    put(new THREE.Mesh(new THREE.BoxGeometry(b.d - t * 2, b.H - 0.16, b.D - 0.1), page), 0, b.H / 2, -0.03);
    g.position.set(b.x - x / 2, 0, b.red ? (opt.out ?? 1.15) : (b.z - 0.5) * 0.14); s.add(g); if (b.red) reds.push(g);
  }
  const cam = camera(opt.fov ?? 17, w, h, opt.cam ?? [-3.2, 4.2, 26], opt.look ?? [0, 1.9, 0]);
  return shoot({ scene: s, w, h, samples, cam, key: { pos: opt.key ?? [-16, 13, 15], size: opt.size ?? 7, k: opt.k ?? 2.1, color: "#fff4e8" }, dome: opt.dome ?? 1.6, ambient: opt.amb ?? 0.5, box: 13, centre: [0, 1.5, 0], exposure: opt.ex ?? 1.25, lens: opt.lens ?? 0, frames: opt.frames, onFrame: opt.frames ? (_, i) => reds.forEach((g, k) => { const u = Math.max(0, Math.min(1, (i / 30 - 0.25 - k * 0.22) / 1.25)); g.position.z = 0.02 + ((opt.out ?? 1.15) - 0.02) * (1 - Math.pow(1 - u, 4)); }) : null });
}
