/**
 * The outbound service as one small model: six stations round a meeting table, and one red person, the buyer, who travels through them.
 * Loaded after the page is readable (see Stage.tsx). Everything is built from shapes here: no model files, no textures to download.
 * Taha, 2 January 2027: "in that view, you totally understand what the company is and what that thing does", and 3D that does not cost speed.
 * p = where the visitor is: 0 the whole model, 1 to 6 a station, 7 the table.
 */
import {
  BoxGeometry, CanvasTexture, CapsuleGeometry, CatmullRomCurve3, Color, CylinderGeometry, DirectionalLight, ExtrudeGeometry, Group, HemisphereLight, InstancedMesh, LatheGeometry, MathUtils, Matrix4, Mesh, MeshStandardMaterial,
  NeutralToneMapping, PCFShadowMap, PerspectiveCamera, PlaneGeometry, Quaternion, Scene, ShadowMaterial, Shape, SphereGeometry, SplineCurve, SRGBColorSpace, TorusGeometry, TubeGeometry, Vector2, Vector3, WebGLRenderer, type BufferGeometry, type Material,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export const BEATS = 7;
const C = { bone: "#F8F8F8", stone: "#CDCDCF", ink: "#1C1C20", red: "#C4161C", blue: "#0A66C2", felt: "#A5121C", coral: "#DD5A4C" };
const clamp = MathUtils.clamp, lerp = MathUtils.lerp, rad = MathUtils.degToRad;
const ease = (x: number) => { const k = clamp(x, 0, 1); return 1 - Math.pow(1 - k, 4); };
const both = (x: number) => { const k = clamp(x, 0, 1); return k * k * k * (k * (k * 6 - 15) + 10); };
const back = (x: number) => { const k = clamp(x, 0, 1) - 1; return 1 + 2.2 * k * k * k + 1.2 * k * k; };
const part = (k: number, a: number, b: number) => clamp((k - a) / (b - a), 0, 1);

type Station = { g: Group; /** k: how far its little scene has played, 0 to 1 */ play: (k: number, t: number) => void };
// where the stations stand: clockwise from the back left, like the numbers of a clock. Phones get a tall arrangement.
const WIDE = [[-6.9, -6.1], [6.9, -6.1], [12.6, 0.6], [6.9, 6.6], [-6.9, 6.6], [-12.6, 0.6]];
const TALL = [[-3.9, -9.4], [3.9, -9.4], [5.3, -0.6], [3.9, 8.2], [-3.9, 8.2], [-5.3, -0.6]];
// where the buyer stands at each station, seen from the station's middle
const SPOT: [number, number][] = [[0.35, 2.05], [-1.75, 1.35], [-1.9, 1.3], [1.15, 1.15], [-1.95, 1.2]];

function picture(w: number, h: number, draw: (x: CanvasRenderingContext2D) => void) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; }

export class OutboundWorld {
  readonly scene = new Scene(); readonly cam = new PerspectiveCamera(30, 1, 1, 160); private gl: WebGLRenderer; private st: Station[] = []; private k = [1, 1, 1, 1, 1, 1]; private buyer = new Group(); private you = new Group(); private ring!: Mesh; private road!: Mesh; private roadRed!: Mesh; private loop!: Mesh; private curve!: CatmullRomCurve3;
  private m: Record<string, MeshStandardMaterial> = {}; private w = 1; private h = 1; private tall = false; private t = 0; private at = 0; private b = 6; private auto = 15; private dead: { dispose(): void }[] = []; private slow = 0; private frames = 0; private ratio = 1; private top = 0; private mid = 0.085; private key!: DirectionalLight; private p = { x: 0, y: 0 }; private table = new Group(); private poke = -1; private back = [false, false, false, false, false, false]; private was = 6;  private show = [1, 1, 1, 1, 1, 1, 1];
  /** only for the stills: one part alone, in the middle of the picture */ solo = 0; target = 0; pointer = { x: 0, y: 0 }; hover = -1;

