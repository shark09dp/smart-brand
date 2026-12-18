# Guia de marca

## 1. Arquitetura

| Produto | Papel | Cor da viga superior | Linha de apoio |
|---|---|---|---|
| **Summa ERP** | Marca-mãe: o ERP (core obrigatório) | Ciano `#00A8E8` | Gestão empresarial |
| **SmartObra** | Módulo de engenharia e obras do Summa ERP | Âmbar `#F59E0B` | Gestão de obras |
| **SmartWeb** | Mesma família, nome e cor próprios | Violeta `#7C3AED` (no escuro, `#A78BFA`) | Soluções digitais *(provisória)* |
| **SmartPost** | App de conteúdo para o Instagram | Rosa `#DB2777` (no escuro, `#F472B6`) | Conteúdo profissional |

O que **nunca muda** entre produtos: a geometria do S, a viga inferior (navy no claro, branca no escuro), o hexágono, a fonte Geist e o navy `#0F172A`.
O que **muda**: a cor da viga superior e do nó esquerdo, a segunda palavra do nome e a linha de apoio.

Fiscal e financeiro fazem parte do core do Summa ERP e **não** ganham marca própria. Só recebe kit o que é vendido à parte. Para criar um módulo novo, adicione uma entrada em `scripts/config.mjs` com uma cor que não seja verde, vermelho nem amarelo-alerta (sugestão: ciano-escuro `#0891B2`) e rode `npm run build`.

## 2. O símbolo

O S é formado por duas vigas isométricas (ângulos de 30°, paralelas às faces do hexágono). A viga inferior é a superior girada 180° em torno do centro. O hexágono e os dois nós representam a rede de dados que liga obra, financeiro e escritório.

| Versão | Arquivo | Quando usar |
|---|---|---|
| Completa | `mark*.svg` | 48 px ou mais: login, capa de proposta, apresentação |
| Só o S | `symbol*.svg` | 20 a 47 px: sidebar recolhida, header, rodapé de PDF, selo de módulo |
| Favicon | `favicon/icon.svg`, `favicon.ico` | Abaixo de 20 px. Vigas mais grossas e fundo navy próprio |
| Ícone de app | `app-icon.svg`, `icon-*.png` | Tela inicial do celular, PWA, atalho |
| Lockup horizontal | `lockup-horizontal*.svg` | Padrão para cabeçalhos, site, e-mail |
| Lockup vertical | `lockup-vertical*.svg` | Espaços quadrados: tela de login, cartaz, adesivo |
| Monocromática | `*-mono.svg`, `*-mono-white.svg` | Impressão P&B, gravação, carimbo, fundos fotográficos |

## 3. Área de proteção e tamanho mínimo

- Em volta do lockup, deixe livre pelo menos **metade da largura do hexágono**.
- Lockup horizontal: no mínimo **120 px** de largura na tela ou **30 mm** no impresso. Abaixo disso, use só o símbolo.
- Símbolo completo: mínimo de 48 px. Só o S: mínimo de 16 px (versão favicon).

## 4. Cores

| Nome | HEX | Token Tailwind | Uso | Texto sobre branco |
|---|---|---|---|---|
| Deep Navy | `#0F172A` | `navy-900` | Fundo de marca, texto, viga inferior | 17,9:1 ✓ |
| Ciano Summa | `#00A8E8` | `brand-400` | Símbolo, destaques sobre navy | 2,7:1 ✗ só gráfico |
| Azul 600 | `#0284C7` | `brand-600` | Botão primário (texto branco em negrito) | 4,1:1, texto grande |
| Azul 700 | `#0369A1` | `brand-700` | Links e texto azul | 5,9:1 ✓ |
| Âmbar SmartObra | `#F59E0B` | `smartobra` | Símbolo; fundo com texto navy (8,3:1) | 2,2:1 ✗ só gráfico |
| Âmbar texto | `#D97706` / `#B45309` | `smartobra-text` / `amber700` | "Obra" no lockup / texto corrido | 3,2:1 título · 5,0:1 ✓ |
| Violeta SmartWeb | `#7C3AED` | `smartweb` | Símbolo e texto | 5,7:1 ✓ |
| Rosa SmartPost | `#DB2777` | `smartpost` | Símbolo, botões com texto branco | 4,6:1 ✓ |
| Steel | `#64748B` | `steel` | Texto secundário, linha de apoio | 4,8:1 ✓ |
| Lucro | `#059669` | `profit` | Margem positiva, receita | 3,8:1 (texto ≥ 18 px) |
| Estouro | `#DC2626` | `overrun` | Estouro de custo, atraso | 4,8:1 ✓ |
| Alerta | `#D97706` | `warning` | Atenção, sempre com ícone e texto | 3,2:1 (texto ≥ 18 px) |

**Cor de produto é identidade, não estado.** O âmbar da SmartObra não indica "atenção" em tela; para isso existe o `warning`, sempre acompanhado de ícone e texto.

## 5. Tipografia

**Geist** (SIL OFL), já carregada pelo site e pelo ERP via `next/font`.

- Nome nos lockups: Geist SemiBold (600), espaçamento −2%.
- Linha de apoio: Geist Medium (500), caixa alta, espaçamento +20%.
- Interface: Geist 400 e 500. Números de tabela com `font-variant-numeric: tabular-nums`.
- Códigos (obra, NF, pedido): Geist Mono.

Nos SVG de lockup, as letras já estão em contorno: o arquivo não depende de fonte instalada.

## 6. White-label no ERP

O ERP mostra a marca **do cliente** onde ele configurou uma (logo e cor na sidebar, no cabeçalho de PDF, no portal). O Summa aparece:

- na tela de login e nas telas públicas (esqueci a senha, verificação, cotação);
- na sidebar, só quando a empresa não enviou logo;
- como assinatura discreta: "Gerado pelo Summa ERP" no rodapé de PDF.

O portal do cliente e a cotação do fornecedor **não** mostram o Summa: ali a marca é só a da construtora.

## 7. Não faça

- Recolorir o símbolo fora das combinações deste guia ou trocar a cor da viga inferior.
- Girar, espelhar, distorcer, contornar, aplicar sombra, brilho ou degradê.
- Reescrever o nome em outra fonte ou separar o símbolo do nome com outro espaçamento.
- Usar "SmartERP": o produto se chama **Summa ERP**.
- Colocar o lockup colorido sobre foto ou fundo de média luminosidade; use a versão mono.
