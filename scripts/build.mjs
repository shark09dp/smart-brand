// Gera todos os ativos de marca a partir de uma única geometria.
// Uso: npm run build   (apaga e recria as pastas de cada produto)
import { mkdirSync, writeFileSync, rmSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { Resvg } from "@resvg/resvg-js";
import opentype from "opentype.js";
import { NAVY, COLORS, PRODUCTS } from "./config.mjs";
import { instagram } from "./instagram.mjs";


const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const fontDir = join(ROOT, "node_modules/geist/dist/fonts/geist-sans");
const SEMI = opentype.parse(readFileSync(join(fontDir, "Geist-SemiBold.ttf")).buffer);
const MED = opentype.parse(readFileSync(join(fontDir, "Geist-Medium.ttf")).buffer);

/* ---------- geometria ---------- */
const K = Math.tan(Math.PI / 6); // inclinação isométrica de 30°
const r2 = (n) => Math.round(n * 100) / 100;
const pts = (a) => a.map(([x, y]) => `${r2(x)},${r2(y)}`).join(" ");

/**
 * Viga superior do S num quadro de 100x100. A inferior é a mesma girada 180° em torno do centro.
 * t: espessura da viga; yL: onde começa a diagonal; xe: onde a diagonal termina.
 */
function beams({ t = 10, yL = 46, xe = 60 } = {}) {
  const yR = 30, x0 = 20, x1 = 80, w = t;
  const apex = yR - 30 * K, inApex = apex + t;
  const top = [
    [x1, yR], [50, apex], [x0, yR], [x0, yL],
    [xe, yL + K * (xe - x0)], [xe, yL - t + K * (xe - x0)],
    [x0 + w, yL - t + K * w], [x0 + w, inApex + (50 - x0 - w) * K],
    [50, inApex], [x1, yR + t],
  ];
  const bottom = top.map(([x, y]) => [100 - x, 100 - y]);
  return { top: pts(top), bottom: pts(bottom), raw: { top, bottom } };
}
export const MAIN = beams();                              // símbolo padrão
export const SMALL = beams({ t: 13, yL: 49, xe: 52 });    // favicon: vigas grossas, vãos maiores
const HEX = pts([[50, 3], [90.7, 26.5], [90.7, 73.5], [50, 97], [9.3, 73.5], [9.3, 26.5]]);

/** Símbolo completo (hexágono, nós e S) como grupo de 100x100. */
function markGroup({ top, bottom, hex, nodeL = top, nodeR = bottom, hexWidth = 1.2, withHex = true, geo = MAIN }) {
  return [
    withHex ? `<polygon points="${HEX}" fill="none" stroke="${hex}" stroke-width="${hexWidth}" stroke-linejoin="round"/>` : "",
    withHex ? `<circle cx="9.3" cy="26.5" r="3.2" fill="${nodeL}"/><circle cx="90.7" cy="26.5" r="3.2" fill="${nodeR}"/>` : "",
    `<polygon fill="${top}" points="${geo.top}"/>`,
    `<polygon fill="${bottom}" points="${geo.bottom}"/>`,
  ].join("");
}
const svgDoc = (vb, body, w, h, label) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}"${w ? ` width="${w}" height="${h}"` : ""} role="img" aria-label="${label}">${body}</svg>\n`;

/* ---------- texto em contorno ---------- */
function textPath(font, text, x, baseline, size, tracking = 0) {
  let cx = x, d = "", prev = null;
  for (const ch of text) {
    const g = font.charToGlyph(ch);
    if (prev) cx += (font.getKerningValue(prev, g) * size) / font.unitsPerEm;
    d += g.getPath(cx, baseline, size).toPathData(2);
    cx += (g.advanceWidth * size) / font.unitsPerEm + tracking;
    prev = g;
  }
  return { d, width: cx - x - tracking };
}

