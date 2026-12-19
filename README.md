# smart-brand

Identidade visual do **Summa ERP**, da **SmartObra**, da **SmartWeb** e do **SmartPost**: logomarcas, ícones, favicons, manifesto PWA, tokens de cor e o componente React do logo. Esta é a fonte única dos arquivos de marca: o site e o ERP recebem cópias daqui, e ninguém edita esses arquivos dentro dos projetos.

> **Status: v1.0 aprovada** e aplicada no site (smartweb), no Summa ERP e no SmartPost. Abra o `preview.html` para ver tudo aplicado.

## Prévia

O GitHub não renderiza HTML. Para ver a prancha de aprovação:

```bash
git clone https://github.com/shark09dp/smart-brand.git
# depois abra smart-brand/preview.html no navegador
```

## O que tem aqui

```
summa-erp/ smartobra/ smartweb/ smartpost/   um kit completo por produto
  svg/
    lockup-horizontal[-dark|-mono|-mono-white].svg   símbolo + nome (texto em contorno)
    lockup-vertical[-dark].svg
    mark[-dark|-mono|-mono-white].svg  símbolo completo (hexágono + nós + S)
    symbol[-dark].svg                  só o S, para 20 a 47 px
    app-icon.svg                       ícone arredondado em fundo navy
    og-image.svg
  favicon/
    favicon.ico (16, 32, 48)  icon.svg  favicon-16/32/48.png
    apple-icon.png (180)  icon-192.png  icon-512.png  icon-maskable-512.png
    site.webmanifest
  png/
    lockups @2x, mark-1024, app-icon-1024, og-image (1200x630), email-header
summa-erp/instagram/          foto de perfil, capas de destaque, logo e álbum do SmartPost
tokens/
  brand.css    @theme do Tailwind v4
  brand.json   cores, produtos e geometria
  brand.ts     o mesmo, tipado
  brand.py     cores + draw_symbol() para PDFs no ReportLab
react/
  BrandLogo.tsx  componente sem dependências (lockup, mark, symbol)
scripts/
  config.mjs   cores, nomes e linhas de apoio: a única coisa que se edita à mão
  build.mjs    gera todos os arquivos acima
  instagram.mjs  peças do Instagram do Summa ERP (chamado pelo build)
  sync.mjs     copia um kit para um projeto Next.js
docs/
  GUIA_DE_MARCA.md   regras de uso
  INSTAGRAM_SUMMA_ERP.md  bio, destaques, linha editorial e configuração no SmartPost
  INSTALACAO.md      como aplicar no site, no ERP, nos PDFs e nos e-mails
preview.html         prancha de aprovação
```

## Comandos

```bash
npm install
npm run build                                   # regera tudo a partir de scripts/config.mjs
npm run sync -- --product summa-erp --project ../mestre_erp/frontend
```

Para mudar uma cor, um nome ou uma linha de apoio, edite `scripts/config.mjs`, rode `npm run build`, confira o `preview.html` e faça o commit dos arquivos gerados junto com a mudança.

## Uso da marca

Os nomes Summa ERP, SmartObra, SmartWeb e SmartPost e seus símbolos são marcas dos seus titulares. O repositório é público para facilitar o uso nos projetos, mas **isso não concede licença de uso da marca a terceiros**. Veja o [LICENSE.md](LICENSE.md).
