"use client";
import type * as T from "three";
import { FreeButton, Scene } from "../kit/kit";
import { tags } from "./three/does";
import { personShape, studio, useWorld } from "./three/world";
import "./new.css";
import "./L.css";

/** L. THE SHADOW. Four small people in a white room, and on the wall behind them the shadow of thirty. It grows in once, then follows the cursor as if you held the lamp.
 *  The shadow is drawn, person by person (a distance field in the wall's shader), because a real one melts into a hedge. Built 2027-01-01. The only one with its own headline. */
const N = 30;
const PERSON = `float person(vec2 p){ float h=length(p-vec2(0.,1.345))-.265; vec2 q=vec2(abs(p.x),p.y-.3); float b=(.35-.235)/.56,a=sqrt(1.-b*b),k=dot(q,vec2(-b,a)); float c=k<0.?length(q)-.35:k>a*.56?length(q-vec2(0.,.56))-.235:dot(q,vec2(a,b))-.35; return min(h,max(c,-p.y-.4)); }`;
export default function HeroL() {
  const stage = useWorld(async (w) => {
    const { THREE, scene, camera } = w; await studio(w, 0.5);
    const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 3.7) * 43758.5; return x - Math.floor(x); };
    const uni = { uP: { value: Array.from({ length: N }, () => new THREE.Vector4()) }, uC: { value: new THREE.Vector2(6, 5) }, uT: { value: new THREE.Color("#2a2324") } };
    const vs = `varying vec3 vW; void main(){ vec4 m=modelMatrix*vec4(position,1.); vW=m.xyz; gl_Position=projectionMatrix*viewMatrix*m; }`, room = (body: string) => new THREE.ShaderMaterial({ uniforms: uni, vertexShader: vs, fragmentShader: `varying vec3 vW; uniform vec4 uP[${N}]; uniform vec2 uC; uniform vec3 uT; ${PERSON} float grain(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453)-.5; }
      void main(){ vec3 c, r=vec3(0.); ${body} float lit=(1.-r.x*.5)*(1.-r.y*.36)*(1.-r.z*.24); c=mix(uT,c,lit); c+=grain(gl_FragCoord.xy)*.012; gl_FragColor=vec4(pow(c,vec3(1.)),1.);
      }` });
    const loop = (inner: string) => `for(int i=0;i<${N};i++){ vec4 q=uP[i]; if(q.z<.02) continue; float s=q.y; ${inner} }`;
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(160, 80), room(`float g=length((vW.xy-uC)/vec2(19.,13.)); c=mix(vec3(.955,.95,.94),vec3(.70,.69,.685),smoothstep(.1,1.9,g)); ${loop("float d=person(vec2((vW.x-q.x)/s,vW.y/(s*q.z)))*s, soft=.05+.05*q.w+vW.y*.008; float e=1.-smoothstep(-soft,soft,d); if(q.w<.5) r.x=max(r.x,e); else if(q.w<1.5) r.y=max(r.y,e); else r.z=max(r.z,e);")}`)); scene.add(wall);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(160, 60), room(`float g=length((vW.xz-vec2(uC.x,7.))/vec2(21.,17.)); c=mix(vec3(.925,.92,.91),vec3(.64,.63,.625),smoothstep(.1,1.7,g)); ${loop("float d=abs(vW.x-q.x)-.34*s, f=1.-smoothstep(0.,2.6,vW.z); float e=(1.-smoothstep(-.1,.1,d))*f*f*min(1.,q.z*2.); if(q.w<.5) r.x=max(r.x,e); else if(q.w<1.5) r.y=max(r.y,e); else r.z=max(r.z,e);")}`)); floor.rotation.x = -Math.PI / 2; floor.position.z = 30; scene.add(floor);
    const own = new THREE.Mesh(new THREE.PlaneGeometry(60, 12), new THREE.ShadowMaterial({ color: "#2a2324", opacity: 0.42 })); own.rotation.x = -Math.PI / 2; own.position.set(0, 0.012, 6.05); own.receiveShadow = true; scene.add(own);
    const few = new THREE.InstancedMesh(await personShape(THREE), new THREE.MeshStandardMaterial({ color: "#c9151c", roughness: 0.48 }), 4); few.castShadow = true; few.frustumCulled = false; scene.add(few);
    const lamp = new THREE.DirectionalLight("#fff8ee", 2.3); lamp.castShadow = true; lamp.shadow.mapSize.set(2048, 2048); lamp.shadow.radius = 6; lamp.shadow.bias = -0.0005; Object.assign(lamp.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 60 }); scene.add(lamp, lamp.target);
    let narrow = false, cx = 6; const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), put = (m: T.InstancedMesh, i: number, x: number, z: number, s: number, r: number) => { Q.setFromEuler(E.set(0, 0, r)); M.compose(new THREE.Vector3(x, 0, z), Q, new THREE.Vector3(s, s, s)); m.setMatrixAt(i, M); };
    const ease = (x: number) => { const k = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - k, 4); };
    // three rows of ten, the back row tallest and palest; each person keeps a shoulder's distance, so every one can be counted
    const crowd = Array.from({ length: N }, (_, i) => { const row = i % 3, n = Math.floor(i / 3); return { row, at: (n + 0.5 + (row === 1 ? 0.5 : row === 2 ? 0.22 : 0)) / 10.3 - 0.5, h: [2.05, 2.95, 3.9][row] + (rnd(i) - 0.5) * 0.5, a: rnd(i + 50) * 6.28, far: [0.5, 1, 1.6][row] }; });
    const V = new THREE.Vector3(), seats = [[6, 3], [13, 9], [20, 17], [25, 22]], sit = [0, 0, 0, 0]; let next = 4.6, which = 0;
    return {
      size() { narrow = w.w < 760; cx = narrow ? 0 : 6.5; camera.fov = narrow ? 30 : 24; uni.uC.value.set(cx, narrow ? 4 : 5); },
      frame(t) {
        camera.position.set((narrow ? 0 : 0.4) + w.p.x * 0.5, 3.7, narrow ? 31 : 33); camera.lookAt(narrow ? 0 : 0.4, narrow ? 5.2 : 4.75, 0);
        const lean = w.p.on ? -w.p.x * 1.5 : w.calm ? 0 : Math.sin(t * 0.35) * 0.4, tall = 1 - (w.p.on ? w.p.y * 0.1 : 0), wide = narrow ? 11.5 : 17.5, k = narrow ? 0.7 : 1;
        lamp.position.set(cx - lean * 5, 9.5, 27); lamp.target.position.set(cx, 0, 8);
        const X = [-1.6, -0.5, 0.62, 1.68], Z = [8.7, 9.5, 9.2, 8.4]; for (let i = 0; i < 4; i++) put(few, i, cx + X[i], Z[i], 1 + (i % 2) * 0.07, w.calm ? 0 : Math.sin(t * 0.8 + i * 2) * 0.018); few.instanceMatrix.needsUpdate = true;
        crowd.forEach((c, i) => { const off = Math.abs(c.at) * 2, up = w.calm ? 1 : ease((t - 0.3 - off * 0.8 - c.row * 0.18) / 1.1), s = c.h * k * (1 - off * off * 0.26); uni.uP.value[i].set(cx + c.at * wide + lean * c.far + (w.calm ? 0 : Math.sin(t * 0.6 + c.a) * 0.03), s, up * tall, c.row); });
        // four of them say what they do, one in each quarter; one changes at a time
        if (t > next && !w.calm) { which = (which + 1) % 4; sit[which] = (sit[which] + 1) % 2; next = t + 1.9; } camera.updateMatrixWorld(); const say = tags(w.host, w.w); seats.forEach((q, s) => { const i = q[sit[s]], v = uni.uP.value[i], on = (w.calm || t > 2) && !(narrow && s % 2 === 1); V.set(v.x, 1.63 * v.y * v.z, 0).project(camera); say(s, i, (V.x * 0.5 + 0.5) * w.w, (-V.y * 0.5 + 0.5) * w.h - 6, on); });
      },
    };
  });
  return (
    <Scene className="hs heroL" label="First screen" at={0}>
      <div className="heroL-stage" ref={stage} role="img" aria-label="Four small red figures in a white room. Behind them, on the wall, the shadow of thirty people.">{[0, 1, 2, 3].map((s) => <p key={s} className="hs-tag" data-tag="" aria-hidden="true" />)}</div>
      <div className="k-in heroL-words" data-penn-stage="">
        <h1 className="k-h1">You&rsquo;re a small company. <br />You don&rsquo;t have to look like one.</h1>
        <p className="hs-line">Emails, LinkedIn, articles, films and AI search, done for you. It&rsquo;s the last marketing team you&rsquo;ll ever hire.</p>
        <FreeButton />
      </div>
    </Scene>
  );
}
