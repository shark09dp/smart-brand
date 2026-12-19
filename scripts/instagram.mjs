// Kit do Instagram do Summa ERP: foto de perfil, capas de destaque, logo e álbum para o SmartPost.
// Chamado por build.mjs; recebe dele as funções de desenho para não duplicar a geometria.
// Textos (bio, destaques, linha editorial, ficha do SmartPost): docs/INSTAGRAM_SUMMA_ERP.md
import { NAVY, COLORS } from "./config.mjs";

const N = NAVY, N9 = COLORS.navy950, N8 = COLORS.navy800, LN = "#334155", S4 = "#475569";
const C = COLORS.cyan, W = "#FFFFFF", PAPER = COLORS.paper, MUTE = "#94A3B8";
const FEED = [1080, 1350], STORY = [1080, 1920];

const doc = ([w, h], body, label) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}">${body}</svg>`;

/** Fundo navy com a grade de 40 px da imagem de compartilhamento. */
function bg([w, h], { fill = N, grid = true, ink = W } = {}) {
  let d = "";
  if (grid) {
    for (let x = 0; x <= w; x += 40) d += `M${x} 0V${h}`;
    for (let y = 0; y <= h; y += 40) d += `M0 ${y}H${w}`;
  }
  return `<rect width="${w}" height="${h}" fill="${fill}"/>` + (grid ? `<path d="${d}" stroke="${ink}" stroke-opacity="0.04" stroke-width="1"/>` : "");
}

/** Hexágono de lado `r` centrado em (cx, cy), ponta para cima, como o do símbolo. */
function hexPts(cx, cy, r) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = Math.PI / 180 * (60 * i - 90);
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

/** Coloca um SVG completo (lockup) dentro de outro, com largura `w` e centro em (cx, cy). */
function embed(svg, cx, cy, w) {
  const [, , vw, vh] = svg.match(/viewBox="([^"]+)"/)[1].split(" ").map(Number);
  const h = w * vh / vw;
  return svg.trim()
    .replace(/ width="[\d.]+" height="[\d.]+"/, "")
    .replace("<svg ", `<svg x="${(cx - w / 2).toFixed(1)}" y="${(cy - h / 2).toFixed(1)}" width="${w}" height="${h.toFixed(1)}" `);
}

/* ---------- ícones (grade de 24, traço) ---------- */
const ICONS = {
  funcoes: (w, c) => `<rect x="3" y="3" width="7" height="7" rx="1.5" stroke="${w}"/><rect x="14" y="3" width="7" height="7" rx="1.5" stroke="${c}"/><rect x="3" y="14" width="7" height="7" rx="1.5" stroke="${w}"/><rect x="14" y="14" width="7" height="7" rx="1.5" stroke="${w}"/>`,
  depoimentos: (w, c) => `<path stroke="${w}" d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path stroke="${c}" d="M7.5 8.5h9M7.5 12h5.5"/>`,
  obras: (w, c) => `<path stroke="${w}" d="M7 21V3M3 6h18M7 3 3 6M7 3l6 3M4 21h7"/><path stroke="${c}" d="M17 6v5"/><rect x="15" y="11" width="4" height="3.5" rx=".6" stroke="${c}"/>`,
  financeiro: (w, c) => `<path stroke="${w}" d="M4 3v17h17"/><path stroke="${c}" d="M8.5 16v-4M13 16V9M17.5 16V6"/>`,
  duvidas: (w, c) => `<circle cx="12" cy="12" r="9" stroke="${w}"/><path stroke="${c}" d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.9-.9 1.5v.5"/><circle cx="12" cy="17" r=".6" fill="${c}" stroke="${c}"/>`,
  contato: (w, c) => `<rect x="3" y="5" width="18" height="14" rx="2" stroke="${w}"/><path stroke="${c}" d="m3.5 7 8.5 6 8.5-6"/>`,
  documentos: (w, c) => `<path stroke="${w}" d="M6 3h8l4 4v14H6zM14 3v4h4"/><path stroke="${c}" d="M9 12h6M9 16h6"/>`,
  suprimentos: (w, c) => `<path stroke="${w}" d="m12 3 8 4.5v9L12 21l-8-4.5v-9zM12 12v9"/><path stroke="${c}" d="m4 7.5 8 4.5 8-4.5"/>`,
  equipe: (w, c) => `<circle cx="9" cy="8" r="3" stroke="${w}"/><path stroke="${w}" d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5" stroke="${c}"/><path stroke="${c}" d="M16 14.2a5.5 5.5 0 0 1 5 5.8"/>`,
  relatorios: (w, c) => `<path stroke="${w}" d="M11 4a8.5 8.5 0 1 0 9 9h-9z"/><path stroke="${c}" d="M14 2.5A8.5 8.5 0 0 1 21.5 10H14z"/>`,
};
const icon = (name, cx, cy, size, { w = W, c = C, sw = 1.6 } = {}) => {
  const k = size / 24;
  return `<g transform="translate(${cx - size / 2} ${cy - size / 2}) scale(${k})" fill="none" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${ICONS[name](w, c)}</g>`;
};