/** Bloco de texto: nome (duas cores) + linha de apoio. Retorna paths e largura. */
function wordmark(p, tone, x, y, align = "left") {
  const size = 64, tag = 15.5;
  const ink = tone === "dark" ? "#FFFFFF" : tone === "mono" ? NAVY : tone === "mono-white" ? "#FFFFFF" : NAVY;
  const acc = tone === "dark" ? p.accentDark : tone === "light" ? p.accentLight : ink;
  const sub = tone === "dark" ? "#94A3B8" : tone === "mono-white" ? "#FFFFFF" : tone === "mono" ? NAVY : COLORS.steel;
  const tr = -0.02 * size;
  const a = textPath(SEMI, p.a, 0, 0, size, tr), b = textPath(SEMI, p.b, 0, 0, size, tr);
  const gapAB = p.b.startsWith(" ") ? 0 : tr;
  const nameW = a.width + gapAB + b.width;
  const t = textPath(MED, p.tagline, 0, 0, tag, tag * 0.2);
  const blockW = Math.max(nameW, t.width);
  const ox = align === "center" ? x - blockW / 2 : x;
  const nx = align === "center" ? x - nameW / 2 : ox, tx = align === "center" ? x - t.width / 2 : ox;
  const A = textPath(SEMI, p.a, nx, y, size, tr);
  const B = textPath(SEMI, p.b, nx + a.width + gapAB + (p.b.startsWith(" ") ? tr : 0), y, size, tr);
  const T = textPath(MED, p.tagline, tx, y + 34, tag, tag * 0.2);
  return {
    width: blockW,
    body: `<path fill="${ink}" d="${A.d}"/><path fill="${acc}" d="${B.d}"/><path fill="${sub}" d="${T.d}"/>`,
  };
}

/* ---------- variações por produto ---------- */
function tones(p) {
  return {
    light: { top: p.color, bottom: NAVY, hex: "#CBD5E1" },
    dark: { top: p.colorDark, bottom: "#FFFFFF", hex: "#475569" },
    mono: { top: NAVY, bottom: NAVY, hex: NAVY },
    "mono-white": { top: "#FFFFFF", bottom: "#FFFFFF", hex: "#FFFFFF" },
  };
}

function lockupH(p, tone) {
  const c = tones(p)[tone];
  const m = 120, gap = 30;
  const wm = wordmark(p, tone, m + gap, 74, "left");
  const W = Math.ceil(m + gap + wm.width + 4), H = m;
  const body = `<g transform="scale(1.2)">${markGroup(c)}</g>${wm.body}`;
  return svgDoc(`0 0 ${W} ${H}`, body, W, H, `${p.name}`);
}
function lockupV(p, tone) {
  const c = tones(p)[tone];
  const wm0 = wordmark(p, tone, 0, 0, "center");
  const W = Math.ceil(Math.max(wm0.width, 150) + 8), cx = W / 2;
  const wm = wordmark(p, tone, cx, 228, "center");
  const body = `<g transform="translate(${r2(cx - 75)} 0) scale(1.5)">${markGroup(c)}</g>${wm.body}`;
  return svgDoc(`0 0 ${W} 272`, body, W, 272, p.name);
}