  /** Built in small steps with a breath between them, so the page never freezes while the scene is made. */
  static async make(el: HTMLCanvasElement, opts: { keep?: boolean } = {}) {
    const breath = () => new Promise<void>((r) => setTimeout(r, 0)), w = new OutboundWorld(el, opts); await breath(); w.light(); await breath(); const person = w.person(); w.buyer.add(w.mesh(person, "red")); w.you.add(w.mesh(person, "ink")); w.scene.add(w.buyer, w.you);
    for (const f of [() => w.companies(), () => w.reason(), () => w.email(), () => w.linkedin(person), () => w.penn(), () => w.plan()]) { const s = f(); w.st.push(s); w.scene.add(s.g); await breath(); } w.centre(); await breath(); return w;
  }
  /** The shaders are made in the background; the still stays in its place until they are done. */
  async ready() { this.clear(0); this.act(0); this.view(); await this.gl.compileAsync(this.scene, this.cam); }
  private constructor(private el: HTMLCanvasElement, opts: { keep?: boolean } = {}) {
    const gl = (this.gl = new WebGLRenderer({ canvas: el, alpha: true, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: !!opts.keep }));
    gl.setClearColor(0, 0); gl.toneMapping = NeutralToneMapping; gl.toneMappingExposure = 1.02; gl.outputColorSpace = SRGBColorSpace; gl.shadowMap.enabled = true; gl.shadowMap.type = PCFShadowMap;
  }
  private light() {
    // no reflection map: making one froze the page for 1.1 s on a laptop (measured 2 January 2027), and matte shapes do not need it
    const key = (this.key = new DirectionalLight("#fffaf4", 2.35)); key.position.set(-13, 24, 14); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 3.2; key.shadow.bias = -0.0004; key.shadow.normalBias = 0.04; Object.assign(key.shadow.camera, { left: -20, right: 20, top: 17, bottom: -17, near: 2, far: 60 });
    const fill = new DirectionalLight("#ffffff", 0.55); fill.position.set(16, 9, 18); this.scene.add(key, key.target, new HemisphereLight("#ffffff", "#d9d6d0", 1.75), fill);
    for (const [n, c] of Object.entries(C)) this.m[n] = this.keep(new MeshStandardMaterial({ color: c, roughness: n === "red" ? 0.5 : 0.78 }));
    const floor = new Mesh(this.keep(new PlaneGeometry(160, 120)), this.keep(new ShadowMaterial({ color: "#22242c", opacity: 0.19 }))); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; this.scene.add(floor);
  }
  private keep<T extends { dispose(): void }>(x: T) { this.dead.push(x); return x; }
  private mesh(g: BufferGeometry, m: string | Material, cast = true) { const o = new Mesh(g, typeof m === "string" ? this.m[m] : m); o.castShadow = cast; o.receiveShadow = true; return o; }
  private box(w: number, h: number, d: number, m: string | Material, r = 0.07) { return this.mesh(this.keep(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01))), m); }
  private base() { const g = new Group(), p = this.mesh(this.keep(new CylinderGeometry(2.95, 2.95, 0.24, 96)), "bone"); p.position.y = 0.12; const e = this.mesh(this.keep(new CylinderGeometry(3.02, 3.02, 0.1, 96)), "stone"); e.position.y = 0.05; g.add(p, e); return g; }
  /** a turned wooden person, feet at 0, 1.62 high */
  private person() { const v = (x: number, y: number) => new Vector2(x, y), line = new SplineCurve([v(0.36, 0.03), v(0.345, 0.3), v(0.315, 0.62), v(0.29, 0.86), v(0.235, 1.02), v(0.12, 1.1)]).getPoints(20), body = new LatheGeometry([v(0, 0), v(0.33, 0), ...line, v(0, 1.12)], 36), head = new SphereGeometry(0.265, 32, 22); head.translate(0, 1.345, 0); return this.keep(mergeGeometries([body, head])!); }

  // 1. a town of companies. The ones that do not fit sink away, the ones that fit stay, one of them has your buyer
  private companies(): Station {
    const g = this.base(), N = 30, tex = this.keep(picture(128, 192, (x) => { x.fillStyle = "#fff"; x.fillRect(0, 0, 128, 192); x.fillStyle = "#b4b4b9"; for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) x.fillRect(18 + c * 34, 18 + r * 34, 22, 20); })), side = this.keep(new MeshStandardMaterial({ map: tex, roughness: 0.8 })), top = this.keep(new MeshStandardMaterial({ color: "#fff", roughness: 0.8 }));
    const geo = this.keep(new BoxGeometry(0.62, 1, 0.62)); geo.translate(0, 0.5, 0); const im = new InstancedMesh(geo, [side, side, top, top, side, side], N); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; g.add(im);
    const fits = new Set([3, 9, 14, 20, 26]), spots: { x: number; z: number; h: number; fit: boolean; d: number }[] = [];
    for (let i = 0; i < N; i++) { const c = i % 6, r = Math.floor(i / 6), q = Math.sin(i * 91.7) * 43758.5, u = q - Math.floor(q); spots.push({ x: (c - 2.5) * 0.8, z: (r - 2.45) * 0.74 - 0.15, h: 0.62 + u * 1.25, fit: fits.has(i), d: u * 0.35 }); }
    for (let i = 0; i < N; i++) im.setColorAt(i, new Color(fits.has(i) ? "#FFFFFF" : "#D6D6D9"));
    const roof = this.box(0.7, 0.16, 0.7, "red", 0.05); g.add(roof); const M = new Matrix4(), Q = new Quaternion(), V = new Vector3(), S = new Vector3();
    return { g, play: (k) => { spots.forEach((s, i) => { const gone = s.fit ? 0 : both(part(k, 0.05 + s.d, 0.5 + s.d)), up = s.fit ? both(part(k, 0.35, 0.8)) * 0.75 : 0, h = Math.max(0.001, s.h * (1 - gone * 0.93) + up); M.compose(V.set(s.x, 0.24, s.z), Q, S.set(1, h, 1)); im.setMatrixAt(i, M); if (i === 20) { const r = back(part(k, 0.7, 1)); roof.visible = r > 0.02; roof.position.set(s.x, 0.24 + h + 0.08 * r, s.z); roof.scale.setScalar(Math.max(0.001, r)); } }); im.instanceMatrix.needsUpdate = true; } };
  }
  // 2. something that just happened there, under a lens
  private reason(): Station {
    const g = this.base(), b = new Group(); b.position.set(0.35, 0.24, -0.5); b.rotation.x = -0.13; g.add(b);
    const tex = this.keep(picture(640, 760, (x) => { x.fillStyle = "#fff"; x.fillRect(0, 0, 640, 760); x.fillStyle = "#1C1C20"; x.font = "700 82px 'Plus Jakarta Sans', Arial, sans-serif"; x.fillText("We're hiring", 50, 132); x.font = "500 44px 'Plus Jakarta Sans', Arial, sans-serif"; x.fillStyle = "#55555F"; ["Night shift picker", "", "Night shift packer", "Night shift lead", "Forklift driver, nights", "Dock worker, nights"].forEach((t, i) => t && x.fillText(t, 50, [232, 0, 462, 532, 602, 672][i])); }));
    const sheet = this.box(3, 3.56, 0.14, "stone", 0.06); sheet.position.y = 1.78; const face = this.mesh(this.keep(new PlaneGeometry(2.84, 3.38)), this.keep(new MeshStandardMaterial({ map: tex, roughness: 0.85 })), false); face.position.set(0, 1.78, 0.075); b.add(sheet, face);
    const note = this.keep(picture(640, 112, (x) => { x.fillStyle = C.red; x.fillRect(0, 0, 640, 112); x.fillStyle = "#fff"; x.font = "700 52px 'Plus Jakarta Sans', Arial, sans-serif"; x.fillText("11 night jobs in nine days", 28, 75, 590); })), bar = this.mesh(this.keep(new PlaneGeometry(2.72, 0.476)), this.keep(new MeshStandardMaterial({ map: note, roughness: 0.6 })), false); bar.geometry.translate(1.36, 0, 0); bar.position.set(-1.36, 1.99, 0.1); b.add(bar); const foot = this.box(3.3, 0.16, 0.7, "stone", 0.05); foot.position.set(0.35, 0.3, -0.5); g.add(foot);
    const lens = new Group(), rim = this.mesh(this.keep(new TorusGeometry(0.66, 0.085, 18, 64)), "ink"), glass = this.mesh(this.keep(new CylinderGeometry(0.62, 0.62, 0.03, 48)), this.keep(new MeshStandardMaterial({ color: "#fff", transparent: true, opacity: 0.22, roughness: 0.05 })), false), arm = this.mesh(this.keep(new CapsuleGeometry(0.1, 0.95, 8, 18)), "ink"); glass.rotation.x = Math.PI / 2; arm.position.set(0.86, -0.86, 0); arm.rotation.z = Math.PI / 4; lens.add(rim, glass, arm); b.add(lens);
    return { g, play: (k, t) => { const u = both(part(k, 0, 0.62)); lens.position.set(lerp(1.0, 0.92, u), lerp(3.2, 1.98, u) + Math.sin(u * Math.PI) * 0.25, 0.62 + Math.sin(t * 1.3) * 0.02); lens.rotation.z = lerp(0.35, 0, u); bar.scale.x = Math.max(0.001, ease(part(k, 0.55, 1))); } };
  }
  // 3. the envelope opens, a short letter comes up, its first line is about them
  private email(): Station {
    const g = this.base(), e = new Group(); e.position.set(0.45, 0.28, -0.35); e.rotation.x = -0.1; g.add(e); const W = 3.5, H = 2.25;
    const backP = this.box(W, H, 0.08, "stone", 0.05); backP.position.set(0, H / 2, -0.12); e.add(backP);
    const sh = new Shape(); sh.moveTo(-W / 2, 0); sh.lineTo(W / 2, 0); sh.lineTo(W / 2, H); sh.lineTo(0, H * 0.44); sh.lineTo(-W / 2, H); sh.closePath(); const front = this.mesh(this.keep(new ExtrudeGeometry(sh, { depth: 0.07, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 })), "bone"); front.position.z = 0.1; e.add(front);
    const fl = new Shape(); fl.moveTo(-W / 2, 0); fl.lineTo(W / 2, 0); fl.lineTo(0, -H * 0.62); fl.closePath(); const flap = new Group(), fm = this.mesh(this.keep(new ExtrudeGeometry(fl, { depth: 0.05, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.015, bevelSegments: 2 })), "bone"), seal = this.mesh(this.keep(new CylinderGeometry(0.27, 0.27, 0.07, 40)), "red"); seal.rotation.x = Math.PI / 2; seal.position.set(0, -H * 0.5, 0.09); flap.add(fm, seal); flap.position.set(0, H, 0.19); e.add(flap);
    const tex = this.keep(picture(900, 797, (x) => { x.fillStyle = "#fff"; x.fillRect(0, 0, 900, 797); x.fillStyle = C.red; x.fillRect(44, 126, 800, 136); x.textBaseline = "alphabetic"; const line = (t: string, y: number, c = "#1C1C20", w = 500) => { x.fillStyle = c; x.font = `${w} 47px 'Plus Jakarta Sans', Arial, sans-serif`; x.fillText(t, 62, y); }; line("Dana,", 92); line("Eleven night shift jobs went up", 184, "#fff", 600); line("for Grove City in nine days.", 242, "#fff", 600); line("We staffed two pet food", 334); line("warehouses in Ohio last year.", 394); line("Want the plan?", 478); }));
    const letter = new Group(), lp = this.box(3.06, 2.72, 0.05, "bone", 0.03), lf = this.mesh(this.keep(new PlaneGeometry(2.98, 2.64)), this.keep(new MeshStandardMaterial({ map: tex, roughness: 0.9 })), false); lf.position.z = 0.03; letter.add(lp, lf); e.add(letter);
    return { g, play: (k) => { const o = both(part(k, 0, 0.45)); flap.rotation.x = -o * 3.28; flap.position.z = lerp(0.19, -0.14, o); letter.position.set(0, 0.9 + both(part(k, 0.35, 1)) * 1.64, 0.02); } };
  }
  // 4. the same person, met on LinkedIn: two people and a line between them
  private linkedin(person: BufferGeometry): Station {
    const g = this.base(), tex = this.keep(picture(512, 512, (x) => { x.fillStyle = C.blue; x.fillRect(0, 0, 512, 512); x.fillStyle = "#fff"; x.fillRect(96, 200, 72, 216); x.beginPath(); x.arc(132, 130, 42, 0, 7); x.fill(); x.fillRect(214, 200, 68, 216); x.beginPath(); x.moveTo(282, 416); x.lineTo(350, 416); x.lineTo(350, 300); x.quadraticCurveTo(350, 258, 318, 258); x.quadraticCurveTo(282, 258, 282, 304); x.closePath(); x.fill(); x.beginPath(); x.moveTo(282, 232); x.quadraticCurveTo(304, 194, 346, 194); x.quadraticCurveTo(420, 194, 420, 286); x.lineTo(420, 416); x.lineTo(350, 416); x.lineTo(350, 300); x.quadraticCurveTo(350, 258, 318, 258); x.quadraticCurveTo(290, 258, 282, 285); x.closePath(); x.fill(); }));
    const tile = new Group(), bx = this.box(2.5, 2.5, 0.42, "blue", 0.2), f = this.mesh(this.keep(new PlaneGeometry(2.02, 2.02)), this.keep(new MeshStandardMaterial({ map: tex, roughness: 0.6 })), false); f.position.z = 0.215; tile.add(bx, f); tile.position.set(0, 1.5, -1.05); g.add(tile);
    const host = this.mesh(person, "ink"); host.position.set(-1.15, 0.24, 1.15); g.add(host); const link = this.mesh(this.keep(new CylinderGeometry(0.06, 0.06, 1, 20)), "blue"); link.geometry.translate(0, 0.5, 0); link.rotation.z = -Math.PI / 2; link.position.set(-0.8, 1.0, 1.15); g.add(link);
    const ok = new Group(), coin = this.mesh(this.keep(new CylinderGeometry(0.3, 0.3, 0.09, 40)), "bone"); coin.rotation.x = Math.PI / 2; const a = this.box(0.2, 0.07, 0.06, "blue", 0.02), b = this.box(0.34, 0.07, 0.06, "blue", 0.02); a.position.set(-0.09, -0.05, 0.06); a.rotation.z = -0.8; b.position.set(0.06, 0, 0.06); b.rotation.z = 0.85; ok.add(coin, a, b); ok.position.set(0, 1.62, 1.15); g.add(ok);
    return { g, play: (k, t) => { link.scale.y = Math.max(0.001, both(part(k, 0.15, 0.65)) * 1.6); const o = back(part(k, 0.65, 1)); ok.visible = o > 0.02; ok.scale.setScalar(Math.max(0.001, o)); host.rotation.z = Math.sin(t * 1.5) * 0.02; } };
  }
  // 5. Penn, our AI agent: a question comes in, an answer goes out
  private penn(): Station {
    const g = this.base(), all = new Group(); all.position.set(0.55, 1.42, -0.25); g.add(all); const felt = this.m.felt, body = this.mesh(this.keep(new SphereGeometry(1.24, 56, 40)), felt); body.scale.set(1.05, 0.94, 1); all.add(body);
    ([[-0.25, 0.75, 1], [0.25, -0.75, 1], [0, 0, 1.3]] as const).forEach(([x, r, s]) => { const p = this.mesh(this.keep(new SphereGeometry(0.19, 24, 18)), "coral"); p.scale.set(0.85, 1.4 * s, 0.75); p.position.set(x, 1.2 - Math.abs(x) * 0.25, 0); p.rotation.z = r; all.add(p); });
    const white = this.keep(new MeshStandardMaterial({ color: "#FFFDF9", roughness: 0.3 })), navy = this.keep(new MeshStandardMaterial({ color: "#16203a", roughness: 0.2 })), eyes: Group[] = [], lids: Mesh[] = [];
    for (const s of [-1, 1]) { const e = new Group(); e.position.set(s * 0.47, 0.2, 1.0); e.rotation.y = s * 0.3; const ball = this.mesh(this.keep(new SphereGeometry(0.33, 32, 24)), white, false), look = new Group(), pu = this.mesh(this.keep(new SphereGeometry(0.175, 24, 18)), navy, false); pu.scale.z = 0.4; pu.position.z = 0.29; const gl = this.mesh(this.keep(new SphereGeometry(0.045, 12, 10)), white, false); gl.position.set(-0.06, 0.07, 0.36); look.add(pu, gl); const lid = this.mesh(this.keep(new SphereGeometry(0.355, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2)), felt, false); e.add(ball, look, lid); all.add(e); eyes.push(look); lids.push(lid); }
    const mouth = this.mesh(this.keep(new TorusGeometry(0.24, 0.035, 10, 32, Math.PI * 0.72)), this.keep(new MeshStandardMaterial({ color: "#3a060b", roughness: 0.9 })), false); mouth.position.set(0, -0.2, 1.16); mouth.rotation.set(0.14, 0, Math.PI * 1.14); all.add(mouth);
    const bubble = (w: number, m: string, text: string, ink: string, tail: number) => { const b = new Group(), q = this.box(w, 0.74, 0.2, m, 0.16), tl = this.box(0.24, 0.24, 0.16, m, 0.03); tl.rotation.z = Math.PI / 4; tl.position.set(tail * (w / 2 - 0.34), -0.36, 0); b.add(q, tl); const t = this.mesh(this.keep(new PlaneGeometry(w - 0.16, 0.6)), this.keep(new MeshStandardMaterial({ transparent: true, roughness: 0.8, map: this.keep(picture(Math.round((w - 0.16) * 260), 156, (x) => { x.fillStyle = C[ink as keyof typeof C]; x.textAlign = "center"; x.font = "600 62px 'Plus Jakarta Sans', Arial, sans-serif"; x.fillText(text, ((w - 0.16) * 260) / 2, 99, (w - 0.16) * 250); })) })), false); t.position.z = 0.106; b.add(t); g.add(b); return b; };
    const ask = bubble(1.95, "bone", "Sure, send it.", "ink", -1), say = bubble(2.1, "ink", "Thursday, 2:30?", "bone", 1);
    return { g, play: (k, t) => { const a = back(part(k, 0.05, 0.35)), s = back(part(k, 0.55, 0.9)), wait = part(k, 0.35, 0.55) * (1 - part(k, 0.55, 0.7)); ask.visible = a > 0.02; ask.scale.setScalar(Math.max(0.001, a)); ask.position.set(-1.7, 2.8, 0.75); say.visible = s > 0.02; say.scale.setScalar(Math.max(0.001, s)); say.position.set(1.7, 3.3, 0.5);
      const bl = t % 4.1 < 0.16 ? Math.sin(((t % 4.1) / 0.16) * Math.PI) : 0, lx = k < 0.55 ? -0.5 : 0.25, ly = wait > 0.05 ? 0.35 : 0; eyes.forEach((e) => { e.rotation.y = lerp(e.rotation.y, lx, 0.12); e.rotation.x = lerp(e.rotation.x, -ly, 0.12); }); lids.forEach((l) => (l.rotation.x = rad(-58 + bl * 95))); all.position.y = 1.42 + Math.sin(t * 1.9) * 0.025; all.rotation.x = lerp(all.rotation.x, this.tall && this.at < 0.5 ? -0.42 : 0, 0.08); all.rotation.y = lerp(all.rotation.y, k < 0.55 ? -0.22 : 0.06, 0.07); } };
  }
  // 6. what worked grows, what did not goes
  private plan(): Station {
    const g = this.base(), foot = this.box(4.1, 0.2, 1.3, "stone", 0.07); foot.position.set(0, 0.34, -0.1); g.add(foot); const H0 = [1.5, 2.1, 1.25, 1.7], H1 = [0.32, 1.9, 3.35, 0.22], bars = H0.map((_, i) => { const b = this.box(0.68, 1, 0.68, i === 2 ? "ink" : "bone", 0.06); b.geometry.translate(0, 0.5, 0); b.position.set((i - 1.5) * 0.95, 0.44, -0.1); g.add(b); return b; });
    return { g, play: (k) => bars.forEach((b, i) => { b.scale.y = lerp(H0[i], H1[i], both(part(k, 0.1 + i * 0.1, 0.65 + i * 0.1))); }) };
  }
  // the middle: the call
  private centre() {
    const g = this.table, top = this.mesh(this.keep(new CylinderGeometry(1.25, 1.25, 0.14, 72)), "bone"), leg = this.mesh(this.keep(new CylinderGeometry(0.16, 0.34, 0.9, 32)), "stone"), cal = new Group(); top.position.y = 0.97; leg.position.y = 0.45; g.add(top, leg);
    const page = this.box(1.02, 1.06, 0.1, "bone", 0.05), day = this.mesh(this.keep(new PlaneGeometry(0.98, 1.02)), this.keep(new MeshStandardMaterial({ map: this.keep(picture(256, 266, (x) => { x.fillStyle = "#fff"; x.fillRect(0, 0, 256, 266); x.fillStyle = C.red; x.fillRect(0, 0, 256, 70); x.fillStyle = "#fff"; x.textAlign = "center"; x.font = "700 44px 'Plus Jakarta Sans', Arial, sans-serif"; x.fillText("THU", 128, 51); x.fillStyle = "#1C1C20"; x.font = "700 142px 'Plus Jakarta Sans', Arial, sans-serif"; x.fillText("14", 126, 216); })), roughness: 0.85 })), false); day.position.z = 0.056; cal.add(page, day); cal.position.set(0, 1.57, 0); cal.rotation.x = -0.16; g.add(cal);
    this.ring = this.mesh(this.keep(new TorusGeometry(2.65, 0.05, 10, 120)), "red", false); this.ring.rotation.x = Math.PI / 2; this.ring.position.y = 0.03; g.add(this.ring); this.scene.add(g); this.you.position.set(-1.75, 0, 0.35);
  }
  private place() {
    const P = this.tall ? TALL : WIDE; this.st.forEach((s, i) => s.g.position.set(P[i][0], 0, P[i][1])); const at = (i: number) => new Vector3(P[i][0] + SPOT[i][0], 0.24, P[i][1] + SPOT[i][1]); const end = new Vector3(1.75, 0, 0.35);
    this.curve = new CatmullRomCurve3([at(0), at(1), at(2), at(3), at(4), end], false, "catmullrom", 0.35); const flat = (c: CatmullRomCurve3, r: number, y: number) => { const q = new CatmullRomCurve3(c.getPoints(160).map((v) => new Vector3(v.x, y, v.z))); return new TubeGeometry(q, 320, r, 6); };
    for (const o of [this.road, this.roadRed, this.loop]) if (o) { o.geometry.dispose(); this.scene.remove(o); }
    this.road = this.mesh(flat(this.curve, 0.07, 0.02), "stone", false); this.roadRed = this.mesh(flat(this.curve, 0.075, 0.035), "red", false); const s6 = new Vector3(P[5][0] + 0.6, 0, P[5][1] + 2.2); this.loop = this.mesh(flat(new CatmullRomCurve3([new Vector3(-2.6, 0, 0.6), s6, new Vector3(P[0][0] - 2.3, 0, P[0][1] + 2)], false, "catmullrom", 0.4), 0.05, 0.02), "stone", false);
    this.scene.add(this.road, this.roadRed, this.loop);
  }
  /** top: where the words of the opening end, in px. The whole model is fitted into the room under it. */
  size(w: number, h: number, dpr = window.devicePixelRatio || 1, top = h * 0.4) { if (!w || !h) return; this.top = top; const tall = w / h < 0.9; this.w = w; this.h = h; this.ratio = Math.max(1.3, Math.min(dpr, w < 700 ? 1.6 : 1.75)); this.gl.setPixelRatio(this.ratio); this.gl.setSize(w, h, false); this.cam.aspect = w / h; if (tall !== this.tall || !this.curve) { this.tall = tall; this.place(); } this.view(); }

  private shot(i: number, pos: Vector3, to: Vector3) { // camera and what it looks at, for one beat
    const T = Math.tan(rad(15)) * this.cam.aspect; if (i === 0) { const room = Math.max(180, this.h - this.top - 44), full = this.tall ? 9.3 : 17.2, half = full * Math.max(1, (this.w * (this.tall ? 1.24 : 0.405)) / room), d = half / T; this.mid = (this.top + room * 0.54 - this.h / 2 - this.w * (this.tall ? 0.19 : 0.049) * (full / half)) / this.h; const up = rad(this.tall ? 47 : 27); to.set(0, 0.6, this.tall ? -0.4 : 0.4); pos.set(0, Math.sin(up) * d, Math.cos(up) * d).add(to); return; }
    const half = this.solo ? 4.25 : this.tall ? 3.7 : Math.max(5.7, 6.5 * Math.min(1, this.cam.aspect / 1.5), 4.5 * this.cam.aspect), P = this.tall ? TALL : WIDE; if (i === 7) { const d = (this.solo ? 3.6 : this.tall ? 5.2 : 7.4) / T, up = rad(21); to.set(0, 1.1, 0); pos.set(0, Math.sin(up) * d, Math.cos(up) * d).add(to); return; }
    const d = half / T, up = rad(17), yaw = [0.2, -0.16, -0.2, 0.16, 0.2, 0.14][i - 1]; to.set(P[i - 1][0], 1.95, P[i - 1][1]); pos.set(Math.sin(yaw) * Math.cos(up) * d, Math.sin(up) * d, Math.cos(yaw) * Math.cos(up) * d).add(to);
  }
  private A = new Vector3(); private B = new Vector3(); private Ta = new Vector3(); private Tb = new Vector3();
  private view() {
    const p = clamp(this.at, 0, BEATS), i = Math.min(BEATS - 1, Math.floor(p)), f = both(part(p - i, 0.28, 0.72)); this.shot(i, this.A, this.Ta); this.shot(i + 1, this.B, this.Tb); this.A.lerp(this.B, f); this.Ta.lerp(this.Tb, f); this.A.y += Math.sin(f * Math.PI) * (i === 0 ? 0 : 2.2);
    // the shadow picture covers what the camera sees, so it stays fine when you come close
    const close = this.solo ? 1 : i === 0 ? f : 1, sh = this.key.shadow.camera, sz = lerp(this.tall ? 17 : 19.5, 8.5, close), cx = this.Ta.x * close, cz = this.Ta.z * close; this.key.target.position.set(cx, 0, cz); this.key.position.set(cx - 13, 24, cz + 14); this.key.target.updateMatrixWorld(); if (Math.abs(sh.right - sz) > 0.01) { sh.left = sh.bottom = -sz; sh.right = sh.top = sz; sh.updateProjectionMatrix(); }
    this.cam.position.copy(this.A); this.cam.position.x += this.p.x * (p < 1 ? 1.6 : 0.7); this.cam.position.y += this.p.y * -0.5; this.cam.lookAt(this.Ta); const near = i === 0 ? f : 1, sx = this.tall || this.solo ? 0 : 0.2 * near, sy = this.solo ? -0.03 : this.tall ? lerp(this.mid, -0.15, near) : lerp(this.mid, 0.03, near);
    this.cam.setViewOffset(this.w, this.h, -sx * this.w, -sy * this.h, this.w, this.h); this.cam.updateProjectionMatrix(); this.cam.updateMatrixWorld();
  }
  /** Parts that stand between the camera and the one you are looking at step aside (7th = the table). */
  private clear(dt: number) {
    const i = Math.round(this.at), P = this.tall ? TALL : WIDE, z = i < 1 ? 99 : i === 7 ? 0.35 : P[i - 1][1];
    for (let n = 0; n < 7; n++) { const nz = n === 6 ? 0.35 : P[n][1], want = this.solo ? (n === this.solo - 1 ? 1 : 0) : n === i - 1 || (nz < z + 1.5 && (this.tall || i < 1 || (n === 6 ? 0 : P[n][0]) > (i === 7 ? 0 : P[i - 1][0]) - 3)) ? 1 : 0, s = (this.show[n] = dt ? clamp(this.show[n] + Math.sign(want - this.show[n]) * dt * 3.2, 0, 1) : want), k = both(s), g = n === 6 ? this.table : this.st[n].g; g.visible = k > 0.01; g.scale.setScalar(Math.max(0.001, k)); }
    this.you.visible = this.table.visible; const sitting = this.b > 5.6; if (sitting) this.buyer.visible = this.table.visible; else this.buyer.visible = true;
    if (this.solo) { this.you.visible = this.solo === 7; this.buyer.visible = this.solo !== 6; for (const o of [this.road, this.roadRed, this.loop]) o.visible = false; }
  }
  /** where a label of station i belongs on the screen, in px */
  private V = new Vector3();
  label(i: number) { const P = this.tall ? TALL : WIDE; this.V.set(P[i][0], 0, P[i][1] + 3.1).project(this.cam); return { x: (this.V.x * 0.5 + 0.5) * this.w, y: (-this.V.y * 0.5 + 0.5) * this.h }; }
  /** the red figure's head, for the tag that walks along with it; null while it is growing out of the crowd */
  tag() { if (this.buyer.scale.x < 0.9) return null; this.V.copy(this.buyer.position); this.V.y += this.tall ? 2.1 : 2.0; this.V.project(this.cam); return { x: (this.V.x * 0.5 + 0.5) * this.w, y: (-this.V.y * 0.5 + 0.5) * this.h }; }
  play(i: number) { this.poke = i; this.k[i] = 0; }

  private act(t: number, calm = false) {
    const b = this.b, seg = clamp(b - 1, 0, 5) / 5; this.curve.getPoint(seg, this.V); const walking = !calm && Math.abs(b - Math.round(b)) > 0.03 && b < 6; this.buyer.position.set(this.V.x, this.V.y + (walking ? Math.abs(Math.sin(t * 9)) * 0.12 : 0), this.V.z); this.buyer.rotation.z = walking ? Math.sin(t * 9) * 0.05 : 0; const born = this.at < 0.5 && b < 1.02 ? back(part(this.k[0], 0.62, 0.95)) : 1; this.buyer.scale.setScalar(Math.max(0.001, (calm ? 1 : born) * (this.tall ? 1.15 : 1.1))); this.you.scale.setScalar(this.tall ? 1.15 : 1.1);
    const n = this.roadRed.geometry.index!.count, drawn = this.target < 0.35 ? 1 : seg; this.roadRed.geometry.setDrawRange(0, Math.floor((n * drawn) / 36) * 36); this.roadRed.visible = drawn > 0.004 && !this.solo; const met = clamp((b - 5.85) * 7, 0, 1); this.ring.visible = met > 0.01; this.ring.scale.setScalar(lerp(0.72, 1, ease(met))); this.st.forEach((s, i) => s.play(this.k[i], t)); this.loop.visible = !this.solo && (this.at < 0.6 || this.at > 5.4);
  }
  /** One frame. dt in seconds. */
  tick(dt: number) {
    dt = Math.min(dt, 0.06); this.t += dt; this.at += (this.target - this.at) * (1 - Math.exp(-dt * 9)); this.p.x += (this.pointer.x - this.p.x) * Math.min(1, dt * 3); this.p.y += (this.pointer.y - this.p.y) * Math.min(1, dt * 3);
    let want: number; if (this.target < 0.35) { this.auto += dt; const T = this.auto % 19.2, step = 2.15, end = 17.6; want = T < step * 5 ? 1 + Math.floor(T / step) : T < end ? 6 : 1; if (T > end && this.b > 5.9) { this.b = 1; this.back[0] = true; this.was = 1; } const near = Math.round(this.b); if (near !== this.was && Math.abs(this.b - near) < 0.3) { this.was = near; if (near < 6) this.back[near - 1] = true; else this.back[5] = true; } } else { this.auto = 13; want = clamp(Math.round(this.target), 1, 6); }
    const gap = want - this.b, sp = Math.max(0.95, Math.abs(gap) * 1.5); this.b += Math.sign(gap) * Math.min(Math.abs(gap), sp * dt);
    for (let i = 0; i < 6; i++) { if (this.target < 0.35 && this.hover < 0) { if (this.back[i]) { this.k[i] = Math.max(0, this.k[i] - dt / 0.3); if (!this.k[i]) this.back[i] = false; } else this.k[i] = Math.min(1, this.k[i] + dt / 1.7); continue; } const on = this.target < 0.35 ? (i < 5 && this.b > i + 0.72 || (this.b === 6 && i < 5)) : Math.round(this.target) >= i + 1; if (i === this.hover && this.poke === i) this.k[i] = Math.min(1, this.k[i] + dt / 1.6); else if (on) { this.k[i] = Math.min(1, this.k[i] + dt / 1.7); } else if (!(i === 5 && this.target < 0.35 && this.b > 5)) this.k[i] = Math.max(0, this.k[i] - dt / 0.5); }
    this.clear(dt); this.act(this.t); this.view(); this.gl.render(this.scene, this.cam);
    if (dt > 0.03) this.slow++; if (++this.frames === 50) { if (this.slow > 22 && this.ratio > 1) { this.ratio = Math.max(1, this.ratio - 0.4); this.gl.setPixelRatio(this.ratio); this.gl.setSize(this.w, this.h, false); } this.frames = this.slow = 0; }
  }
  /** The finished picture for one beat: stills, and people who switched motion off. */
  still(p: number) { this.at = this.target = p; this.b = p === 0 ? 6 : clamp(p, 1, 6); this.k.fill(1); this.p.x = this.p.y = 0; this.clear(0); for (let j = 0; j < 40; j++) this.act(1); this.act(1, true); this.view(); this.gl.render(this.scene, this.cam); return this.el; }
  get info() { return { calls: this.gl.info.render.calls, triangles: this.gl.info.render.triangles, ratio: this.ratio }; }
  dispose() { this.dead.forEach((d) => d.dispose()); for (const o of [this.road, this.roadRed, this.loop]) o?.geometry.dispose(); this.gl.dispose(); }
}