/* ---------- peças de interface (sem números nem textos: só barras) ---------- */
const bar = (x, y, w, h = 12, fill = S4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}"/>`;
function windowCard(x, y, w, h) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="${N8}" stroke="${LN}" stroke-width="2"/>`
    + [0, 1, 2].map((i) => `<circle cx="${x + 30 + i * 22}" cy="${y + 30}" r="6" fill="${S4}"/>`).join("")
    + `<path d="M${x} ${y + 58}H${x + w}" stroke="${LN}" stroke-width="2"/>`;
}

// Área segura de cada arte: 700 x 560 centrada em (540, 675). Sobrevive aos cortes do SmartPost
// (post 4:5, Stories 9:16, e foto em faixa no topo nos estilos "split" e "frame").
const X0 = 190, Y0 = 395, BW = 700, BH = 560, CX = 540, CY = 675;

function dashboard() {
  let s = windowCard(X0, Y0, BW, BH);
  const ix = X0 + 26, iw = BW - 52, kw = (iw - 32) / 3, ky = Y0 + 82;
  [C, COLORS.profit, C].forEach((acc, i) => {
    const x = ix + i * (kw + 16);
    s += `<rect x="${x}" y="${ky}" width="${kw}" height="112" rx="14" fill="${N}"/>`
      + bar(x + 20, ky + 22, 86, 10) + bar(x + 20, ky + 46, 126, 22, W) + bar(x + 20, ky + 84, 64, 9, acc);
  });
  const cy = ky + 136, chW = 404, base = Y0 + BH - 34;
  s += `<rect x="${ix}" y="${cy}" width="${chW}" height="${base - cy + 12}" rx="14" fill="${N}"/>`;
  [[150, 120], [190, 165], [140, 175], [215, 190], [240, 205]].forEach(([plan, real], i) => {
    const x = ix + 34 + i * 74;
    s += `<rect x="${x}" y="${base - plan}" width="24" height="${plan}" rx="5" fill="${S4}"/>`
      + `<rect x="${x + 28}" y="${base - real}" width="24" height="${real}" rx="5" fill="${C}"/>`;
  });
  s += `<path d="M${ix + 20} ${base + 1}H${ix + chW - 20}" stroke="${LN}" stroke-width="2"/>`;
  const dx = ix + chW + 16, dw = iw - chW - 16, ocx = dx + dw / 2, ocy = cy + 118, r = 74, circ = 2 * Math.PI * r;
  s += `<rect x="${dx}" y="${cy}" width="${dw}" height="${base - cy + 12}" rx="14" fill="${N}"/>`;
  let off = 0;
  for (const [frac, col] of [[0.55, C], [0.27, W], [0.18, S4]]) {
    s += `<circle cx="${ocx}" cy="${ocy}" r="${r}" fill="none" stroke="${col}" stroke-width="26" stroke-dasharray="${(circ * frac - 6).toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-off).toFixed(1)}" transform="rotate(-90 ${ocx} ${ocy})"/>`;
    off += circ * frac;
  }
  [C, W, S4].forEach((col, i) => {
    const y = ocy + r + 34 + i * 24;
    s += `<circle cx="${dx + 34}" cy="${y + 5}" r="6" fill="${col}"/>` + bar(dx + 50, y, dw - 84, 10);
  });
  return s;
}

function gantt() {
  let s = windowCard(X0, Y0, BW, BH);
  const lx = X0 + 28, tx = X0 + 200, tw = BW - 228, col = tw / 6, top = Y0 + 82, rowH = 54;
  for (let i = 0; i <= 6; i++) s += `<path d="M${tx + i * col} ${top + 30}V${Y0 + BH - 24}" stroke="${LN}" stroke-width="1.5"/>`;
  for (let i = 0; i < 6; i++) s += bar(tx + i * col + col / 2 - 18, top + 4, 36, 10);
  const rows = [[0, 1.6, 1], [0.8, 1.8, 1], [1.4, 2.2, 0.8], [2.6, 1.6, 0.5], [3, 1.9, 0.2], [3.9, 1.5, 0], [4.6, 1.3, 0]];
  rows.forEach(([start, len, done], i) => {
    const y = top + 44 + i * rowH, x = tx + start * col, w = len * col;
    s += bar(lx, y + 6, 110 + (i % 3) * 18, 12);
    s += `<rect x="${x}" y="${y}" width="${w}" height="24" rx="12" fill="${LN}"/>`;
    if (done) s += `<rect x="${x}" y="${y}" width="${w * done}" height="24" rx="12" fill="${C}"/>`;
  });
  const end = tx + 5.9 * col, my = top + 44 + 7 * rowH + 12;
  s += `<rect x="${end - 12}" y="${my - 12}" width="24" height="24" fill="${W}" transform="rotate(45 ${end} ${my})"/>`;
  const today = tx + 3.35 * col;
  s += `<path d="M${today} ${top + 30}V${Y0 + BH - 24}" stroke="${W}" stroke-width="3" stroke-dasharray="10 8"/><circle cx="${today}" cy="${top + 30}" r="7" fill="${W}"/>`;
  return s;
}

function budgetTable() {
  let s = windowCard(X0, Y0, BW, BH);
  const ix = X0 + 26, iw = BW - 52, top = Y0 + 80, rowH = 56;
  s += `<rect x="${ix}" y="${top}" width="${iw}" height="44" rx="10" fill="${N}"/>`
    + bar(ix + 64, top + 16, 120, 12, MUTE) + bar(ix + 360, top + 16, 50, 12, MUTE) + bar(ix + iw - 140, top + 16, 116, 12, MUTE);
  const widths = [210, 170, 240, 150, 200, 180];
  widths.forEach((w, i) => {
    const y = top + 56 + i * rowH;
    if (i % 2) s += `<rect x="${ix}" y="${y}" width="${iw}" height="${rowH - 6}" rx="8" fill="${N}" fill-opacity=".45"/>`;
    const checked = i < 4;
    s += `<rect x="${ix + 18}" y="${y + 9}" width="26" height="26" rx="7" fill="${checked ? C : "none"}" stroke="${checked ? C : S4}" stroke-width="2"/>`;
    if (checked) s += `<path d="m${ix + 24} ${y + 22} 5 5 9-10" fill="none" stroke="${N}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += bar(ix + 64, y + 16, w, 12) + bar(ix + 360, y + 16, 40 + (i % 2) * 14, 12) + bar(ix + iw - 24 - (90 + (i * 23) % 40), y + 16, 90 + (i * 23) % 40, 12, W);
  });
  const ty = top + 56 + widths.length * rowH + 10;
  s += `<rect x="${ix}" y="${ty}" width="${iw}" height="60" rx="12" fill="${C}" fill-opacity=".14" stroke="${C}" stroke-width="2"/>`
    + bar(ix + 24, ty + 23, 110, 14, W) + bar(ix + iw - 194, ty + 20, 170, 20, C);
  return s;
}