/** Ícone de app: quadro navy arredondado (ou sangrado), hexágono fino e S. */
function appIcon(p, { size = 512, rounded = true, scale = 4.2, hex = true } = {}) {
  const s = size / 512, k = scale * s;
  const bg = rounded
    ? `<rect width="${size}" height="${size}" rx="${r2(115 * s)}" fill="${NAVY}"/>`
    : `<rect width="${size}" height="${size}" fill="${NAVY}"/>`;
  const g = markGroup({ top: p.colorDark, bottom: "#FFFFFF", hex: "#64748B", hexWidth: 0.6, withHex: hex });
  return svgDoc(`0 0 ${size} ${size}`, `${bg}<g transform="translate(${size / 2} ${size / 2}) scale(${r2(k)}) translate(-50 -50)">${g}</g>`, size, size, p.name);
}
/** Favicon: só o S de vigas grossas, sobre navy. Funciona em aba clara e escura. */
function favicon(p) {
  const body = `<rect width="100" height="100" rx="20" fill="${NAVY}"/><g transform="translate(50 50) scale(1.12) translate(-50 -50)"><polygon fill="${p.colorDark}" points="${SMALL.top}"/><polygon fill="#FFFFFF" points="${SMALL.bottom}"/></g>`;
  return svgDoc("0 0 100 100", body, null, null, p.name);
}
/** Imagem de compartilhamento 1200x630. */
function ogImage(p) {
  let grid = "";
  for (let x = 0; x <= 1200; x += 40) grid += `M${x} 0V630`;
  for (let y = 0; y <= 630; y += 40) grid += `M0 ${y}H1200`;
  const wm = wordmark(p, "dark", 0, 0, "left");
  const scale = 1.6, markW = 120 * scale, gap = 30 * scale, total = markW + gap + wm.width * scale;
  const x0 = (1200 - total) / 2, y0 = (630 - 120 * scale) / 2;
  const wmv = wordmark(p, "dark", 150, 74, "left");
  const body = `<rect width="1200" height="630" fill="${NAVY}"/><path d="${grid}" stroke="#FFFFFF" stroke-opacity="0.04" stroke-width="1"/>`
    + `<g transform="translate(940 315) scale(6.2) translate(-50 -50)" opacity="0.07"><polygon points="${HEX}" fill="none" stroke="#FFFFFF" stroke-width="0.5"/></g>`
    + `<g transform="translate(${r2(x0)} ${r2(y0)}) scale(${scale})"><g transform="scale(1.2)">${markGroup(tones(p).dark)}</g>${wmv.body}</g>`
    + `<rect y="622" width="1200" height="8" fill="${p.colorDark}"/>`;
  return svgDoc("0 0 1200 630", body, 1200, 630, p.name);
}

/* ---------- PNG e ICO ---------- */
const png = (svg, width) => new Resvg(svg, { fitTo: { mode: "width", value: width } }).render().asPng();
function ico(pngs) {
  const head = Buffer.alloc(6 + 16 * pngs.length);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(pngs.length, 4);
  let off = head.length;
  pngs.forEach(([size, buf], i) => {
    const e = 6 + 16 * i;
    head.writeUInt8(size >= 256 ? 0 : size, e); head.writeUInt8(size >= 256 ? 0 : size, e + 1);
    head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
    head.writeUInt32LE(buf.length, e + 8); head.writeUInt32LE(off, e + 12);
    off += buf.length;
  });
  return Buffer.concat([head, ...pngs.map(([, b]) => b)]);
}

function manifest(p) {
  return JSON.stringify({
    name: p.name, short_name: p.short, description: p.description, lang: "pt-BR",
    start_url: p.startUrl, scope: "/", display: "standalone",
    background_color: NAVY, theme_color: NAVY,
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  }, null, 2) + "\n";
}

/* ---------- escrita ---------- */
const out = (rel, data) => { const f = join(ROOT, rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, data); };

