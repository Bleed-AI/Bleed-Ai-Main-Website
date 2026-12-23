#!/usr/bin/env node
/**
 * Makes src/components/ink/alphabet.json: for every letter its outline plus the middle line of its strokes, in writing
 * order, so <InkName> can truly write any company name with a marker instead of wiping it in.
 *   node scripts/paper/ink-alphabet.cjs <font.ttf> <out.json>
 * Font: Covered By Your Grace by Kimberly Geswein, SIL Open Font License (github.com/google/fonts, ofl/coveredbyyourgrace).
 * Needs opentype.js and sharp on NODE_PATH (not site dependencies: this runs once, by hand).
 * How: draw the letter big, thin it to a one pixel skeleton, walk the skeleton from a natural start, going straight on at
 * crossings, lift the pen when stuck, simplify the lines.
 */
const opentype = require("opentype.js"), sharp = require("sharp"), fs = require("fs");
const [fontFile, outFile] = process.argv.slice(2);
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789&.,-'!+/";
const EM = 260, PAD = 60; // pixels per em for tracing

(async () => {
  const font = opentype.loadSync(fontFile);
  const k = EM / font.unitsPerEm, out = { em: 1000, asc: Math.round((font.ascender / font.unitsPerEm) * 1000), desc: Math.round((font.descender / font.unitsPerEm) * 1000), g: {} };
  let widths = [];
  for (const ch of CHARS) {
    const gl = font.charToGlyph(ch);
    const adv = Math.round((gl.advanceWidth / font.unitsPerEm) * 1000);
    const p = gl.getPath(0, 0, 1000), d = p.toPathData(0);
    const bb = p.getBoundingBox();
    const W = Math.ceil((bb.x2 - bb.x1) * EM / 1000) + PAD * 2, H = Math.ceil((bb.y2 - bb.y1) * EM / 1000) + PAD * 2;
    const ox = PAD - bb.x1 * EM / 1000, oy = PAD - bb.y1 * EM / 1000;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#000"/><path transform="translate(${ox} ${oy}) scale(${EM / 1000})" d="${d}" fill="#fff"/></svg>`;
    const { data } = await sharp(Buffer.from(svg)).greyscale().raw().toBuffer({ resolveWithObject: true });
    const a = new Uint8Array(W * H);
    for (let i = 0; i < W * H; i++) a[i] = data[i] > 127 ? 1 : 0;
    // marker width: 2 * the largest distance typical along the skeleton, measured after thinning
    const full = a.slice();
    thin(a, W, H);
    const dist = edt(full, W, H);
    let ws = []; for (let i = 0; i < W * H; i++) if (a[i]) ws.push(dist[i] * 2);
    ws.sort((x, y) => x - y); const w = ws[Math.floor(ws.length * 0.8)] || 14; widths.push(w);
    let strokes = trace(a, W, H, w);
    strokes = strokes.map((s) => rdp(s, 1.1).map(([x, y]) => [Math.round((x + 0.5 - ox) * 1000 / EM), Math.round((y + 0.5 - oy) * 1000 / EM)]));
    if (!strokes.length) { const c = [Math.round((bb.x1 + bb.x2) / 2), Math.round((bb.y1 + bb.y2) / 2)]; strokes = [[c, [c[0] + 1, c[1] + 1]]]; }
    out.g[ch] = { a: adv, d, s: strokes.map((s) => s.flat()), w: Math.round((w * 1000) / EM) };
  }
  out.space = Math.round((font.charToGlyph(" ").advanceWidth / font.unitsPerEm) * 1000);
  // pairs that need tightening
  const kern = {}; for (const x of CHARS) for (const y of CHARS) { const v = font.getKerningValue(font.charToGlyph(x), font.charToGlyph(y)); if (v) kern[x + y] = Math.round((v / font.unitsPerEm) * 1000); }
  out.k = kern;
  fs.writeFileSync(outFile, JSON.stringify(out));
  console.log("letters", Object.keys(out.g).length, "kerning pairs", Object.keys(kern).length, "bytes", fs.statSync(outFile).size, "median marker", widths.sort((x, y) => x - y)[widths.length >> 1]);
})();

