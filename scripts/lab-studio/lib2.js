import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
export { THREE, RoundedBoxGeometry };
export const mat = (color, roughness = 0.9, o = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...o });
export const tex = async (u) => { const t = await new THREE.TextureLoader().loadAsync(u); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t; };
/** Soft light by averaging: each pass has one lamp, moved over a window (key) or the sky (dome). key={pos,size,look,k,color}, box = half size of what throws shadows */
export async function shoot({ scene, w, h, samples, key, dome = 1.1, domeCol = "#fffaf2", share = 0.5, cam, exposure = 1, box = 8, centre = [0, 0, 0], ambient = 0.18, lens = 0, focus = 10, clear = null, frames = 0, onFrame = null, noise = 1 }) {
  const r = new THREE.WebGLRenderer({ antialias: false, alpha: true, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(w, h); document.body.append(r.domElement); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping;
  const c = new THREE.Vector3(...centre), L = new THREE.DirectionalLight("#fff", 1); L.castShadow = true; L.shadow.mapSize.set(4096, 4096); L.shadow.bias = -0.0002; L.shadow.normalBias = 0.012; Object.assign(L.shadow.camera, { left: -box, right: box, top: box, bottom: -box, near: 1, far: 80 }); L.target.position.copy(c); scene.add(L, L.target, new THREE.AmbientLight("#ffffff", ambient));
  if (clear) scene.background = new THREE.Color(clear);
  const o = { type: THREE.FloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }, one = new THREE.WebGLRenderTarget(w, h, { ...o, type: THREE.HalfFloatType, samples: 4 }), acc = new THREE.WebGLRenderTarget(w, h, o);
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { t: { value: one.texture }, a: { value: 1 / samples } }, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: "varying vec2 v;uniform sampler2D t;uniform float a;void main(){gl_FragColor=texture2D(t,v)*a;}", blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor, depthTest: false, depthWrite: false, transparent: true })), S2 = new THREE.Scene(), C2 = new THREE.Camera(); q.frustumCulled = false; S2.add(q);
  const hal = (i, b) => { let f = 1, x = 0; while (i > 0) { f /= b; x += f * (i % b); i = Math.floor(i / b); } return x; };
  const kp = new THREE.Vector3(...key.pos), dir = kp.clone().sub(c).normalize(), ux = new THREE.Vector3(0, 1, 0).cross(dir).normalize(), uy = dir.clone().cross(ux), base = cam.position.clone(), look = new THREE.Vector3(...cam.userData.look), t0 = performance.now();
  r.autoClear = false; const base0 = q.material;
  for (let fr = 0; fr < Math.max(1, frames); fr++) {
  if (onFrame) onFrame(frames ? fr / (frames - 1) : 1, fr); q.material = base0; r.setRenderTarget(acc); r.setClearColor(0, 0); r.clear();
  const nk = Math.round(samples * share), nd = samples - nk;
  for (let i = 0; i < samples; i++) {
    const isK = i < nk, j = (isK ? i : i - nk) + 1, a = hal(j, 2), b = hal(j, 3);
    if (isK) { L.position.copy(kp).addScaledVector(ux, (a - 0.5) * key.size).addScaledVector(uy, (b - 0.5) * key.size); L.color.set(key.color || "#fff1df"); L.intensity = (key.k * samples) / nk; }
    else { const ph = a * 6.2832, y = Math.sqrt(1 - b * 0.96), s = Math.sqrt(1 - y * y); const D = new THREE.Vector3(Math.cos(ph) * s, y, Math.sin(ph) * s); if (key.domeUp) D.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...key.domeUp).normalize())); L.position.copy(c).addScaledVector(D, 30); L.color.set(domeCol); L.intensity = (dome * samples) / nd; }
    if (lens) { const p = hal(i + 1, 5) * 6.2832, m = Math.sqrt(hal(i + 1, 7)) * lens; cam.position.copy(base).add(new THREE.Vector3(Math.cos(p) * m, Math.sin(p) * m, 0)); cam.lookAt(look); }
    cam.setViewOffset(w, h, hal(i + 1, 2) - 0.5, hal(i + 1, 3) - 0.5, w, h); cam.updateMatrixWorld();
    r.setRenderTarget(one); r.setClearColor(0, 0); r.clear(); r.render(scene, cam); r.setRenderTarget(acc); r.render(S2, C2); if (i % 12 === 0) await new Promise((k) => setTimeout(k, 0));
  }
  r.setRenderTarget(null); r.setClearColor(0, 0); r.clear();
  q.material = new THREE.ShaderMaterial({ uniforms: { t: { value: acc.texture }, e: { value: exposure } }, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: `varying vec2 v;uniform sampler2D t;uniform float e;
    vec3 neutral(vec3 c){float S=.8-.04,D=.15;float x=min(c.r,min(c.g,c.b));float o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<S)return c;float d=1.-S;float n=1.-d*d/(p+d-S);c*=n/p;float g=1.-1./(D*(p-n)+1.);return mix(c,vec3(n),g);}
    void main(){vec4 c=texture2D(t,v);vec3 k=neutral(c.rgb*e/max(c.a,.001));k=mix(k*12.92,1.055*pow(max(k,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,k));float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;gl_FragColor=vec4(k+n*.006,c.a);}`, blending: THREE.NoBlending, depthTest: false });
  r.render(S2, C2); if (frames) await window.save(fr, r.domElement.toDataURL("image/png")); }
  return Math.round(performance.now() - t0);
}
export const camera = (fov, w, h, pos, look) => { const c = new THREE.PerspectiveCamera(fov, w / h, 0.1, 200); c.position.set(...pos); c.lookAt(...look); c.userData.look = look; return c; };
