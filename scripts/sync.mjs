// Copia os ativos de um produto para um projeto Next.js (App Router).
// Uso: npm run sync -- --product summa-erp --project ../mestre_erp/frontend
//   Copia para <project>/src/app: favicon.ico, icon.svg, apple-icon.png, manifest.webmanifest
//   Copia para <project>/public:  icon-192.png, icon-512.png, icon-maskable-512.png, brand/*.svg
//   Copia para <project>/src/components/brand: BrandLogo.tsx e brand.css
import { copyFileSync, mkdirSync, existsSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > -1 ? process.argv[i + 1] : undefined; };
const product = arg("product"), project = arg("project") && resolve(arg("project"));
if (!product || !project) { console.error("Uso: npm run sync -- --product <summa-erp|smartobra|smartweb> --project <pasta do app Next>"); process.exit(1); }
const src = join(ROOT, product);
if (!existsSync(src)) { console.error(`Produto desconhecido: ${product}. Rode npm run build antes.`); process.exit(1); }
const app = existsSync(join(project, "src/app")) ? join(project, "src/app") : join(project, "app");

const copy = (from, to) => { mkdirSync(dirname(to), { recursive: true }); copyFileSync(from, to); console.log(`  ${to.replace(project, ".")}`); };
console.log(`${product} → ${project}`);
copy(join(src, "favicon/favicon.ico"), join(app, "favicon.ico"));
copy(join(src, "favicon/icon.svg"), join(app, "icon.svg"));
copy(join(src, "favicon/apple-icon.png"), join(app, "apple-icon.png"));
copy(join(src, "favicon/site.webmanifest"), join(app, "manifest.webmanifest"));
for (const f of ["icon-192.png", "icon-512.png", "icon-maskable-512.png"]) copy(join(src, "favicon", f), join(project, "public", f));
for (const f of readdirSync(join(src, "svg"))) copy(join(src, "svg", f), join(project, "public/brand", f));
copy(join(src, "png/og-image.png"), join(project, "public/brand/og-image.png"));
copy(join(src, "png/email-header.png"), join(project, "public/brand/email-header.png"));
copy(join(ROOT, "react/BrandLogo.tsx"), join(project, "src/components/brand/BrandLogo.tsx"));
copy(join(ROOT, "tokens/brand.css"), join(project, "src/components/brand/brand.css"));
console.log("Pronto. Veja docs/INSTALACAO.md para os passos manuais (globals.css, layout.tsx).");
