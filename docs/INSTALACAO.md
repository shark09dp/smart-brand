# Guia de instalação

Os dois projetos usam **Next.js 16 (App Router)** e **Tailwind CSS 4**, então os passos são parecidos. O script `sync` copia os arquivos; os ajustes de código abaixo são feitos uma única vez.

## 0. Gerar os arquivos

```bash
cd smart-brand
npm install
npm run build
```

## 1. Copiar para o projeto

```bash
# ERP
npm run sync -- --product summa-erp --project ../mestre_erp/frontend
# Site comercial do Summa ERP (usa o kit do Summa ERP; troque para smartweb se for a marca do site)
npm run sync -- --product summa-erp --project ../smartweb
```

| Arquivo copiado | Destino | Para que serve |
|---|---|---|
| `favicon.ico`, `icon.svg`, `apple-icon.png` | `src/app/` | O Next gera as tags `<link rel="icon">` e `apple-touch-icon` sozinho |
| `site.webmanifest` | `src/app/manifest.webmanifest` | O Next gera o `<link rel="manifest">` sozinho |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | `public/` | Ícones citados no manifest |
| `svg/*`, `og-image.png`, `email-header.png` | `public/brand/` | Logos para `<img>`, compartilhamento e e-mail |
| `BrandLogo.tsx`, `brand.css` | `src/components/brand/` | Componente do logo e tokens |

Apague o `favicon.ico` antigo e qualquer `icon.*` que sobrar em subpastas de `app/`, para não haver dois ícones concorrendo.

## 2. Tokens de cor (`src/app/globals.css`)

```css
@import "tailwindcss";
@import "../components/brand/brand.css";
```

No **site**, apague do `@theme` do `globals.css` a escala `--color-brand-*` antiga (índigo), porque a de `brand.css` a substitui. Assim, todas as classes `bg-brand-600`, `text-brand-500` etc. passam para o azul Summa sem mexer nos componentes.

No **ERP**, a escala `indigo-*` é sobrescrita em tempo de execução pela cor da empresa (`AppearanceProvider`). Troque a cor padrão, usada quando a empresa não escolheu uma, de índigo para `#0284C7`:

- frontend: `services/settings.ts` (`DEFAULT_BRANDING`) e `components/ErpHeader.tsx`
- backend: `report_kit.py` (`DEFAULT_BRAND`), `pdf_reports.py`, `proposal_xlsx.py`, `smartobra_proposal.py`, `api/settings_routes.py`, `purchasing.py` e `smartobra_portal.py` (`DEFAULT_PRIMARY`)

> Isso muda a aparência das empresas que nunca escolheram uma cor. Avise os clientes antes de publicar.

## 3. Cor do navegador e imagem de compartilhamento (`src/app/layout.tsx`)

```tsx
import type { Metadata, Viewport } from "next";

export const viewport: Viewport = { themeColor: "#0F172A" };

export const metadata: Metadata = {
  // ...o que já existe
  openGraph: { images: ["/brand/og-image.png"] },
};
```

O site já tem um `opengraph-image.tsx`. Mantenha um só: ou apague esse arquivo e use o PNG, ou redesenhe o `.tsx` com as cores novas.

## 4. Logo nas telas

```tsx
import { BrandLogo } from "@/components/brand/BrandLogo";

// Header do site (fundo navy): currentColor = branco
<BrandLogo product="summa-erp" size={34} className="text-white" />

// Login do ERP
<BrandLogo product="summa-erp" variant="lockup" size={64} tagline className="text-ink" />

// Sidebar do ERP, quando a empresa não tem logo
<BrandLogo product="summa-erp" size={28} className="text-slate-900 dark:text-slate-100" />

// Selo de módulo no menu
<BrandLogo product="smartobra" variant="symbol" size={18} title="" />
```

O componente usa `currentColor` na viga inferior e no nome, então acompanha o tema claro e escuro. No tema escuro, se o "ERP" azul ficar escuro demais, defina `--brand-accent: #00A8E8` no container.

| Onde | Arquivo hoje | O que fazer |
|---|---|---|
| Site: header e rodapé | `smartweb/src/components/layout/Logo.tsx` | Trocar o SVG provisório pelo `BrandLogo` |
| ERP: login | `frontend/src/app/login/page.tsx` | Trocar o título em texto pelo lockup |
| ERP: sidebar | `frontend/src/components/ErpSidebar.tsx` | Usar o `BrandLogo` só quando não há `logoSrc` |
| ERP: telas públicas | `esqueci-senha`, `redefinir-senha`, `trocar-senha`, `verificar` | Mesmo cabeçalho do login |
| ERP: painel master | `frontend/src/app/saas-admin/layout.tsx` | Símbolo branco no cabeçalho |
| ERP: portal do cliente e cotação | `frontend/src/app/portal/`, `frontend/src/app/cotacao/` | **Não mexer**: essas telas mostram só a marca da construtora, sem o nome do produto |
| ERP: lixo do template | `frontend/public/{file,globe,next,vercel,window}.svg` e `src/app/page.tsx` | Apagar os SVG; a raiz passa a redirecionar para `/erp` |

## 5. PDFs (ReportLab)

Copie `tokens/brand.py` para `backend/src/services/brand.py`. O símbolo é desenhado em vetor, sem `svglib`:

```python
from reportlab.lib.units import mm
from src.services.brand import draw_symbol, COLORS

def footer(canvas, doc):
    canvas.saveState()
    draw_symbol(canvas, 18 * mm, 8 * mm, 3.2 * mm)
    canvas.setFont("Helvetica", 7)
    canvas.setFillColor(COLORS["steel"])
    canvas.drawString(22.5 * mm, 8.6 * mm, "Gerado pelo Summa ERP")
    canvas.restoreState()

doc.build(story, onFirstPage=footer, onLaterPages=footer)
```

O cabeçalho do PDF continua com o logo **da empresa cliente** (`company_header` em `report_kit.py`): o documento é dela.

## 6. E-mails

Clientes de e-mail não exibem SVG de forma confiável. Use o PNG publicado pelo site ou pelo ERP:

```html
<img src="https://SEU-DOMINIO/brand/email-header.png" width="240" height="55" alt="Summa ERP" style="display:block;border:0">
```

## 7. Conferir

1. `npm run build` no projeto, sem erros.
2. Aba do navegador com o novo favicon nos temas claro e escuro (force a recarga com Ctrl+F5, porque o favicon fica em cache).
3. `/manifest.webmanifest` abre e as três imagens dos ícones carregam.
4. No Chrome: DevTools › Application › Manifest, sem avisos.
5. Link do site colado no WhatsApp mostra a imagem nova (o WhatsApp guarda cache; teste com `?v=2` no fim do link).

## 8. Atualizar a marca depois

Edite `scripts/config.mjs` → `npm run build` → confira o `preview.html` → faça o commit no `smart-brand` → rode o `sync` em cada projeto → faça o commit em cada projeto.