function thin(a, W, H) {
  const P = (x, y) => a[y * W + x]; let ch = true;
  while (ch) {
    ch = false;
    for (const pass of [0, 1]) {
      const del = [];
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
        if (!P(x, y)) continue;
        const n = [P(x, y - 1), P(x + 1, y - 1), P(x + 1, y), P(x + 1, y + 1), P(x, y + 1), P(x - 1, y + 1), P(x - 1, y), P(x - 1, y - 1)];
        const b = n.reduce((s, v) => s + v, 0); if (b < 2 || b > 6) continue;
        let t = 0; for (let i = 0; i < 8; i++) if (!n[i] && n[(i + 1) % 8]) t++; if (t !== 1) continue;
        if (pass === 0 ? n[0] * n[2] * n[4] || n[2] * n[4] * n[6] : n[0] * n[2] * n[6] || n[0] * n[4] * n[6]) continue;
        del.push(y * W + x);
      }
      if (del.length) { ch = true; for (const i of del) a[i] = 0; }
    }
  }
  // remove corner pixels so every line is exactly 8-connected
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { if (!P(x, y)) continue; const [n, e, s, w] = [P(x, y - 1), P(x + 1, y), P(x, y + 1), P(x - 1, y)]; if ((n && e && !P(x - 1, y + 1)) || (e && s && !P(x - 1, y - 1)) || (s && w && !P(x + 1, y - 1)) || (w && n && !P(x + 1, y + 1))) a[y * W + x] = 0; }
}
function edt(a, W, H) { // chamfer distance to the outside, good enough for a pen width
  const d = new Float32Array(W * H).fill(1e6); for (let i = 0; i < W * H; i++) if (!a[i]) d[i] = 0;
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; d[i] = Math.min(d[i], d[i - 1] + 1, d[i - W] + 1, d[i - W - 1] + 1.414, d[i - W + 1] + 1.414); }
  for (let y = H - 2; y > 0; y--) for (let x = W - 2; x > 0; x--) { const i = y * W + x; d[i] = Math.min(d[i], d[i + 1] + 1, d[i + W] + 1, d[i + W + 1] + 1.414, d[i + W - 1] + 1.414); }
  return d;
}
function trace(a, W, H, w) {
  const at = (x, y) => a[y * W + x], N8 = [[0, -1], [1, 0], [0, 1], [-1, 0], [1, -1], [1, 1], [-1, 1], [-1, -1]];
  const nb = (x, y) => N8.map(([dx, dy]) => [x + dx, y + dy]).filter(([u, v]) => at(u, v));
  const pts = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(x, y)) pts.push([x, y]);
  if (!pts.length) return [];
  const seen = new Uint8Array(W * H), id = (x, y) => y * W + x, strokes = [];
  const free = (x, y) => nb(x, y).filter(([u, v]) => !seen[id(u, v)]);
  const walk = (x, y, from) => {
    const line = from ? [from, [x, y]] : [[x, y]]; seen[id(x, y)] = 1;
    for (;;) {
      const f = free(x, y); if (!f.length) {
        // step over an already written crossing if the line clearly goes on behind it
        if (line.length > 8) { const [px, py] = line[line.length - 8], L = Math.hypot(x - px, y - py) || 1, ux = (x - px) / L, uy = (y - py) / L; let hit = null;
          for (let r = 2; r <= w * 1.3 && !hit; r++) for (const da of [0, 0.25, -0.25, 0.5, -0.5]) { const c = Math.cos(da), s = Math.sin(da), X = Math.round(x + (ux * c - uy * s) * r), Y = Math.round(y + (ux * s + uy * c) * r); if (at(X, Y) && !seen[id(X, Y)]) { hit = [X, Y]; break; } }
          if (hit) { [x, y] = hit; seen[id(x, y)] = 1; line.push([x, y]); continue; } }
        break;
      }
      let n = f[0];
      if (f.length > 1) { const [px, py] = line[Math.max(0, line.length - 9)], ux = x - px, uy = y - py; const look = ([u, v]) => { let [cx, cy] = [u, v], q = new Set([id(x, y), id(u, v)]); for (let i = 0; i < 6; i++) { const m = nb(cx, cy).filter(([s, t]) => !q.has(id(s, t))); if (!m.length) break; [cx, cy] = m[0]; q.add(id(cx, cy)); } return ((cx - x) * ux + (cy - y) * uy) / (Math.hypot(cx - x, cy - y) * (Math.hypot(ux, uy) || 1) || 1); }; n = f.map((c) => [look(c), c]).sort((p, q) => q[0] - p[0])[0][1]; }
      [x, y] = n; seen[id(x, y)] = 1; line.push([x, y]);
    }
    return line;
  };
  for (;;) {
    const left = pts.filter(([x, y]) => !seen[id(x, y)]); if (!left.length) break;
    const ends = left.filter(([x, y]) => free(x, y).length <= 1);
    const start = (ends.length ? ends : left).slice().sort((p, q) => p[1] + p[0] * 1.1 - (q[1] + q[0] * 1.1))[0];
    const from = strokes.length ? nb(...start).find(([u, v]) => seen[id(u, v)]) : null;
    const s = walk(start[0], start[1], from); let len = 0; for (let i = 1; i < s.length; i++) len += Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]);
    if (len > w * 0.75 || !strokes.length) strokes.push(s);
    else if (!nearAny(s, strokes, w)) strokes.push(s.length > 1 ? s : [s[0], [s[0][0] + 1, s[0][1] + 1]]);
  }
  return strokes;
}
function nearAny(s, all, w) { return all.some((t) => t.some(([x, y]) => Math.hypot(x - s[0][0], y - s[0][1]) < w * 0.9)); }
function rdp(p, e) { if (p.length < 3) return p; const [a, b] = [p[0], p[p.length - 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]); let m = 0, k = 0; for (let i = 1; i < p.length - 1; i++) { const d = L ? Math.abs((b[0] - a[0]) * (a[1] - p[i][1]) - (a[0] - p[i][0]) * (b[1] - a[1])) / L : Math.hypot(p[i][0] - a[0], p[i][1] - a[1]); if (d > m) { m = d; k = i; } } return m > e ? [...rdp(p.slice(0, k + 1), e).slice(0, -1), ...rdp(p.slice(k), e)] : [a, b]; }
