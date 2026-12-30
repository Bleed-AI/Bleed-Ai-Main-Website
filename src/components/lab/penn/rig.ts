/**
 * Penn, drawn live in 3D: felt body, real eyes with lids, circuits that light up when he thinks. No model file: every part is built here.
 * Loaded only after the page is idle (see PennBody.tsx); until then, and without WebGL, a still picture of the same Penn stands in.
 * Everything moves on springs, so any mood can start from any other without a jump. Created 2026-12-30.
 */
import {
  NeutralToneMapping, BufferAttribute, BufferGeometry, CanvasTexture, CapsuleGeometry, Color, DirectionalLight, Group, HemisphereLight, MathUtils, Mesh, MeshBasicMaterial, MeshPhysicalMaterial,
  MeshStandardMaterial, PCFSoftShadowMap, PerspectiveCamera, PMREMGenerator, RepeatWrapping, Scene, SphereGeometry, SRGBColorSpace, Texture, TorusGeometry, Vector3, WebGLRenderer, PlaneGeometry, type IUniform,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type Mood = "calm" | "curious" | "happy" | "thinking" | "reading" | "proud" | "waving" | "celebrating" | "sleepy" | "sleeping" | "startled" | "concerned";

/** Every number a face is made of. up = upper lid (0 open, 1 shut), low = lower lid, bt = brow tilt (+ worried), mo = mouth open, mr = round mouth. */
type Face = { up: number; low: number; by: number; bt: number; bs: number; mw: number; mc: number; mo: number; mr: number; sk: number; lx: number; ly: number; roll: number; pitch: number; glow: number; armL: number; armR: number; paper: number; iris: number };
const F: Face = { up: 0.17, low: 0, by: 0, bt: 0, bs: 0, mw: 0.42, mc: 0.3, mo: 0, mr: 0, sk: 0.12, lx: 0, ly: 0, roll: 0, pitch: 0, glow: 0, armL: 0, armR: 0, paper: 0, iris: 1 };
export const FACES: Record<Mood, Face> = {
  calm: F,
  curious: { ...F, up: 0, by: 0.5, bs: 1, bt: -0.1, mw: 0.3, mc: 0.35, roll: 0.13, pitch: 0.04, iris: 1.08 },
  happy: { ...F, up: 0.16, low: 0.36, mw: 0.62, mc: 0.75, mo: 0.4, sk: 0, pitch: -0.05 },
  thinking: { ...F, up: 0.1, by: 0.55, bs: 1, bt: 0.12, mw: 0.2, mc: 0, sk: 0.5, lx: 0.55, ly: 0.75, roll: -0.09, pitch: -0.06, glow: 1 },
  reading: { ...F, up: 0.36, mw: 0.32, mc: 0.3, ly: -0.8, pitch: 0, glow: 0.35, armL: 1, armR: 1, paper: 1 },
  proud: { ...F, up: 0.44, low: 0.26, mw: 0.66, mc: 0.75, sk: 0.35, pitch: -0.13, roll: -0.05 },
  waving: { ...F, up: 0.12, low: 0.1, mw: 0.58, mc: 0.7, mo: 0.3, sk: 0, roll: 0.08, armR: 1 },
  celebrating: { ...F, up: 0.29, low: 1, sk: 0, mw: 0.66, mc: 0.9, mo: 0.6, pitch: -0.1, armL: 1, armR: 1, glow: 0.5 },
  sleepy: { ...F, up: 0.56, by: -0.1, mw: 0.3, mc: 0.15, pitch: 0.09, roll: 0.05, ly: -0.3 },
  sleeping: { ...F, up: 0.86, low: 0.33, mw: 0.26, mc: 0.35, pitch: 0.17, roll: 0.09 },
  startled: { ...F, up: -0.22, by: 1, bs: 1, mw: 0.22, mc: 0, mo: 0.8, mr: 1, iris: 0.74, pitch: -0.08, armL: 0.8, armR: 0.8 },
  concerned: { ...F, up: 0.12, by: 0.3, bs: 1, bt: 0.75, mw: 0.34, mc: -0.45, roll: 0.06, pitch: 0.03 },
};
const KEYS = Object.keys(F) as (keyof Face)[];

/** A damped spring. f = how quick (Hz), z = how much it settles without wobble (1 = none). */
class Spring {
  v = 0; to: number;
  constructor(public x = 0, public f = 3, public z = 0.8) { this.to = x; }
  step(dt: number) { const w = this.f * 6.2832; this.v += ((this.to - this.x) * w * w - 2 * this.z * w * this.v) * dt; this.x += this.v * dt; return this.x; }
}

const RED = "#8f0d18", CORAL = "#dd5a4c", PINK = "#b83440", INK = "#3a060b", CREAM = "#ffe9d6", NAVY = "#1c2740";
const rad = MathUtils.degToRad;
/** The outline of his body: a pomegranate that has eaten well. Wider low down, a little flat where he sits. */
function body(v: Vector3) {
  const y = v.y, side = 1.04 + 0.035 * Math.sin((-y + 0.1) * 1.7) + 0.05 * Math.max(0, y) * (1 - Math.max(0, y)) * 2;
  v.x *= side; v.z *= side * 0.985; v.y = y * 0.93;
  if (v.y < -0.76) v.y = -0.76 + (v.y + 0.76) * 0.4;
  return v;
}
const onBody = (lon: number, lat: number, k = 1) => body(new Vector3(Math.sin(rad(lon)) * Math.cos(rad(lat)), Math.sin(rad(lat)), Math.cos(rad(lon)) * Math.cos(rad(lat)))).multiplyScalar(k);
function shaped(g: BufferGeometry, k = 1) {
  const p = g.attributes.position as BufferAttribute, v = new Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); body(v).multiplyScalar(k); p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals(); return g;
}
function canvas(w: number, h: number) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")!] as const; }

