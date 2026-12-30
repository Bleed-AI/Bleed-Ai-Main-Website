import { THREE, RoundedBoxGeometry, mat, tex, shoot, camera } from "/lib2.js";
import { PennRig, FACES } from "/rig.js";
/** One finished piece, printed big and leaned on a wall. Penn stands next to it. */
export default async function ({ w, h, samples, opt }) {
  const s = new THREE.Scene(), deg = THREE.MathUtils.degToRad, col = opt.wall ?? "#fbfbfa";
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(200, 120), mat(col, 1)); wall.position.z = 0; wall.receiveShadow = true; s.add(wall);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 60), mat(opt.floor ?? col, 0.95)); floor.rotation.x = -Math.PI / 2; floor.position.z = 30; floor.receiveShadow = true; s.add(floor);
  const t = await tex(opt.src), W = opt.W ?? 8, H = (W * t.image.height) / t.image.width, lean = deg(opt.lean ?? 7), g = new THREE.Group(), B = opt.border ?? 0.34, D = 0.22;
  const add = (m, x, y, z) => { m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; g.add(m); return m; }, full = H + B * 2, wide = W + B * 2, fr = mat(opt.frame ?? "#17120f", 0.5), th = 0.1;
  add(new THREE.Mesh(new THREE.BoxGeometry(wide, full, 0.06), mat("#ffffff", 1)), 0, full / 2, 0.03); add(new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 })), 0, full / 2, 0.065);
  for (const k of [-1, 1]) { add(new THREE.Mesh(new RoundedBoxGeometry(th, full + th * 2, D, 3, 0.02), fr), k * (wide / 2 + th / 2), full / 2, D / 2); add(new THREE.Mesh(new RoundedBoxGeometry(wide + th * 2, th, D, 3, 0.02), fr), 0, k < 0 ? -th / 2 : full + th / 2, D / 2); }
  const o = new THREE.Group(); o.add(g); g.position.y = th; o.rotation.x = -lean; o.position.set(opt.x ?? 0, 0, (full + th * 2) * Math.sin(lean) + 0.02); s.add(o);
  // Penn
  const cv = document.createElement("canvas"); cv.width = 64; cv.height = 64; const R = new PennRig(cv, { still: true }); const mood = opt.mood ?? "happy"; Object.assign(FACES[mood], opt.face ?? {}); R.mood = mood; R.settle(); const p = R.all; p.removeFromParent();
  if (opt.point !== undefined) { R.point(opt.point); R.aimOn.x = 1; R.aim.x = opt.point; R.apply(0); }
  p.traverse((m) => { if (m.isMesh) { m.castShadow = m.receiveShadow = !m.material.transparent; if (m.material.map) m.material.map.needsUpdate = true; } });
  const P = new THREE.Group(), k = opt.pk ?? 1.25; P.add(p); P.scale.setScalar(k); P.rotation.y = deg(opt.turn ?? -14); P.position.set(opt.px ?? 5.2, 0.795 * k, opt.pz ?? 2.4); s.add(P);
  const cam = camera(opt.fov ?? 17, w, h, opt.cam ?? [0, 4.4, 34], opt.look ?? [0, 2.6, 0]);
  return shoot({ scene: s, w, h, samples, cam, key: { pos: opt.key ?? [-15, 15, 17], size: opt.size ?? 7, k: opt.k ?? 2.0, color: opt.kc ?? "#fffdfb" }, dome: opt.dome ?? 1.5, domeCol: "#f3f6ff", ambient: opt.amb ?? 0.5, box: 13, centre: [0, 2.5, 0], exposure: opt.ex ?? 1.2, frames: opt.frames, onFrame: opt.frames ? (_, i) => { const e = (a, b) => { const u = Math.max(0, Math.min(1, (i / 30 - a) / (b - a))); return u * u * (3 - 2 * u); }; const back = e(1.0, 1.5), bl = Math.max(0, 1 - Math.abs(i / 30 - 1.22) / 0.13), up = FACES[mood].up; R.settle(); R.ex.x = -0.85 * (1 - back); R.ey.x = 0.35 * (1 - back); R.yaw.x = -0.62 * (1 - back); R.pit.x = -0.06 * (1 - back); R.s.up.x = Math.max(up, bl * 0.88); R.s.low.x = Math.max(FACES[mood].low, bl * 0.33); const hop = Math.sin(e(1.5, 2.1) * Math.PI) * 0.05; R.sq.x = -hop; R.apply(0); } : null });
}
