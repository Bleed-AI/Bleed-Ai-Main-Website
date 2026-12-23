import fs from 'fs';
import path from 'path';
import type { Element, ElementContent, Root, RootContent } from 'hast';

/**
 * Gets a rendered article ready for the paper page. Works on a copy of the tree, so the plain HTML other
 * readers use (the RSS feed) stays as it is.
 *
 * - tables get a wrapper, a phone layout that fits their content, and a label on every cell
 * - pictures get their real width and height and sit in a figure
 * - yes, no and partly marks become small drawn marks with a spoken label
 * - the first paragraph is marked as the lead, a lone italic first line as a note
 */

const PUBLIC = path.join(process.cwd(), 'public');
const isEl = (n: unknown): n is Element => !!n && (n as Element).type === 'element';
const el = (tagName: string, properties: Element['properties'], children: ElementContent[] = []): Element => ({ type: 'element', tagName, properties, children });

export function textOf(n: RootContent | ElementContent): string {
  if (n.type === 'text') return n.value;
  return isEl(n) ? n.children.map(textOf).join('') : '';
}

/** Width and height read from the first bytes of a png, webp or jpg in /public. */
export function imageSize(src: string): { width: number; height: number; bytes: number } | null {
  if (!src.startsWith('/')) return null;
  const file = path.join(PUBLIC, decodeURIComponent(src.split(/[?#]/)[0]));
  if (!fs.existsSync(file)) return null;
  const b = fs.readFileSync(file);
  const bytes = b.length;
  if (b.toString('latin1', 1, 4) === 'PNG') return { width: b.readUInt32BE(16), height: b.readUInt32BE(20), bytes };
  if (b.toString('latin1', 8, 12) === 'WEBP') {
    const kind = b.toString('latin1', 12, 16);
    if (kind === 'VP8X') return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1, bytes };
    if (kind === 'VP8 ') return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff, bytes };
    if (kind === 'VP8L') { const v = b.readUInt32LE(21); return { width: (v & 0x3fff) + 1, height: ((v >> 14) & 0x3fff) + 1, bytes }; }
  }
  if (b[0] === 0xff && b[1] === 0xd8) {
    for (let i = 2; i < b.length - 9; ) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1];
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5), bytes };
      i += 2 + b.readUInt16BE(i + 2);
    }
  }
  return null;
}

/* ---- marks ---- */
const MARK: Record<string, [string, string]> = { '✅': ['rd-yes', 'Yes'], '✔': ['rd-yes', 'Yes'], '❌': ['rd-no', 'No'], '⚠': ['rd-part', 'Partly'] };
const PICTOGRAM = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{26FF}\u{2B50}\u{2728}\u{FE0F}]/gu;

function markText(value: string): ElementContent[] {
  const out: ElementContent[] = [];
  for (const part of value.split(/([✅✔❌⚠]\uFE0F?)/u)) {
    const mark = MARK[part.replace('\uFE0F', '')];
    if (mark) out.push(el('span', { className: [mark[0]], role: 'img', ariaLabel: mark[1] }));
    else {
      const clean = part.replace(PICTOGRAM, '').replace(/ +([,.])/g, '$1');
      if (clean) out.push({ type: 'text', value: clean });
    }
  }
  return out;
}
const markRaw = (html: string) =>
  html
    .replace(/(<li\b[^>]*>)\s*•\s*/g, '$1')
    .replace(/(>[^<]*)✅/g, '$1<span class="rd-yes" aria-hidden="true"></span>')
    .replace(/(>[^<]*)❌/g, '$1<span class="rd-no" aria-hidden="true"></span>')
    .replace(PICTOGRAM, '');

/* ---- tables ---- */
const NUMBER = /^[~≈+\-−]?[$€£]?\d[\d.,]*\s?(%|k|m|x|\+)?(\s?\([^)]*\))?$/i;

