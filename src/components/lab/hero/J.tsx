"use client";
import { useEffect, useRef, useState } from "react";
import type * as T from "three";
import { TRIAL } from "@/lib/slots";
import { Scene } from "../kit/kit";
import { studio, useWorld } from "./three/world";
import "./new.css";
import "./J.css";

/** J. SOPHIYA'S FIRST SCREEN, WITH DEPTH. Kept from HeroLight: the centred line, the word on the red strip that changes, her six app icons, the buyer's questions, the white
 *  room, the cursor. New: one question at a time, large, and her headline is the answer to it; the app it is asked in comes forward as a real object, the others fall back.
 *  Built 2027-01-01 (Taha: "Sophiya's design was on point ... enhanced, seriously improved that version"). Her own screen stays as it is under "hers". */
const E = [
  { k: "linkedin", word: "LinkedIn", q: "Who runs LinkedIn for us, every week?" },
  { k: "chatgpt", word: "AI search", q: "Which agency gets us into ChatGPT’s answers?" },
  { k: "gmail", word: "outbound", q: "Who should I hire for outbound?" },
  { k: "claude", word: "content", q: "Who writes articles that AI tools quote?" },
  { k: "google", word: "website", q: "Who builds a site that gets found?" },
  { k: "perplexity", word: "marketing", q: "Is there one team that does all of it?" },
] as const;
const HOLD = 3200;
export default function HeroJ() {
  const [i, setI] = useState(5), now = useRef(5), seen = useRef(true), root = useRef<HTMLDivElement | null>(null), dock = useRef<HTMLSpanElement | null>(null);
  const go = (n: number) => { now.current = n; setI(n); };
  useEffect(() => {
    const el = root.current; if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { seen.current = e.isIntersecting; }); io.observe(el);
    const id = setInterval(() => { if (seen.current && !document.hidden) go((now.current + 1) % E.length); }, HOLD);
    return () => { clearInterval(id); io.disconnect(); };
  }, []);
  const stage = useWorld(async (w) => {
    const { THREE, scene, camera } = w; await studio(w, 0.72);
    const { RoundedBoxGeometry } = await import("three/examples/jsm/geometries/RoundedBoxGeometry.js"), load = new THREE.TextureLoader();
    const sun = new THREE.DirectionalLight("#ffffff", 1.75); sun.position.set(-5, 9, 10); scene.add(sun);
    const side = ["#1473c8", "#f4f4f2", "#f1f1ef", "#d97757", "#f4f4f2", "#1f2c2f"], tiles: { g: T.Group; x: number; y: number; z: number; s: number; r: number; v: [number, number, number]; flat: T.MeshStandardMaterial; }[] = [];
    // one rounded block, one face with the app's own artwork
    const face = (r: number) => { const s = new THREE.Shape(), h = 0.94; s.moveTo(-h + r, -h); s.lineTo(h - r, -h); s.quadraticCurveTo(h, -h, h, -h + r); s.lineTo(h, h - r); s.quadraticCurveTo(h, h, h - r, h); s.lineTo(-h + r, h); s.quadraticCurveTo(-h, h, -h, h - r); s.lineTo(-h, -h + r); s.quadraticCurveTo(-h, -h, -h + r, -h); const g = new THREE.ShapeGeometry(s, 12), p = g.attributes.position, uv = new Float32Array(p.count * 2); for (let n = 0; n < p.count; n++) { uv[n * 2] = (p.getX(n) / h / 1.06 + 1) / 2; uv[n * 2 + 1] = (p.getY(n) / h / 1.06 + 1) / 2; } g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); return g; };
    const box = new RoundedBoxGeometry(2, 2, 0.56, 8, 0.27), front = face(0.42);
    await Promise.all(E.map(async (e, n) => { const g = new THREE.Group(), tx = await load.loadAsync(`/images/brand/${e.k}.png`); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; tx.generateMipmaps = true;
      g.add(new THREE.Mesh(box, new THREE.MeshPhysicalMaterial({ color: side[n], roughness: 0.42, clearcoat: [1, 2, 4].includes(n) ? 0 : 0.7, clearcoatRoughness: 0.25 })));
      const flat = new THREE.MeshStandardMaterial({ map: tx, roughness: 0.75, metalness: 0, envMapIntensity: 0.66 }), f = new THREE.Mesh(front, flat); f.position.z = 0.284; g.add(f); scene.add(g); tiles[n] = { g, x: 0, y: 0, z: -14, s: 0.5, r: n * 1.3, v: [0, 0, 0], flat }; }));
    // where each one rests: around the words, at different depths. x and y in parts of the screen, z in the room
    const WIDE: [number, number, number][] = [[-0.78, 0.66, -4], [-0.66, -0.68, 1.5], [0.62, -0.74, -1.5], [-0.93, -0.3, 3], [0.95, -0.24, 2.4], [0.74, 0.7, -3.4]], TALL: [number, number, number][] = [[-0.74, 0.8, -1], [-0.74, -0.95, 0], [0.74, -0.95, 0], [-0.25, -0.98, 0], [0.25, -0.98, 0], [0.74, 0.8, -1]];
    const D = 26, half = (z: number) => Math.tan((camera.fov * Math.PI) / 360) * (D - z); let was = -1, kick = 0; const V = new THREE.Vector3();
    return {
      size() { camera.fov = 26; camera.position.set(0, 0, D); camera.lookAt(0, 0, 0); },
      frame(t, dt) {
        const narrow = w.w < 700, R = narrow ? TALL : WIDE, on = now.current; if (on !== was) { kick = was < 0 ? 0 : 1; was = on; } kick *= Math.exp(-dt * 3);
        camera.position.x = w.p.x * 1.5; camera.position.y = -w.p.y * 0.9; camera.lookAt(0, 0, 0);
        // the seat of the one in front is the empty place beside the question in the page
        const a = w.host.getBoundingClientRect(), b = dock.current?.getBoundingClientRect(), ZF = 4; let fx = 0, fy = 0, fs = 1; if (b && a.height) { const hh = half(ZF), px = (hh * 2) / a.height; fx = ((b.left + b.width / 2 - a.left) - a.width / 2) * px; fy = -((b.top + b.height / 2 - a.top) - a.height / 2) * px; fs = (b.width * px) / 2; V.set(fx, fy, ZF); fx += (camera.position.x * ZF) / D; fy += (camera.position.y * ZF) / D; }
        tiles.forEach((q, n) => { const front = n === on, [rx, ry, rz] = R[n], hh = half(rz), x = front ? fx : rx * hh * (w.w / w.h) * 0.94, y = front ? fy : ry * hh * 0.86 + Math.sin(t * 0.55 + n * 2.1) * 0.22, z = front ? ZF : rz, s = front ? fs : narrow ? 0.56 : 0.92;
          if (w.calm || (t < 0.05 && !front)) { q.x = x; q.y = y; q.z = w.calm ? z : z - 9; q.s = s; } else { const k = front ? 46 : 20, d = front ? 10.5 : 8, h = dt / 3; for (let u = 0; u < 3; u++) ([["x", x], ["y", y], ["z", z]] as const).forEach(([c, to], m) => { q.v[m] += ((to - q[c]) * k - q.v[m] * d) * h; q[c] += q.v[m] * h; }); q.s += (s - q.s) * Math.min(1, dt * 8); }
          q.g.position.set(q.x, q.y, q.z); q.g.scale.setScalar(q.s); const tx = front ? 0.1 : Math.sin(t * 0.4 + q.r) * 0.24, ty = front ? -0.34 + Math.sin(t * 1.1) * 0.07 : (rx > 0 ? -0.5 : 0.5) + Math.sin(t * 0.33 + q.r * 2) * 0.24, e = w.calm ? 1 : Math.min(1, dt * 6);
          const spin = q.v[0] * 0.05; q.g.rotation.x += (tx - w.p.y * 0.22 + q.v[1] * -0.03 - q.g.rotation.x) * e; q.g.rotation.y += (ty + w.p.x * 0.3 + spin - q.g.rotation.y) * e; q.g.rotation.z += ((front ? -0.05 : Math.sin(t * 0.3 + n) * 0.1) - q.g.rotation.z) * e; });
      },
    };
  });
  return (
    <Scene className="hs heroJ hero-light" label="First screen" at={0}>
      <div className="heroJ-stage" ref={stage} aria-hidden="true">{E.map((e, k) => <img key={e.k} className="heroJ-flat" data-k={k} src={`/images/brand/${e.k}.png`} alt="" width={128} height={128} />)}</div>
      <div className="heroJ-mid" ref={root} data-penn-stage="">
        <p className="heroJ-q" aria-hidden="true"><span className="heroJ-dock" ref={dock}><img src={`/images/brand/${E[i].k}.png`} alt="" width={128} height={128} /></span><span className="heroJ-ask" key={i}>{E[i].q}</span></p>
        <h1><span className="sr-only">The last marketing team you&apos;ll ever hire.</span>
          <span aria-hidden="true">The last <span className="swap heroJ-strip">{E.map((e, k) => <span key={e.k} data-on={k === i ? "1" : "0"} data-past={k === (i + E.length - 1) % E.length ? "1" : "0"}>{e.word}</span>)}</span> team <br />you&rsquo;ll ever hire.</span></h1>
        <p className="heroJ-line">One team for your outbound, LinkedIn, content, AI search and website, when you are 2 to 50 people.</p>
        <a href={TRIAL.href} data-penn-cta="" className="hl-btn heroJ-btn">{TRIAL.label}</a>
      </div>
    </Scene>
  );
}