/** Traces in degrees from the middle of his face. a = always there, t = only when he thinks (they climb over his forehead). */
const TRACES: { k: "a" | "t"; p: [number, number][] }[] = [];
(() => {
  const both = (k: "a" | "t", p: [number, number][]) => { TRACES.push({ k, p }, { k, p: p.map(([x, y]) => [-x, y] as [number, number]) }); };
  both("a", [[8, -88], [8, -58], [13, -51], [13, -46]]); both("a", [[20, -88], [20, -60], [27, -51], [27, -40]]); both("a", [[31, -88], [31, -60], [43, -46], [43, -35]]);
  both("a", [[43, -88], [43, -58], [57, -42], [57, -31], [52, -26]]); both("a", [[55, -88], [55, -54], [70, -38], [70, -18]]); both("a", [[68, -88], [68, -50], [82, -36], [82, -24]]);
  both("a", [[128, 4], [80, 4], [71, 13], [60, 13]]); both("a", [[128, 15], [82, 15], [74, 24], [56, 24]]); both("a", [[128, 27], [84, 27], [74, 38], [58, 38]]); both("a", [[128, 40], [86, 40], [76, 50]]); both("a", [[128, -7], [88, -7], [79, -16]]);
  both("t", [[4, 86], [4, 50], [9, 44], [9, 35]]); both("t", [[14, 84], [14, 60], [24, 50], [24, 41]]); both("t", [[28, 80], [28, 64], [42, 50], [42, 38], [47, 32]]);
  both("t", [[48, 78], [48, 62], [62, 48], [62, 22], [57, 16]]); both("t", [[70, 74], [70, 58], [80, 48]]);
})();
function circuits() {
  const W = 2048, H = 1024, [c, x] = canvas(W, H);
  x.fillStyle = "#000"; x.fillRect(0, 0, W, H); x.lineCap = "round"; x.lineJoin = "round"; x.globalCompositeOperation = "lighten";
  const at = ([lon, lat]: [number, number]): [number, number] => [(0.25 - lon / 360) * W, (0.5 - lat / 180) * H];
  for (const over of [0, W, -W]) for (const { k, p } of TRACES) { // drawn three times, so a line that runs round his back joins up
    const q = p.map(at).map(([a, b]) => [a + over, b] as [number, number]); let L = 0; const seg = q.slice(1).map((b, i) => { const d = Math.hypot(b[0] - q[i][0], b[1] - q[i][1]); L += d; return d; });
    let done = 0;
    q.slice(1).forEach((b, i) => {
      const a = q[i], n = Math.max(1, Math.round(seg[i] / 7));
      for (let s = 0; s < n; s++) {
        const u = (done + (seg[i] * s) / n) / L, col = `rgb(${k === "a" ? 255 : 0},${k === "t" ? 255 : 0},${Math.round(20 + 235 * u)})`;
        // near the poles the sheet is stretched sideways, so the line is drawn wider there to look even
        const y = a[1] + ((b[1] - a[1]) * s) / n, wide = Math.min(3, 1 / Math.max(0.33, Math.cos(((0.5 - y / H) * Math.PI))));
        x.strokeStyle = col; x.lineWidth = 6.4 * (Math.abs(b[0] - a[0]) < 2 ? wide : 1);
        x.beginPath(); x.moveTo(a[0] + ((b[0] - a[0]) * s) / n, y); x.lineTo(a[0] + ((b[0] - a[0]) * (s + 1)) / n, a[1] + ((b[1] - a[1]) * (s + 1)) / n); x.stroke();
      }
      done += seg[i];
    });
    const e = q[q.length - 1]; x.fillStyle = `rgb(${k === "a" ? 255 : 0},${k === "t" ? 255 : 0},255)`; x.beginPath(); x.ellipse(e[0], e[1], 13, 12, 0, 0, 7); x.fill();
  }
  const t = new CanvasTexture(c); t.wrapS = RepeatWrapping; t.anisotropy = 4; return t;
}
/** Felt: short crossed hairs over soft clouds. Used as height, so the light catches it. */
function felt() {
  const [c, x] = canvas(512, 512); let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  x.fillStyle = "#808080"; x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 260; i++) { const g = x.createRadialGradient(0, 0, 0, 0, 0, 1), v = r() > 0.5 ? 255 : 0, R = 14 + r() * 40; g.addColorStop(0, `rgba(${v},${v},${v},.10)`); g.addColorStop(1, `rgba(${v},${v},${v},0)`); x.save(); x.translate(r() * 512, r() * 512); x.scale(R, R); x.fillStyle = g; x.fillRect(-1, -1, 2, 2); x.restore(); }
  for (let i = 0; i < 9000; i++) { const a = r() * 6.3, l = 3 + r() * 7, X = r() * 512, Y = r() * 512, v = r() > 0.5 ? 235 : 25; x.strokeStyle = `rgba(${v},${v},${v},.22)`; x.lineWidth = 0.9; x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X + Math.cos(a) * l, Y + Math.sin(a) * l, X + Math.cos(a + 0.7) * l * 1.6, Y + Math.sin(a + 0.7) * l * 1.6); x.stroke(); }
  const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(7, 3.6); return t;
}
function iris() {
  const [c, x] = canvas(1024, 512), X = 256, Y = 256;
  const w = x.createRadialGradient(X, Y - 20, 30, X, Y, 270); w.addColorStop(0, "#fffdf9"); w.addColorStop(0.62, "#fbf5ec"); w.addColorStop(1, "#dcc7bd"); x.fillStyle = w; x.fillRect(0, 0, 1024, 512);
  const R = 118, g = x.createRadialGradient(X, Y + 34, 14, X, Y, R); g.addColorStop(0, "#40568a"); g.addColorStop(0.6, "#26365e"); g.addColorStop(1, NAVY);
  x.fillStyle = g; x.beginPath(); x.arc(X, Y, R, 0, 7); x.fill();
  x.globalAlpha = 0.09; x.strokeStyle = "#a9bbe0"; x.lineWidth = 2; for (let i = 0; i < 44; i++) { const a = (i / 44) * 6.283; x.beginPath(); x.moveTo(X + Math.cos(a) * 60, Y + Math.sin(a) * 60); x.lineTo(X + Math.cos(a) * (88 + (i % 3) * 7), Y + Math.sin(a) * (88 + (i % 3) * 7)); x.stroke(); }
  x.globalAlpha = 1; x.fillStyle = "#070b14"; x.beginPath(); x.arc(X, Y, 66, 0, 7); x.fill();
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t;
}
function sheet() {
  const [c, x] = canvas(384, 264); x.fillStyle = "#fffdf8"; x.fillRect(0, 0, 384, 264); x.fillStyle = "#c4161c"; x.fillRect(30, 30, 96, 13); x.fillStyle = "#cfc6b6";
  [[62, 320], [88, 300], [114, 324], [140, 268], [178, 316], [204, 210]].forEach(([y, w]) => x.fillRect(30, y, w, 10));
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}