function documentSheet(sym) {
  let s = `<rect x="300" y="402" width="400" height="520" rx="12" fill="${MUTE}" fill-opacity=".28"/>`
    + `<rect x="380" y="432" width="400" height="520" rx="12" fill="${PAPER}"/>`;
  const px = 420, line = (y, w, f = COLORS.line, h = 11) => bar(px, y, w, h, f);
  s += `<g transform="translate(${px} 470) scale(0.7)">${sym}</g>`;
  s += bar(px + 76, 478, 150, 16, N) + bar(px + 76, 506, 96, 10, COLORS.steel);
  s += line(570, 320) + line(594, 300) + line(618, 250);
  s += `<rect x="${px}" y="654" width="320" height="150" rx="8" fill="none" stroke="${COLORS.line}" stroke-width="2"/>`;
  for (let i = 0; i < 4; i++) {
    const y = 678 + i * 32;
    s += bar(px + 18, y, 150 - i * 12, 10, COLORS.line) + bar(px + 240, y, 62, 10, i === 3 ? COLORS.blue700 : COLORS.steel);
  }
  s += `<path d="M${px} 878H${px + 150}" stroke="${N}" stroke-width="2"/>` + line(892, 100, COLORS.line, 9);
  const hx = 770, hy = 900;
  s += `<polygon points="${hexPts(hx, hy, 66)}" fill="${C}"/><path d="m${hx - 26} ${hy + 2} 17 17 34-36" fill="none" stroke="${N}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
  return s;
}

function phone(sym) {
  const x = 395, y = 395, w = 290, h = 560;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="46" fill="${N9}" stroke="${S4}" stroke-width="3"/>`
    + `<rect x="${x + 14}" y="${y + 14}" width="${w - 28}" height="${h - 28}" rx="34" fill="${N8}"/>`
    + `<rect x="${x + w / 2 - 44}" y="${y + 26}" width="88" height="20" rx="10" fill="${N9}"/>`;
  const ix = x + 34, iw = w - 68;
  s += `<g transform="translate(${ix} ${y + 68}) scale(0.42)">${sym}</g>` + bar(ix + 46, y + 80, 110, 12, W);
  s += `<rect x="${ix}" y="${y + 126}" width="${iw}" height="104" rx="16" fill="${N}"/>`
    + bar(ix + 18, y + 146, 80, 9) + bar(ix + 18, y + 168, 140, 20, W) + bar(ix + 18, y + 204, 90, 8, COLORS.profit);
  const base = y + 352;
  s += `<rect x="${ix}" y="${y + 244}" width="${iw}" height="124" rx="16" fill="${N}"/>`;
  [50, 78, 60, 92, 70].forEach((bh, i) => {
    s += `<rect x="${ix + 22 + i * 40}" y="${base - bh}" width="22" height="${bh}" rx="5" fill="${i === 3 ? C : S4}"/>`;
  });
  for (let i = 0; i < 3; i++) {
    const ry = y + 386 + i * 46;
    s += `<circle cx="${ix + 14}" cy="${ry + 14}" r="14" fill="${N}"/>` + bar(ix + 40, ry + 4, 120 - i * 16, 10, MUTE) + bar(ix + 40, ry + 20, 70, 8);
  }
  const card = (cx, cy, kind) => {
    const cw = 214, ch = 88, l = cx - cw / 2, t = cy - ch / 2;
    const mark = kind === "ok"
      ? `<circle cx="${l + 40}" cy="${cy}" r="20" fill="${COLORS.profit}"/><path d="m${l + 31} ${cy} 6 6 12-13" fill="none" stroke="${W}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`
      : `<circle cx="${l + 40}" cy="${cy}" r="20" fill="${C}"/>${icon("financeiro", l + 40, cy, 24, { w: N, c: N, sw: 2.6 })}`;
    return `<rect x="${l}" y="${t}" width="${cw}" height="${ch}" rx="18" fill="${N8}" stroke="${LN}" stroke-width="2"/>${mark}`
      + bar(l + 72, cy - 16, 110, 11, W) + bar(l + 72, cy + 6, 76, 9);
  };
  return s + card(300, 560, "ok") + card(780, 790, "chart");
}