for (const p of PRODUCTS) {
  rmSync(join(ROOT, p.slug), { recursive: true, force: true });
  const T = tones(p), d = p.slug;
  const svgs = {
    "svg/mark.svg": svgDoc("0 0 100 100", markGroup(T.light), null, null, p.name),
    "svg/mark-dark.svg": svgDoc("0 0 100 100", markGroup(T.dark), null, null, p.name),
    "svg/mark-mono.svg": svgDoc("0 0 100 100", markGroup(T.mono), null, null, p.name),
    "svg/mark-mono-white.svg": svgDoc("0 0 100 100", markGroup(T["mono-white"]), null, null, p.name),
    "svg/symbol.svg": svgDoc("10 10 80 80", markGroup({ ...T.light, withHex: false }), null, null, p.name),
    "svg/symbol-dark.svg": svgDoc("10 10 80 80", markGroup({ ...T.dark, withHex: false }), null, null, p.name),
    "svg/lockup-horizontal.svg": lockupH(p, "light"),
    "svg/lockup-horizontal-dark.svg": lockupH(p, "dark"),
    "svg/lockup-horizontal-mono.svg": lockupH(p, "mono"),
    "svg/lockup-horizontal-mono-white.svg": lockupH(p, "mono-white"),
    "svg/lockup-vertical.svg": lockupV(p, "light"),
    "svg/lockup-vertical-dark.svg": lockupV(p, "dark"),
    "svg/app-icon.svg": appIcon(p),
    "favicon/icon.svg": favicon(p),
  };
  for (const [k, v] of Object.entries(svgs)) out(`${d}/${k}`, v);

  const fav = favicon(p);
  const f16 = png(fav, 16), f32 = png(fav, 32), f48 = png(fav, 48);
  out(`${d}/favicon/favicon.ico`, ico([[16, f16], [32, f32], [48, f48]]));
  out(`${d}/favicon/favicon-16.png`, f16);
  out(`${d}/favicon/favicon-32.png`, f32);
  out(`${d}/favicon/favicon-48.png`, f48);
  out(`${d}/favicon/apple-icon.png`, png(appIcon(p, { size: 180, rounded: false, scale: 1.6 * 512 / 180 }), 180));
  out(`${d}/favicon/icon-192.png`, png(appIcon(p, { size: 192 }), 192));
  out(`${d}/favicon/icon-512.png`, png(appIcon(p, { size: 512 }), 512));
  out(`${d}/favicon/icon-maskable-512.png`, png(appIcon(p, { size: 512, rounded: false, scale: 3.6 }), 512));
  out(`${d}/favicon/site.webmanifest`, manifest(p));

  out(`${d}/png/mark-1024.png`, png(svgs["svg/mark.svg"], 1024));
  out(`${d}/png/mark-dark-1024.png`, png(svgs["svg/mark-dark.svg"], 1024));
  out(`${d}/png/app-icon-1024.png`, png(appIcon(p), 1024));
  for (const v of ["lockup-horizontal", "lockup-horizontal-dark", "lockup-vertical", "lockup-vertical-dark"])
    out(`${d}/png/${v}@2x.png`, png(svgs[`svg/${v}.svg`], Math.round(parseFloat(svgs[`svg/${v}.svg`].match(/width="([\d.]+)"/)[1]) * 2)));
  out(`${d}/png/email-header.png`, png(svgs["svg/lockup-horizontal.svg"], 480));
  const og = ogImage(p);
  out(`${d}/png/og-image.png`, png(og, 1200));
  out(`${d}/svg/og-image.svg`, og);
  instagram(p, { out, png, markGroup, tones, lockupV, lockupH });
  console.log(`✓ ${p.name}`);
}