export class PennRig {
  readonly scene = new Scene(); private cam = new PerspectiveCamera(23, 1, 0.1, 30); private gl: WebGLRenderer;
  private all = new Group(); private eyes: { ball: Group; up: Group; low: Group }[] = []; private brows: Mesh[] = []; private tuft: Group[] = []; private arms: Group[] = []; private hands: Group[] = []; private paper = new Mesh(); private spark: Mesh[] = [];
  private u: Record<string, IUniform> = { uGlow: { value: 0 }, uTime: { value: 0 }, tCirc: { value: null as Texture | null } };
  private mouthCtx: CanvasRenderingContext2D; private mouthTex: CanvasTexture; private mouthKey = "";
  private s = {} as Record<keyof Face, Spring>; private yaw = new Spring(0, 2.1, 0.75); private pit = new Spring(0, 2.1, 0.78); private ex = new Spring(0, 5.2, 0.9); private ey = new Spring(0, 5.2, 0.9);
  private sq = new Spring(0, 3.6, 0.32); private lean = new Spring(0, 2.4, 0.5); private tip = new Spring(0, 2.6, 0.3); private aim = new Spring(0, 3, 0.75); private aimOn = new Spring(0, 3.2, 0.85);
  private t = 0; private blink = 2; private blinkT = -1; private look = { x: 0, y: 0, on: false }; private talking = 0; private still = false; mood: Mood = "calm"; private wander = { x: 0, y: 0, at: 0 }; private aimSide = 1; private dead: { dispose(): void }[] = [];