function network(markDark) {
  let s = `<polygon points="${hexPts(CX, CY, 290)}" fill="none" stroke="${LN}" stroke-width="2"/>`;
  const names = ["obras", "financeiro", "documentos", "relatorios", "equipe", "suprimentos"];
  const nodes = names.map((n, i) => {
    const a = Math.PI / 180 * (60 * i - 90);
    return [n, CX + 290 * Math.cos(a), CY + 290 * Math.sin(a) * 0.86];
  });
  for (const [, x, y] of nodes) s += `<path d="M${CX} ${CY}L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${S4}" stroke-width="3" stroke-dasharray="4 10" stroke-linecap="round"/>`;
  s += `<circle cx="${CX}" cy="${CY}" r="118" fill="${N}" stroke="${LN}" stroke-width="2"/>`
    + `<g transform="translate(${CX - 90} ${CY - 90}) scale(1.8)">${markDark}</g>`;
  for (const [n, x, y] of nodes)
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="64" fill="${N8}" stroke="${C}" stroke-width="3"/>${icon(n, x, y, 62, { sw: 1.7 })}`;
  return s;
}

/** Aspas grandes, para posts de depoimento. */
function quotes(fill) {
  const q = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="62" fill="${fill}"/>`
    + `<path fill="${fill}" d="M${cx - 62} ${cy}C${cx - 62} ${cy - 96} ${cx - 10} ${cy - 160} ${cx + 52} ${cy - 176}L${cx + 60} ${cy - 146}C${cx + 14} ${cy - 128} ${cx - 16} ${cy - 92} ${cx - 8} ${cy - 50}Z"/>`;
  return q(CX - 92, CY + 60) + q(CX + 92, CY + 60);
}

