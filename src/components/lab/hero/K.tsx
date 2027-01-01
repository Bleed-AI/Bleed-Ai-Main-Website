"use client";
import { useEffect, useRef, useState } from "react";
import { FreeButton, Scene } from "../kit/kit";
import { tags } from "./three/does";
import { personShape, studio, useWorld } from "./three/world";
import "./new.css";
import "./K.css";

/** K. HOW MANY ARE YOU? The visitor sets the size of the own company (2 to 50, Taha S49). That many people in ink stand in front, and thirty in red come up behind
 *  them: one for each marketing job we do (components/sprint/home/jobs.ts). Point at a red one and it says what it does. Built 2027-01-01 after Taha on the shelf:
 *  "it doesn't feel relevant ... they immediately feel this is for them, this is for that company size". No example screens. */
const MIN = 2, MAX = 50, START = 6;

export default function HeroK() {
  const [n, setN] = useState(START), size = useRef(START);
  useEffect(() => { size.current = n; }, [n]);
  const stage = useWorld(async (w) => {
    const { THREE, scene, camera } = w; await studio(w, 0.5);
    const geo = await personShape(THREE), mk = (c: string, count: number) => { const m = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: c, roughness: 0.42, metalness: 0 }), count); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m; };
    const ink = mk("#26262d", MAX), red = mk("#d3161d", 30);
    const sun = new THREE.DirectionalLight("#fff6ec", 2.5); sun.position.set(-9, 15, 9); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 7; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 14, bottom: -14, near: 1, far: 50 }); scene.add(sun);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 120), new THREE.ShadowMaterial({ color: "#3a1512", opacity: 0.2 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
    type P = { x: number; z: number; y: number; vx: number; vz: number; tx: number; tz: number; wait: number; s: number; ts: number; lift: number; seed: number };
    const mkP = (i: number, k: number): P => ({ x: 0, z: 0, y: 0, vx: 0, vz: 0, tx: 0, tz: 0, wait: k, s: 0, ts: 0, lift: 0, seed: (i * 7919) % 97 / 97 });
    const mine = Array.from({ length: MAX }, (_, i) => mkP(i, i * 0.035)), ours = Array.from({ length: 30 }, (_, i) => mkP(i + 60, 0.35 + i * 0.03));
    let had = -1, narrow = false, far = 0, goal = 0, mid = 0, midGoal = 0;
    const order = (len: number, wide: number, gap: number, deep: number) => { const o: [number, number][] = []; for (let i = 0, row = 0; i < len; row++) { const c = Math.min(wide, len - i); for (let k = 0; k < c; k++) o.push([(k - (c - 1) / 2) * gap + (row % 2 && c === wide ? gap / 2 : 0), row * deep]); i += c; } return o; };
    const place = (count: number, first = false) => {
      had = count; const mw = narrow ? 6 : count <= 9 ? 9 : 13, rows = Math.ceil(count / mw), front = (rows - 1) * 1.25, g = narrow ? 1.28 : count <= 9 ? 1.4 : 1.12;
      order(count, mw, g, -1.25).forEach(([x, z], i) => { mine[i].tx = x + (mine[i].seed - 0.5) * 0.16; mine[i].tz = front + z + (mine[i].seed - 0.5) * 0.2; });
      mine.forEach((p, i) => { const on = i < count; if (on && !p.ts) { p.x = p.tx; p.z = p.tz + (first ? 0 : 0.01); p.wait = first ? 0 : (i % 12) * 0.02; if (first) p.s = 1; } p.ts = on ? 1 : 0; });
      const rw = narrow ? 6 : 10; order(30, rw, narrow ? 1.42 : 1.62, -1.45).forEach(([x, z], i) => { const p = ours[i]; p.tx = x + (p.seed - 0.5) * 0.2; p.tz = -1.9 + z + Math.abs(x) * (narrow ? 0 : 0.07) + (p.seed - 0.5) * 0.2; if (first) { const side = i % 2 ? 1 : -1; p.x = side * (narrow ? 8 : 15) + p.seed * 2; p.z = p.tz - 1; } p.ts = 1; });
      goal = narrow ? 24 + rows * 1.5 : 18.6 + Math.max(0, rows - 1) * 1.55; midGoal = narrow ? -2.4 + front * 0.5 : -2.3 + front * 0.55; if (first) { far = goal; mid = midGoal; }
    };
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3();
    const walk = (m: InstanceType<typeof THREE.InstancedMesh>, ps: P[], t: number, dt: number) => { ps.forEach((p, i) => {
      if (w.calm) { p.x = p.tx; p.z = p.tz; p.s = p.ts; } else if (p.wait > 0) p.wait -= dt; else { const k = 20, d = 8.6; p.vx += ((p.tx - p.x) * k - p.vx * d) * dt; p.vz += ((p.tz - p.z) * k - p.vz * d) * dt; const top = 16, sp = Math.hypot(p.vx, p.vz); if (sp > top) { p.vx *= top / sp; p.vz *= top / sp; } p.x += p.vx * dt; p.z += p.vz * dt; p.s += (p.ts - p.s) * Math.min(1, dt * 11); }
      const v = Math.min(1, Math.hypot(p.vx, p.vz) / 3), step = t * 15 + p.seed * 9; p.y = Math.abs(Math.sin(step)) * 0.17 * v + p.lift; const dx = (w.p.on ? w.p.x * 9 : Math.sin(t * 0.3) * 3) - p.x;
      E.set(w.calm ? 0 : 0.03 + Math.sin(t * 0.9 + p.seed * 20) * 0.008, 0, Math.sin(step) * 0.09 * v - Math.max(-1, Math.min(1, dx / 14)) * 0.07); Q.setFromEuler(E); const s = Math.max(0.0001, p.s) * (0.93 + p.seed * 0.14); S.set(s, s, s); M.compose(V.set(p.x, p.y, p.z), Q, S); m.setMatrixAt(i, M); }); m.instanceMatrix.needsUpdate = true; };
    // three of them say what they do, each in its own part of the crowd; one changes at a time
    const seats = narrow0() ? [[21, 28, 20, 25], [], []] : [[20, 21, 12, 22], [24, 25, 15, 26], [28, 27, 17, 29]]; function narrow0() { return w.w < 700; } const sit = seats.map((s) => s[0] ?? -1), turn = [0, 0, 0]; let next = 4.4, which = 0, point = -1;
    const head = (p: P) => { V.set(p.x, p.y + 1.66 * p.s, p.z).project(camera); return [(V.x * 0.5 + 0.5) * w.w, (-V.y * 0.5 + 0.5) * w.h]; };
    return {
      size() { const was = narrow; narrow = w.w < 700; if (had < 0 || was !== narrow) place(size.current, true); camera.fov = narrow ? 24 : 21; },
      frame(t, dt) {
        if (size.current !== had) place(size.current);
        const k = w.calm ? 1 : Math.min(1, dt * 3.5); far += (goal - far) * k; mid += (midGoal - mid) * k; const el = (narrow ? 0.5 : 0.38) + Math.max(0, goal - (narrow ? 27 : 19)) * 0.022, cx = w.p.x * 0.9; camera.position.set(cx, Math.sin(el) * far + 0.4, Math.cos(el) * far + mid); camera.lookAt(cx * 0.3, narrow ? 0.9 : 1.15, mid); camera.updateMatrixWorld();
        for (let u = 0; u < 3; u++) { walk(ink, mine, t, dt / 3); walk(red, ours, t, dt / 3); } // three small steps: the same walk on a slow computer
        // the red one you point at, or the next in line, comes up and says its job
        let best = -1, bd = 46; if (w.p.on) ours.forEach((p, i) => { const [hx, hy] = head(p), d = Math.hypot(hx - w.p.px, hy + 14 - w.p.py); if (d < bd) { bd = d; best = i; } }); point = best;
        if (t > next && best < 0 && !w.calm) { which = (which + 1) % 3; if (seats[which].length) { turn[which] = (turn[which] + 1) % seats[which].length; sit[which] = seats[which][turn[which]]; } next = t + 1.5; }
        const up = (i: number) => (point >= 0 ? i === point : sit.includes(i)); ours.forEach((p, i) => { p.lift += ((up(i) ? 0.42 : 0) - p.lift) * (w.calm ? 1 : Math.min(1, dt * 9)); });
        const say = tags(w.host, w.w), here = w.calm || t > 2; sit.forEach((i, s) => { const who = point >= 0 && s === 1 ? point : i, show = here && who >= 0 && (point < 0 || s === 1); const [hx, hy] = who >= 0 ? head(ours[who]) : [0, 0]; say(s, Math.max(0, who), hx, hy - 12, show); });
      },
    };
  });
  const set = (v: number) => setN(Math.max(MIN, Math.min(MAX, Math.round(v) || MIN)));
  return (
    <Scene className="hs heroK" label="First screen" at={0}>
      <div className="k-in heroK-top" data-penn-stage="">
        <h1 className="k-h1">The last marketing team you&rsquo;ll ever hire.</h1>
        <div className="heroK-ask">
          <p id="heroK-q">How many people are you?</p>
          <div className="heroK-set"><button type="button" aria-label="One person fewer" onClick={() => set(n - 1)} disabled={n <= MIN}>&minus;</button>
            <span className="heroK-bar"><input type="range" min={MIN} max={MAX} value={n} aria-labelledby="heroK-q" aria-valuetext={`${n} people`} onChange={(e) => set(+e.target.value)} style={{ "--at": `${((n - MIN) / (MAX - MIN)) * 100}%` } as React.CSSProperties} /><i aria-hidden="true" style={{ left: `calc(${(n - MIN) / (MAX - MIN)} * (100% - 38px))` }}>{n}</i></span>
            <button type="button" aria-label="One person more" onClick={() => set(n + 1)} disabled={n >= MAX}>+</button></div>
        </div>
        <p className="heroK-sum" aria-live="polite"><b>{n}</b> of you, <b className="is-red">plus thirty marketing jobs done.</b> <span>You hire nobody.</span></p>
        <FreeButton />
      </div>
      <div className="heroK-stage" ref={stage} role="img" aria-label={`${n} small figures in black, and thirty in red behind them, one for each marketing job we do`}>{[0, 1, 2].map((s) => <p key={s} className="hs-tag" data-tag="" aria-hidden="true" />)}</div>
      <p className="heroK-cap k-cap">Every red one is a job we do today. <span className="is-point">Point at one.</span><span className="is-tap">Tap one.</span> Your plan decides which of them run each month.</p>
    </Scene>
  );
}
