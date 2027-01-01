"use client";
import { useEffect, useRef } from "react";
import type * as T from "three";
/** One small 3D stage for the first screens J, K and L. It loads three.js only when it is needed, draws only while it is on screen, stops when the tab is
 *  hidden, and with reduced motion draws the finished picture once. No WebGL: `host` keeps data-gl="no" and the css shows the still picture instead. */
export type World = { THREE: typeof T; scene: T.Scene; camera: T.PerspectiveCamera; renderer: T.WebGLRenderer; host: HTMLElement; w: number; h: number; calm: boolean; /** pointer, -1 to 1, eased; on = it is over the stage */ p: { x: number; y: number; on: boolean; px: number; py: number } };
export type Play = { frame: (t: number, dt: number) => void; size?: () => void; end?: () => void };
export function useWorld(build: (w: World) => Promise<Play> | Play) {
  const ref = useRef<HTMLDivElement | null>(null), make = useRef(build);
  useEffect(() => {
    const host = ref.current; if (!host) return;
    let dead = false, stop = () => {};
    (async () => {
      const THREE = await import("three"); if (dead) return;
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let renderer: T.WebGLRenderer;
      try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" }); } catch { host.dataset.gl = "no"; return; }
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, host.clientWidth < 700 ? 2 : 1.75)); renderer.setClearColor(0xffffff, 0); renderer.toneMapping = THREE.NeutralToneMapping; renderer.shadowMap.enabled = true;
      const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(26, 1, 0.1, 200), area = host.closest("section") ?? host;
      const w: World = { THREE, scene, camera, renderer, host, w: host.clientWidth, h: host.clientHeight, calm, p: { x: 0, y: 0, on: false, px: -9999, py: -9999 } };
      const play = await make.current(w); if (dead) { renderer.dispose(); return; }
      const still = () => { play.frame(99, 0); renderer.render(scene, camera); };
      const size = () => { w.w = host.clientWidth; w.h = host.clientHeight; if (!w.w || !w.h) return; renderer.setSize(w.w, w.h, false); camera.aspect = w.w / w.h; play.size?.(); camera.updateProjectionMatrix(); if (calm) still(); };
      renderer.domElement.setAttribute("aria-hidden", "true"); host.appendChild(renderer.domElement); size(); host.dataset.gl = "yes";
      const again = calm ? [60, 400, 1200].map((ms) => window.setTimeout(still, ms)) : []; // the picture is drawn once more when everything has arrived
      let raf = 0, seen = true, last = 0, t = 0; const to = { x: 0, y: 0 }, off = new AbortController();
      const tick = (now: number) => { raf = 0; const dt = Math.min(0.1, last ? (now - last) / 1000 : 0.016); last = now; t += dt; w.p.x += (to.x - w.p.x) * Math.min(1, dt * 4); w.p.y += (to.y - w.p.y) * Math.min(1, dt * 4); play.frame(t, dt); renderer.render(scene, camera); go(); };
      const go = () => { if (!calm && seen && !document.hidden && !raf) raf = requestAnimationFrame(tick); else if (!seen || document.hidden) last = 0; };
      const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); }); io.observe(host);
      const ro = new ResizeObserver(size); ro.observe(host);
      const move = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; const r = host.getBoundingClientRect(); w.p.px = e.clientX - r.left; w.p.py = e.clientY - r.top; to.x = (w.p.px / r.width) * 2 - 1; to.y = (w.p.py / r.height) * 2 - 1; w.p.on = true; };
      const leave = () => { to.x = to.y = 0; w.p.on = false; w.p.px = w.p.py = -9999; };
      const vis = () => go(); let lift = 0; const tap = (e: PointerEvent) => { if (e.pointerType === "mouse") return; const r = host.getBoundingClientRect(); w.p.px = e.clientX - r.left; w.p.py = e.clientY - r.top; w.p.on = true; clearTimeout(lift); lift = window.setTimeout(leave, 2600); };
      area.addEventListener("pointermove", move as EventListener); area.addEventListener("pointerleave", (e) => { if ((e as PointerEvent).pointerType === "mouse") leave(); }, { signal: off.signal }); host.addEventListener("pointerdown", tap); document.addEventListener("visibilitychange", vis); go();
      stop = () => { again.forEach(clearTimeout); cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); area.removeEventListener("pointermove", move as EventListener); off.abort(); clearTimeout(lift); host.removeEventListener("pointerdown", tap); document.removeEventListener("visibilitychange", vis); play.end?.();
        scene.traverse((o) => { const m = o as T.Mesh; m.geometry?.dispose(); (Array.isArray(m.material) ? m.material : m.material ? [m.material] : []).forEach((x) => x.dispose()); }); renderer.dispose(); renderer.domElement.remove(); };
    })();
    return () => { dead = true; stop(); };
  }, []);
  return ref;
}
/** Soft studio light from a small white room, so that round things look round. */
export async function studio({ THREE, scene, renderer }: World, strength = 0.55) {
  const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js"); const g = new THREE.PMREMGenerator(renderer);
  scene.environment = g.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = strength; g.dispose();
}
/** A small turned wooden person: a body with shoulders and a round head, feet at y = 0, about 1.62 high. */
export async function personShape(THREE: World["THREE"]) {
  const { mergeGeometries } = await import("three/examples/jsm/utils/BufferGeometryUtils.js");
  const v = (x: number, y: number) => new THREE.Vector2(x, y), line = new THREE.SplineCurve([v(0.36, 0.03), v(0.345, 0.3), v(0.315, 0.62), v(0.29, 0.86), v(0.235, 1.02), v(0.12, 1.1)]).getPoints(26);
  const body = new THREE.LatheGeometry([v(0, 0), v(0.33, 0), ...line, v(0, 1.12)], 40), head = new THREE.SphereGeometry(0.265, 40, 28); head.translate(0, 1.345, 0);
  return mergeGeometries([body, head])!;
}