function hexTexture([w, h]) {
  const r = 64, dx = r * Math.sqrt(3), dy = r * 1.5;
  let s = "";
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  for (let row = -1; row * dy < h + r; row++) {
    for (let col = -1; col * dx < w + dx; col++) {
      const cx = col * dx + (row % 2 ? dx / 2 : 0), cy = row * dy, v = rnd();
      const fill = v > 0.9 ? N8 : "none";
      s += `<polygon points="${hexPts(cx, cy, r - 4)}" fill="${fill}" stroke="${v > 0.96 ? C : S4}" stroke-opacity="${v > 0.96 ? 0.9 : 0.35}" stroke-width="2"/>`;
      if (v > 0.8 && v < 0.86) s += `<circle cx="${cx.toFixed(1)}" cy="${(cy - r + 4).toFixed(1)}" r="7" fill="${C}"/>`;
    }
  }
  return s;
}

export function instagram(p, { out, png, markGroup, tones, lockupV, lockupH }) {
  if (p.slug !== "summa-erp") return;
  const d = `${p.slug}/instagram`;
  const T = tones(p);
  const markDark = markGroup(T.dark);
  const symLight = markGroup({ ...T.light, withHex: false });
  const symDark = markGroup({ ...T.dark, withHex: false });
  const save = (rel, size, body, label, width = size[0]) => {
    const svg = doc(size, body, label);
    out(`${d}/${rel}`, png(svg, width));
  };

  /* Foto de perfil: quadrado navy; o Instagram corta em círculo. Hexágono a 70% da altura. */
  const PF = [1080, 1080];
  save("perfil/foto-perfil.png", PF,
    `<rect width="1080" height="1080" fill="${N}"/><g transform="translate(540 540) scale(8) translate(-50 -50)">${markDark}</g>`, p.name);
  save("perfil/foto-perfil-so-s.png", PF,
    `<rect width="1080" height="1080" fill="${N}"/><g transform="translate(540 540) scale(9.4) translate(-50 -50)">${symDark}</g>`, p.name);

  /* Capas de destaque (Stories 9:16): ícone dentro do hexágono, no centro do círculo. */
  const covers = ["conheca", "funcoes", "obras", "financeiro", "depoimentos", "duvidas", "contato"];
  covers.forEach((name, i) => {
    const inner = name === "conheca"
      ? `<g transform="translate(540 960) scale(4.4) translate(-50 -50)">${symDark}</g>`
      : icon(name, 540, 960, 400, { sw: 1.5 });
    save(`destaques/${String(i + 1).padStart(2, "0")}-${name}.png`, STORY,
      `<rect width="1080" height="1920" fill="${N}"/><polygon points="${hexPts(540, 960, 400)}" fill="none" stroke="${S4}" stroke-width="8" stroke-linejoin="round"/>${inner}`,
      name);
  });

  /* Logo para o SmartPost (Identidade visual do perfil): branco, fundo transparente, até 600 px. */
  out(`${d}/smartpost/logo-branco.png`, png(lockupH(p, "mono-white"), 600));

  /* Álbum do SmartPost: 1080 x 1350, sem texto, desenho na área segura central. */
  const album = [
    ["01-marca-simbolo-navy", bg(FEED) + `<polygon points="${hexPts(CX, CY, 560)}" fill="none" stroke="${W}" stroke-opacity=".05" stroke-width="3"/><g transform="translate(${CX} ${CY}) scale(5.2) translate(-50 -50)">${markDark}</g>`],
    ["02-marca-lockup-navy", bg(FEED) + embed(lockupV(p, "dark"), CX, CY, 560)],
    ["03-marca-lockup-claro", bg(FEED, { fill: PAPER, ink: N }) + embed(lockupV(p, "light"), CX, CY, 560)],
    ["04-textura-hexagonos", `<rect width="1080" height="1350" fill="${N}"/>` + hexTexture(FEED)],
    ["05-textura-vigas", `<rect width="1080" height="1350" fill="${N9}"/><g transform="translate(${CX} ${CY}) scale(18) translate(-50 -50)">${symDark}</g>`],
    ["06-ilustracao-painel-financeiro", bg(FEED) + dashboard()],
    ["07-ilustracao-cronograma-obra", bg(FEED) + gantt()],
    ["08-ilustracao-orcamento", bg(FEED) + budgetTable()],
    ["09-ilustracao-proposta-pdf", bg(FEED) + documentSheet(symLight)],
    ["10-ilustracao-celular", bg(FEED) + phone(symDark)],
    ["11-ilustracao-integracao", bg(FEED) + network(markDark)],
    ["12-depoimento-aspas-navy", bg(FEED) + quotes(C)],
    ["13-depoimento-aspas-claro", bg(FEED, { fill: PAPER, ink: N }) + quotes(N)],
    ["14-fundo-grade-navy", bg(FEED) + `<g transform="translate(${CX} ${CY}) scale(7.5) translate(-50 -50)" opacity=".07"><polygon points="9.3,26.5 50,3 90.7,26.5 90.7,73.5 50,97 9.3,73.5" fill="none" stroke="${W}" stroke-width=".5"/></g>`],
  ];
  for (const [name, body] of album) save(`album/${name}.png`, FEED, body, name);
}