/* ---------- tokens ---------- */
const flat = { navy: NAVY, ...COLORS };
out("tokens/brand.json", JSON.stringify({ colors: flat, products: Object.fromEntries(PRODUCTS.map((p) => [p.slug, { name: p.name, color: p.color, colorDark: p.colorDark, textOnLight: p.accentLight, textOnDark: p.accentDark }])), geometry: { viewBox: "0 0 100 100", hexagon: HEX, beams: { top: MAIN.top, bottom: MAIN.bottom }, faviconBeams: { top: SMALL.top, bottom: SMALL.bottom } }, font: "Geist" }, null, 2) + "\n");
out("tokens/brand.ts", `// Gerado por scripts/build.mjs. Não edite à mão.\nexport const brand = ${JSON.stringify({ colors: flat, products: Object.fromEntries(PRODUCTS.map((p) => [p.slug, { name: p.name, color: p.color, colorDark: p.colorDark, textOnLight: p.accentLight, textOnDark: p.accentDark }])) }, null, 2)} as const;\n\nexport const geometry = ${JSON.stringify({ hexagon: HEX, top: MAIN.top, bottom: MAIN.bottom }, null, 2)} as const;\n`);
out("tokens/brand.py", `"""Cores e geometria da marca para o backend (ReportLab). Copiado de smart-brand/tokens/brand.py: não edite aqui."""\n\nCOLORS = ${JSON.stringify(flat, null, 4)}\n\nPRODUCTS = ${JSON.stringify(Object.fromEntries(PRODUCTS.map((p) => [p.slug, { "name": p.name, "color": p.color, "text": p.accentLight }])), null, 4)}\n\n# Vigas do símbolo num quadro 100x100 (y para baixo, como no SVG).\nBEAM_TOP = ${JSON.stringify(MAIN.raw.top.map(([x, y]) => [r2(x), r2(y)]))}\nBEAM_BOTTOM = ${JSON.stringify(MAIN.raw.bottom.map(([x, y]) => [r2(x), r2(y)]))}\n\n\ndef draw_symbol(canvas, x, y, size, top=None, bottom=None):\n    """Desenha o S (sem hexágono) com canto inferior esquerdo em (x, y) e lado \`size\` em pontos.\n\n    Uso no rodapé de PDF: draw_symbol(c, 20*mm, 10*mm, 4*mm). Não exige svglib.\n    """\n    from reportlab.lib.colors import HexColor\n\n    top = top or PRODUCTS["summa-erp"]["color"]\n    bottom = bottom or COLORS["navy"]\n    k = size / 80.0  # a área útil do S é 80x80 (de 10 a 90)\n    for pts, color in ((BEAM_TOP, top), (BEAM_BOTTOM, bottom)):\n        p = canvas.beginPath()\n        for i, (px, py) in enumerate(pts):\n            cx, cy = x + (px - 10) * k, y + (90 - py) * k\n            p.moveTo(cx, cy) if i == 0 else p.lineTo(cx, cy)\n        p.close()\n        canvas.setFillColor(HexColor(color))\n        canvas.drawPath(p, stroke=0, fill=1)\n`);
console.log("✓ tokens");

/* ---------- tokens Tailwind v4 ---------- */
const tw = (name, v) => `  --color-${name}: ${v};`;
out("tokens/brand.css", [
  "/* Tokens de marca para Tailwind v4. Gerado por scripts/build.mjs: edite scripts/config.mjs. */",
  "@theme {",
  tw("navy-950", COLORS.navy950), tw("navy-900", NAVY), tw("navy-800", COLORS.navy800),
  "", "  /* Summa ERP: ciano é gráfico; azul 600 para botões; azul 700 para texto */",
  tw("brand-50", "#F0F9FF"), tw("brand-100", "#E0F2FE"), tw("brand-200", "#BAE6FD"), tw("brand-300", "#7DD3FC"),
  tw("brand-400", COLORS.cyan), tw("brand-500", "#0EA5E9"), tw("brand-600", COLORS.blue600), tw("brand-700", COLORS.blue700),
  tw("brand-800", "#075985"), tw("brand-900", "#0C4A6E"),
  "", "  /* Cores de produto (identidade, nunca estado de tela) */",
  ...PRODUCTS.flatMap((p) => [tw(`${p.slug}`, p.color), tw(`${p.slug}-text`, p.accentLight), tw(`${p.slug}-on-dark`, p.accentDark)]),
  "", "  /* Estados */",
  tw("steel", COLORS.steel), tw("profit", COLORS.profit), tw("overrun", COLORS.overrun), tw("warning", COLORS.warning),
  "", '  --font-sans: var(--font-geist-sans), "Geist", ui-sans-serif, system-ui, sans-serif;',
  '  --font-mono: var(--font-geist-mono), "Geist Mono", ui-monospace, monospace;',
  "}", "",
].join("\n"));
console.log("✓ brand.css");