function paperTable(table: Element, label: string): Element {
  const rows: Element[] = [];
  const walk = (n: Element) => { for (const c of n.children) if (isEl(c)) { if (c.tagName === 'tr') rows.push(c); else walk(c); } };
  walk(table);
  const cells = (r: Element) => r.children.filter(isEl);
  const [head, ...body] = rows;
  if (!head || !body.length) return table;
  const names = cells(head).map((c) => textOf(c).trim());
  const n = names.length;
  const col = (i: number) => body.map((r) => textOf(cells(r)[i] ?? el('td', {})).trim());
  const rest = names.map((_, i) => i).slice(1).map((i) => col(i));
  const longest = Math.max(0, ...rest.flat().map((t) => t.length));
  const mean = rest.flat().reduce((a, t) => a + t.length, 0) / Math.max(1, rest.flat().length);

  // Phone layout: "fit" squeezes, "stack" turns each row into a short list, "slide" keeps the first column in view.
  const colMax = names.map((_, i) => Math.max(0, ...col(i).map((t) => t.length)));
  const oneLong = n === 3 && colMax[0] <= 18 && Math.max(...colMax) <= 45 && colMax.slice(1).filter((m) => m > 14).length <= 1;
  const pair = n === 2 && mean > 48 && colMax[0] > 14;
  // The narrowest the table can get on a phone, guessed from the longest word in each column.
  const word = (t: string) => Math.max(0, ...t.split(/[\s-]+/).map((w) => w.length));
  const narrowest = names.reduce((sum, name, i) => sum + 22 + Math.max(word(name) * 8.8, ...col(i).map((t) => word(t) * 9.3)), 0);
  const squeezed = pair ? 'stack' : n <= 2 || (n === 3 && longest <= 18) || oneLong ? 'fit' : longest > 24 || mean > 13 ? 'stack' : n <= 4 && longest <= 9 ? 'fit' : 'slide';
  const layout = squeezed === 'fit' && n > 2 && narrowest > 350 ? 'slide' : squeezed;
  const numeric = names.map((_, i) => { const v = col(i).filter(Boolean); return i > 0 && v.length > 0 && v.filter((t) => NUMBER.test(t)).length / v.length > 0.7; });

  cells(head).forEach((c, i) => {
    c.properties = { ...c.properties, scope: 'col' };
    if (numeric[i]) c.properties.className = ['rd-num'];
  });
  for (const r of body) {
    cells(r).forEach((c, i) => {
      c.properties = { ...c.properties };
      const cls: string[] = [];
      if (numeric[i]) cls.push('rd-num');
      if (i > 0 && NUMBER.test(textOf(c).trim())) cls.push('rd-tight');
      if (i === 0) cls.push('rd-first');
      const start = c.children[0];
      if (i > 0 && isEl(start) && start.properties?.role === 'img' && textOf(c).trim()) cls.push('rd-marked');
      if (cls.length) c.properties.className = cls;
      if (i > 0 && names[i]) c.properties['data-th'] = names[i];
      if (i === 0 && names[0] && NUMBER.test(textOf(c).trim())) c.properties['data-unit'] = names[0].toLowerCase();
    });
  }
  if (layout === 'stack') {
    // A table shown as blocks loses its table meaning in some browsers, so the roles are written out.
    table.properties = { ...table.properties, role: 'table' };
    for (const r of rows) r.properties = { ...r.properties, role: 'row' };
    for (const c of cells(head)) c.properties.role = 'columnheader';
    for (const r of body) for (const c of cells(r)) c.properties.role = 'cell';
  }
  const wide = n >= 4 || (n === 3 && mean > 34);
  return el('div', { className: ['rd-table', `is-${layout}`, ...(pair ? ['is-pair'] : []), ...(wide ? ['is-wide'] : [])], role: 'region', ariaLabel: label ? `Table: ${label}` : 'Table', tabIndex: layout === 'slide' ? 0 : undefined }, [table]);
}

/* ---- pictures ---- */
function paperImage(img: Element): Element {
  const src = String(img.properties?.src ?? '');
  const size = imageSize(src);
  const title = img.properties?.title ? String(img.properties.title) : '';
  img.properties = { ...img.properties, title: undefined, loading: 'lazy', decoding: 'async', ...(size ? { width: size.width, height: size.height } : {}) };
  return el('figure', { className: ['rd-fig', ...(size && size.width >= 1000 && size.width / size.height >= 1.6 ? ['is-wide'] : [])] }, [img, ...(title ? [el('figcaption', {}, [{ type: 'text', value: title }])] : [])]);
}

/* ---- the whole article ---- */
const BOXES = /<(div|details|section|figure|table|ul|ol|blockquote)\b[^>]*>|<\/(div|details|section|figure|table|ul|ol|blockquote)>/gi;
const LOGO = /^\s*<div\b[^>]*>\s*<img\b[^>]*>\s*<\/div>\s*$/;
const depthChange = (html: string) => { let d = 0; for (const m of html.matchAll(BOXES)) d += m[0][1] === '/' ? -1 : 1; return d; };

/** Changes the tree in place and returns it cut before every h2 that is not inside a box. */
export function toPaper(tree: Root): Root[] {
  let heading = '';
  const visit = (parent: Root | Element, inCode = false) => {
    parent.children = (parent.children as ElementContent[]).flatMap((node): ElementContent[] => {
      if (node.type === 'text') return inCode ? [node] : markText(node.value);
      if ((node as { type: string }).type === 'raw') { const raw = node as unknown as { value: string }; raw.value = markRaw(raw.value); return [node]; }
      if (!isEl(node)) return [node];
      if (/^h[23]$/.test(node.tagName)) heading = textOf(node).replace(PICTOGRAM, '').trim();
      visit(node, inCode || node.tagName === 'code' || node.tagName === 'pre');
      if (node.tagName === 'table') return [paperTable(node, heading)];
      if (node.tagName === 'p') {
        const only = node.children.filter((c) => !(c.type === 'text' && !c.value.trim()));
        if (only.length === 1 && isEl(only[0]) && only[0].tagName === 'img') return [paperImage(only[0])];
      }
      return [node];
    }) as typeof parent.children;
  };
  visit(tree);

  const paragraphs = tree.children.slice(0, 8).filter((c): c is Element => isEl(c) && c.tagName === 'p');
  const first = paragraphs[0];
  const isNote = !!first && first.children.length === 1 && isEl(first.children[0]) && first.children[0].tagName === 'em';
  if (isNote) first.properties = { ...first.properties, className: ['rd-note'] };
  const lead = paragraphs[isNote ? 1 : 0];
  if (lead) lead.properties = { ...lead.properties, className: ['rd-lead'] };

  const parts: Root[] = [];
  let depth = 0;
  for (const node of tree.children) {
    if (!parts.length || (depth <= 0 && isEl(node) && node.tagName === 'h2')) {
      // A small logo set right above a heading belongs to that heading.
      const carry: RootContent[] = [];
      const prev = parts[parts.length - 1]?.children ?? [];
      const isLogo = (c?: RootContent) => (c as { type?: string } | undefined)?.type === 'raw' && LOGO.test((c as unknown as { value: string }).value);
      if (isLogo(prev[prev.length - 1])) carry.push(prev.pop()!);
      else if (isLogo(prev[prev.length - 2])) carry.push(...prev.splice(-2));
      parts.push({ type: 'root', children: carry });
    }
    parts[parts.length - 1].children.push(node);
    if ((node as { type: string }).type === 'raw') depth += depthChange((node as unknown as { value: string }).value);
  }
  return parts.filter((p) => p.children.some((c) => c.type !== 'text' || c.value.trim()));
}