  constructor(el: HTMLCanvasElement, opts: { still?: boolean } = {}) {
    this.still = !!opts.still;
    const gl = (this.gl = new WebGLRenderer({ canvas: el, alpha: true, antialias: true, powerPreference: "low-power", preserveDrawingBuffer: true }));
    gl.setClearColor(0, 0); gl.toneMapping = NeutralToneMapping; gl.toneMappingExposure = 1; gl.outputColorSpace = SRGBColorSpace; gl.shadowMap.enabled = true; gl.shadowMap.type = PCFSoftShadowMap;
    for (const k of KEYS) this.s[k] = new Spring(F[k], k === "up" || k === "low" ? 6 : k === "glow" ? 1.4 : 3.1, k === "armL" || k === "armR" ? 0.62 : 0.78);
    this.cam.position.set(0, 0.5, 7.4); this.cam.lookAt(0, 0.1, 0);
    const pm = new PMREMGenerator(gl), env = pm.fromScene(new RoomEnvironment(), 0.03); this.scene.environment = env.texture; this.scene.environmentIntensity = 0.34; pm.dispose(); this.dead.push(env);
    const key = new DirectionalLight("#fff1e2", 2.7); key.position.set(-2.6, 4.4, 4.2); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 5; key.shadow.bias = -0.0006; key.shadow.normalBias = 0.03;
    Object.assign(key.shadow.camera, { left: -1.7, right: 1.7, top: 1.9, bottom: -1.5, near: 1, far: 11 });
    const rim = new DirectionalLight("#ff9c86", 1.5); rim.position.set(3.6, 1.8, -2.6); const fill = new DirectionalLight("#ffd8d0", 0.4); fill.position.set(3, 0.2, 4);
    this.scene.add(key, rim, fill, new HemisphereLight("#fff6ee", "#4a0a12", 0.5), this.all);

    const bump = felt(); const circ = circuits(); this.u.tCirc.value = circ; this.dead.push(bump, circ);
    const skin = (c: string, sheen = "#ff8d7c") => new MeshPhysicalMaterial({ color: c, roughness: 0.96, sheen: 0.16, sheenRoughness: 0.42, sheenColor: new Color(sheen), bumpMap: bump, bumpScale: 5 });
    const red = skin(RED), plain = skin(RED), coral = skin(CORAL, "#ffd0c0"), pink = skin(PINK, "#fff0ee"); pink.bumpScale = 2; plain.bumpScale = 2; coral.bumpScale = 2.4;
    red.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.u);
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vC; varying float vH;").replace("#include <uv_vertex>", "#include <uv_vertex>\nvC = uv; vH = position.y;");
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vC; varying float vH; uniform float uGlow; uniform float uTime; uniform sampler2D tCirc;")
        .replace("#include <color_fragment>", `#include <color_fragment>
          vec3 cc = texture2D(tCirc, vC).rgb; float way = cc.b / max(max(cc.r, cc.g), .02); float grown = smoothstep(way * .75, way * .75 + .25, uGlow * 1.05); float ln = max(cc.r * .92, cc.g * grown);
          diffuseColor.rgb *= mix(vec3(.42, .4, .95), vec3(1.06), smoothstep(-.95, .12, vH)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .80, .68), ln * .86);`)
        .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
          float run = fract(way * .8 - uTime * .55); float pulse = smoothstep(.78, .97, run) * (1. - smoothstep(.97, 1., run)); totalEmissiveRadiance += vec3(1., .72, .5) * ln * uGlow * (.18 + 1.5 * pulse);`);
    };
    const add = (g: BufferGeometry, m: MeshPhysicalMaterial | MeshStandardMaterial | MeshBasicMaterial, to: Group, cast = true) => { const o = new Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; to.add(o); this.dead.push(g, m); return o; };
    const head = this.all; add(shaped(new SphereGeometry(1, 96, 72)), red, head);

    // eyes: a socket ring, a glossy ball that turns, and two felt lids
    const eyeMat = new MeshPhysicalMaterial({ map: iris(), roughness: 0.42, clearcoat: 0.25, clearcoatRoughness: 0.35, envMapIntensity: 0.55 });
    const shine = new MeshBasicMaterial({ color: "#fff", transparent: true, opacity: 0.96, toneMapped: false });
    for (const side of [-1, 1]) {
      const g = new Group(), R = 0.272; g.position.copy(onBody(side * 24, 10, 0.885)); g.rotation.y = side * 0.2; g.rotation.x = -0.1; head.add(g);
      const ball = new Group(); g.add(ball); add(new SphereGeometry(R, 48, 32), eyeMat, ball, false);
      const h1 = new Mesh(new SphereGeometry(0.021, 16, 12), shine), h2 = new Mesh(new SphereGeometry(0.0001, 6, 4), shine); h1.position.set(-0.075, 0.095, R * 0.9); h1.scale.z = 0.35; h2.position.set(0.062, -0.07, R * 0.955); h2.scale.z = 0.35; g.add(h1, h2);
      const lid = (flip: number) => { const l = new Group(); add(new SphereGeometry(R * 1.085, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), plain, l); const edge = add(new TorusGeometry(R * 1.088, 0.0145, 10, 64), new MeshStandardMaterial({ color: "#5f070d", roughness: 0.95 }), l); edge.rotation.x = Math.PI / 2; if (flip < 0) l.scale.y = -1; g.add(l); return l; };
      this.eyes.push({ ball, up: lid(1), low: lid(-1) });
      const brow = add(new CapsuleGeometry(0.042, 0.2, 8, 16), coral, head); brow.rotation.z = Math.PI / 2; this.brows.push(brow);
      const cheek = add(new SphereGeometry(0.165, 32, 20), pink, head, false); cheek.position.copy(onBody(side * 40, -13.5, 0.965)); cheek.scale.set(0.92, 0.56, 0.24); cheek.lookAt(onBody(side * 40, -13.5, 3));
    }
    // the crown of a pomegranate
    ([[-0.2, 0.95, -0.02, 0.92], [0.2, -0.95, -0.02, 0.92], [-0.11, 0.42, 0.09, 1.02], [0.11, -0.42, 0.09, 1.02], [0, 0, -0.05, 1.3]] as const).forEach(([x, rz, z, k], i) => {
      const g = new Group(); g.position.set(x, 0.87 - Math.abs(x) * 0.18, z); const p = add(new SphereGeometry(0.15, 28, 20), coral, g); p.scale.set(0.84, 1.36 * k, 0.74); p.position.y = 0.12 * k; g.rotation.z = rz; g.userData = { rz, i }; head.add(g); this.tuft.push(g);
    });
    // mouth: painted on a patch that follows the curve of his face
    const [mc, mx] = canvas(320, 256); this.mouthCtx = mx; this.mouthTex = new CanvasTexture(mc); this.mouthTex.colorSpace = SRGBColorSpace;
    const patch = shaped(new SphereGeometry(1, 40, 28, Math.PI / 2 - rad(27), rad(54), Math.PI / 2 - rad(4), rad(43)), 1.006);
    const mm = add(patch, new MeshStandardMaterial({ map: this.mouthTex, transparent: true, roughness: 0.7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), head, false); mm.renderOrder = 2; this.dead.push(this.mouthTex);
    // arms: they grow out of the felt when he needs them
    for (const side of [-1, 1]) {
      const sh = new Group(); sh.position.copy(onBody(side * 84, -16, 0.95)); head.add(sh); const arm = add(new CapsuleGeometry(0.082, 0.26, 10, 20), red.clone() as MeshPhysicalMaterial, sh); arm.position.y = 0.2; (arm.material as MeshPhysicalMaterial).onBeforeCompile = () => {}; arm.material = plain;
      const hand = new Group(); hand.position.y = 0.44; sh.add(hand); const palm = add(new SphereGeometry(0.135, 28, 20), plain, hand); palm.scale.set(0.95, 1.05, 0.72); const thumb = add(new CapsuleGeometry(0.045, 0.08, 8, 14), plain, hand); thumb.position.set(-side * 0.125, 0.03, 0.04); thumb.rotation.z = side * 0.9;
      [-1, 0, 1].forEach((f) => { const fi = add(new CapsuleGeometry(0.046, 0.1, 8, 14), plain, hand); fi.position.set(f * 0.075, 0.14 - Math.abs(f) * 0.022, 0); fi.rotation.z = -f * 0.24; fi.userData.f = f; });
      this.arms.push(sh); this.hands.push(hand);
    }
    this.paper = add(new PlaneGeometry(0.98, 0.67), new MeshStandardMaterial({ map: sheet(), roughness: 0.95, side: 2 }), head); this.paper.position.set(0, -0.52, 1.18); this.paper.rotation.x = -0.4;
    this.draw(); this.size(el.clientWidth || 160, el.clientHeight || 176);
  }

  size(w: number, h: number) { if (!w || !h) return; this.gl.setPixelRatio(Math.min(2, Math.max(1.5, window.devicePixelRatio || 1))); this.gl.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); if (this.still) this.settle(); }
  set(m: Mood) { if (m === this.mood) return; this.mood = m; if (this.still) this.settle(); }
  /** Where he looks, -1 to 1 each way, up is +. Null: he looks around by himself. */
  lookAt(p: { x: number; y: number } | null) { this.look.on = !!p; if (p) { this.look.x = p.x; this.look.y = p.y; } }
  /** Point one arm. angle 0 = straight up, + = clockwise. Null puts it away. */
  point(angle: number | null) { this.aimOn.to = angle === null ? 0 : 1; if (angle !== null) { this.aimSide = Math.sin(angle) >= 0 ? 1 : -1; this.aim.to = angle; if (this.aimOn.x < 0.05) this.aim.x = angle; } }
  /** Push him: + squashes, - stretches. */
  push(k: number) { this.sq.v += k; this.tip.v += k * 0.9; }
  tilt(k: number) { this.lean.to = k; }
  /** Eyes open: he never turns up in the middle of a blink. */
  awake() { this.blink = 1.8; this.blinkT = -1; this.s.up.x = Math.min(this.s.up.x, FACES[this.mood].up); this.s.up.v = 0; }
  talk(on: boolean) { this.talking = on ? 1 : 0; }

  /** Jump straight to the end of every spring and draw one frame: for still pictures and for people who asked for less motion. */
  settle() { const f = FACES[this.mood]; for (const k of KEYS) { this.s[k].x = this.s[k].to = f[k]; this.s[k].v = 0; } this.ex.x = f.lx; this.ey.x = f.ly; this.yaw.x = f.lx * 0.42; this.pit.x = -f.ly * 0.2; this.apply(0); this.gl.render(this.scene, this.cam); }

  tick(dt: number) {
    if (this.still) return; dt = Math.min(dt, 0.05); this.t += dt; const f = FACES[this.mood], n = Math.ceil(dt / 0.008), d = dt / n;
    for (const k of KEYS) this.s[k].to = f[k];
    // blinking: every few seconds, now and then twice, never while asleep
    this.blink -= dt; if (this.blink < 0 && this.mood !== "sleeping") { this.blinkT = 0; this.blink = Math.random() < 0.18 ? 0.28 : 2.4 + Math.random() * 3.6; }
    if (!this.look.on && this.t > this.wander.at) { const away = Math.random() < 0.55; this.wander = { x: away ? (Math.random() - 0.5) * 1.1 : 0, y: away ? (Math.random() - 0.4) * 0.5 : 0, at: this.t + 1.2 + Math.random() * 2.6 }; }
    const g = this.look.on ? this.look : this.wander, own = this.mood === "thinking" || this.mood === "reading" || this.mood === "sleeping" ? 0.15 : 1;
    this.ex.to = MathUtils.clamp(g.x * own + f.lx, -1, 1); this.ey.to = MathUtils.clamp(g.y * own + f.ly, -1, 1); this.yaw.to = this.ex.to * 0.42; this.pit.to = -this.ey.to * 0.2;
    for (let i = 0; i < n; i++) { for (const k of KEYS) this.s[k].step(d); for (const s of [this.yaw, this.pit, this.ex, this.ey, this.sq, this.lean, this.tip, this.aim, this.aimOn]) s.step(d); }
    if (this.blinkT >= 0) { this.blinkT += dt; if (this.blinkT > 0.2) this.blinkT = -1; }
    this.apply(dt); this.gl.render(this.scene, this.cam);
  }

  private apply(dt: number) {
    const v = (k: keyof Face) => this.s[k].x, asleep = this.mood === "sleeping" || this.mood === "sleepy", br = this.still ? 0 : Math.sin(this.t * (asleep ? 1.35 : 2.1)) * (asleep ? 0.022 : 0.011), sq = MathUtils.clamp(this.sq.x, -0.24, 0.3) + br * -1;
    this.all.scale.set(1 + sq * 0.55, 1 - sq, 1 + sq * 0.55); this.all.position.y = -0.78 * sq * -1 * -1 - 0.06;
    this.all.rotation.set(this.pit.x + v("pitch"), this.yaw.x, v("roll") + this.lean.x);
    const bk = this.blinkT >= 0 ? Math.sin(Math.min(1, this.blinkT / 0.2) * Math.PI) : 0, up = Math.max(v("up"), bk * 0.88), low = Math.max(v("low"), bk * 0.33);
    this.eyes.forEach((e) => {
      e.ball.rotation.set(-this.ey.x * 0.5, this.ex.x * 0.56, 0); e.ball.scale.setScalar(1);
      e.up.rotation.x = rad(-62 + up * 114); e.low.rotation.x = rad(62 - low * 94); e.low.visible = low > 0.02;
    });
    this.brows.forEach((b, i) => { const s = i ? 1 : -1, on = MathUtils.clamp(v("bs"), 0, 1.2); b.visible = on > 0.03; const p = onBody(s * 22, 33 + v("by") * 7 + (this.mood === "thinking" && s > 0 ? 5 : 0), 1.0); b.position.copy(p); b.scale.setScalar(on); b.rotation.set(0.35, 0, Math.PI / 2 + s * -v("bt") * 0.55 + s * -0.1); });
    this.tuft.forEach((g) => { g.rotation.z = g.userData.rz + this.tip.x * (0.5 + g.userData.i * 0.06) - this.yaw.v * 0.05 + Math.sin(this.t * 1.7 + g.userData.i) * 0.018; g.rotation.x = this.pit.v * 0.05; });
    const wave = this.mood === "waving" ? Math.sin(this.t * 9) * 0.32 : 0, cheer = this.mood === "celebrating" ? Math.sin(this.t * 11) * 0.16 : 0, hold = MathUtils.clamp(v("paper"), 0, 1), on = MathUtils.clamp(this.aimOn.x, 0, 1);
    this.arms.forEach((a, i) => {
      const s = i ? 1 : -1, mine = this.aimSide === s ? on : 0, k = MathUtils.clamp(Math.max(v(i ? "armR" : "armL"), mine), 0, 1.15); a.visible = k > 0.03; a.scale.setScalar(Math.max(0.001, k));
      const X = this.arms[i]; X.position.copy(onBody(s * 84, -16, 0.95)).lerp(new Vector3(s * 0.5, -0.62, 1.2), hold); X.children[0].visible = hold < 0.5; this.hands[i].position.y = 0.44 - hold * 0.44;
      const raised = -s * (this.mood === "celebrating" ? 0.55 : 0.5) - s * (wave + cheer) * (this.mood === "waving" && !i ? 0 : 1), held = s * 0.5;
      a.rotation.z = MathUtils.lerp(MathUtils.lerp(raised, held, hold), -this.aim.x - this.all.rotation.z, mine); a.rotation.x = MathUtils.lerp(0.1, -0.35, hold); a.rotation.y = 0; a.scale.y *= 1 + mine * 0.1;
      this.hands[i].children.forEach((c) => { if (c.userData.f !== undefined) { const f = c.userData.f as number; c.scale.setScalar(f === 0 ? 1 + mine * 0.35 : 1 - mine * 0.75); } });
    });
    this.paper.visible = hold > 0.03; this.paper.scale.setScalar(Math.max(0.001, hold)); this.paper.position.y = -0.68 + hold * 0.08;
    this.u.uGlow.value = MathUtils.clamp(v("glow"), 0, 1.1); this.u.uTime.value = this.still ? 0.2 : this.t; void dt; this.draw();
  }

  private draw() {
    const v = (k: keyof Face) => this.s[k].x, chat = this.talking && !this.still ? 0.28 + 0.34 * Math.abs(Math.sin(this.t * 10.5) * Math.sin(this.t * 6.1 + 1)) : 0, o = MathUtils.clamp(Math.max(v("mo"), chat), 0, 1), w = Math.max(0.12, v("mw")), c = v("mc"), r = MathUtils.clamp(v("mr"), 0, 1), k = v("sk");
    const key = [o, w, c, r, k].map((n) => n.toFixed(2)).join(); if (key === this.mouthKey) return; this.mouthKey = key;
    const x = this.mouthCtx, X = 160, Y = 104, W = w * 118, C = c * 44; x.clearRect(0, 0, 320, 256); x.lineCap = "round"; x.lineJoin = "round";
    const lx = X - W, rx = X + W, ly = Y - C * 0.55 + k * 12, ry = Y - C * 0.55 - k * 16;
    if (o < 0.06) {
      x.strokeStyle = "rgba(255,150,130,.28)"; x.lineWidth = 9; x.beginPath(); x.moveTo(lx, ly + 7); x.quadraticCurveTo(X + k * 14, Y + C + 7, rx, ry + 7); x.stroke();
      x.strokeStyle = INK; x.lineWidth = 11; x.beginPath(); x.moveTo(lx, ly); x.quadraticCurveTo(X + k * 14, Y + C, rx, ry); x.stroke();
    } else {
      const m = new Path2D();
      if (r > 0.5) m.ellipse(X, Y + 10, 26 + W * 0.25, 18 + o * 34, 0, 0, 7);
      else { m.moveTo(lx, ly); m.quadraticCurveTo(X, Y + C * 0.12, rx, ry); m.bezierCurveTo(rx - 2, Y + C * 0.5 + o * 74, X + W * 0.52, Y + C * 0.5 + o * 104, X, Y + C * 0.5 + o * 104); m.bezierCurveTo(X - W * 0.52, Y + C * 0.5 + o * 104, lx + 2, Y + C * 0.5 + o * 74, lx, ly); }
      m.closePath(); const g = x.createLinearGradient(0, Y - 30, 0, Y + 110); g.addColorStop(0, "#1f0306"); g.addColorStop(1, "#5a0d14"); x.fillStyle = g; x.fill(m); x.save(); x.clip(m);
      x.fillStyle = "#e8766f"; x.beginPath(); x.ellipse(X, Y + C * 0.5 + o * 112, W * 0.62 + 10, 20 + o * 34, 0, 0, 7); x.fill(); x.restore();
      x.strokeStyle = "rgba(58,6,11,.9)"; x.lineWidth = 7; x.stroke(m);
    }
    this.mouthTex.needsUpdate = true;
  }
  dispose() { this.dead.forEach((d) => d.dispose()); this.gl.dispose(); }
}
void CREAM;
