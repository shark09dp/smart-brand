# Instagram do Summa ERP

Perfil de **propaganda, marketing e depoimentos** do Summa ERP. Este documento traz os textos do perfil, a linha editorial e a ficha para configurar o SmartPost. As imagens são geradas por `npm run build` (veja `scripts/instagram.mjs`) e ficam em `summa-erp/instagram/`.

> O produto se chama **Summa ERP**. Não use "SmartERP" em bio, legenda ou hashtag (guia de marca, seção 7).

## 1. Arquivos

```
summa-erp/instagram/
  perfil/
    foto-perfil.png          1080 x 1080. Símbolo completo (hexágono + S). Use esta.
    foto-perfil-so-s.png     1080 x 1080. Só o S, maior. Alternativa se o hexágono sumir no celular.
  destaques/                 capas dos destaques (1080 x 1920), na ordem sugerida
    01-conheca.png  02-funcoes.png  03-obras.png  04-financeiro.png
    05-depoimentos.png  06-duvidas.png  07-contato.png
  album/                     14 imagens 1080 x 1350 para o álbum do SmartPost (sem texto)
  smartpost/
    logo-branco.png          600 px, fundo transparente: logo do perfil no SmartPost
```

A foto de perfil é quadrada; o Instagram corta em círculo e o símbolo já está dentro da área segura. Envie o PNG como está, sem recortar.

## 2. Perfil

| Campo | Texto |
|---|---|
| Nome de usuário | `@summaerp` (alternativas: `@summa.erp`, `@summaerp.oficial`). Confira a disponibilidade. |
| Nome (aparece na busca) | `Summa ERP · Gestão de obras e empresas` |
| Categoria | Software (ou "Empresa de software") |
| Conta | Profissional → Empresa. Necessária para o SmartPost publicar pela API. |
| Link | Página do Summa ERP no site (com UTM `?utm_source=instagram&utm_medium=bio`) |
| Botões | WhatsApp comercial e e-mail |

### Bio (máximo de 150 caracteres)

**Opção A, recomendada** (144 caracteres):

```
ERP para construtoras, escritórios e empresas.
Obra, financeiro e fiscal num só sistema.
📊 Margem por obra em tempo real
👇 Peça uma demonstração
```

**Opção B, mais curta** (83 caracteres):

```
Gestão empresarial que conecta obra, escritório e financeiro.
👇 Conheça o Summa ERP
```

**Opção C, foco em depoimentos** (115 caracteres; só depois do primeiro depoimento publicado):

```
O ERP de quem constrói e projeta.
Financeiro, fiscal, obras e projetos integrados.
💬 Veja quem já usa nos destaques
```

### Destaques

| Ordem | Nome | Capa | O que guardar |
|---|---|---|---|
| 1 | Conheça | `01-conheca.png` | O que é o Summa ERP em 3 ou 4 stories, para quem acabou de chegar |
| 2 | Funções | `02-funcoes.png` | Um story por funcionalidade (seção 5) |
| 3 | Obras | `03-obras.png` | SmartObra: orçamento, cronograma, RDO, medições, margem por obra |
| 4 | Financeiro | `04-financeiro.png` | Contas, conciliação, prestação de contas, exportação contábil, relatórios |
| 5 | Depoimentos | `05-depoimentos.png` | Depoimentos de clientes, sempre com autorização (seção 6) |
| 6 | Dúvidas | `06-duvidas.png` | Perguntas frequentes: implantação, suporte, acesso pelo celular, dados |
| 7 | Contato | `07-contato.png` | Como pedir uma demonstração |

## 3. Identidade visual no feed

- **Fundo navy `#0F172A`** em quase todas as peças, com o ciano `#00A8E8` como destaque. O feed fica escuro e consistente com o login do ERP e a imagem de compartilhamento do site.
- **Título em branco, destaque em ciano.** Ciano é cor gráfica: nunca use texto ciano sobre fundo branco (contraste 2,7:1). Em fundo claro, o destaque em texto é o azul `#0369A1`.
- **Fonte:** Geist nas peças feitas fora do SmartPost. No SmartPost, que não tem Geist, use Montserrat nos títulos e Source Sans 3 no texto.
- **Logo:** nos posts, o lockup branco (`logo-branco.png`) no rodapé. Sobre foto, sempre a versão monocromática branca.
- **Ilustrações, não telas falsas:** as imagens do álbum mostram a interface de forma esquemática, sem números. Quando o post citar um dado ou uma tela de verdade, use um print real do ERP com dados de demonstração, nunca de cliente.
- **Não faça:** degradê no símbolo, símbolo girado ou recolorido, emoji no lugar do logo.

## 4. Tom de voz

- **Direto e concreto.** Fale do problema do dia a dia ("a planilha de custos da obra não bate com o financeiro") e de como o sistema resolve, em uma frase.
- **Profissional, sem jargão vazio.** Nada de "revolucionário", "disruptivo" ou "o melhor ERP do Brasil".
- **Sem promessa de resultado.** Não prometa "reduza 30% dos custos" sem um caso real que comprove o número.
- **Você, não "o cliente".** Trate quem lê por "você" e a empresa dele por "sua empresa" ou "sua obra".
- **Chamada para ação simples:** "Peça uma demonstração pelo link da bio" ou "Mande DEMO no direct".

## 5. Pilares de conteúdo

| Pilar | Peso | Exemplos | Imagens do álbum |
|---|---|---|---|
| **Funcionalidades** | 40% | Uma função por post: o problema, como funciona e o ganho | 06 a 11 |
| **Dores da gestão** | 20% | Conteúdo educativo: custo de obra fora do orçamento, conciliação manual, retrabalho com planilha | 04, 05, 14 |
| **Depoimentos e casos** | 20% | Fala do cliente, antes e depois, resultado medido | 12, 13 |
| **Novidades e bastidores** | 10% | Versão nova, função lançada, equipe de suporte | 01, 02, 11 |
| **Oferta** | 10% | Demonstração, condição de implantação, convite para conversar | 01, 02, 03 |

### Funcionalidades que existem hoje no ERP

Baseado nas telas do `mestre_erp`. **Confira com o time antes de postar** e não anuncie o que ainda está no backlog.

**Summa ERP (core)**
- Painel geral com os números da empresa
- Lançamentos financeiros: contas a pagar e a receber
- Fiscal (parte do core, segundo o guia de marca; confirme o que já está pronto antes de anunciar)
- Conciliação bancária
- Prestação de contas (extratos de despesas)
- Exportação contábil para o escritório de contabilidade
- Estoque e suprimentos, com cotação de fornecedores
- Cadastro de pessoas: clientes, fornecedores e colaboradores
- Documentos, com leitura por IA
- Relatórios
- Acesso pelo celular (PWA)
- White-label: o ERP mostra a marca da empresa do cliente

**SmartObra (módulo de obras, vendido à parte)**
- Orçamento com copiloto de IA, composições próprias e conversão em contrato
- Cronograma e acompanhamento do avanço físico
- RDO (diário de obra)
- Contratos e medições de empreiteiros
- Alocação de equipe e equipamentos
- Margem por obra em tempo real: planejado × realizado, com alerta de prazo e orçamento
- Análise de valor agregado (EVM) e raio-X da obra
- Segurança do trabalho e conformidade
- Portal do cliente da obra e boletim por WhatsApp
- Propostas em PDF

**Arquitetura e Projetos (módulo vendido à parte)**
- Projetos com fases NBR e responsáveis

## 6. Depoimentos: regras

1. **Só depoimento real, com autorização por escrito** (e-mail ou mensagem salva) para usar nome, cargo, empresa e foto. Guarde a autorização.
2. **Nunca invente nem "melhore"** a fala. Pode cortar trechos, sem mudar o sentido; mostre a versão final ao cliente antes de publicar.
3. **Números só com comprovação** ("fechamos o mês em 2 dias, antes eram 7" só se o cliente disse e confirma).
4. **Prints sem dados de clientes:** nada de nomes de obras, valores ou CNPJ reais. Use a base de demonstração.
5. Sem foto autorizada, use a imagem `12-depoimento-aspas-navy.png` ou `13-depoimento-aspas-claro.png` e o nome da empresa (se autorizado).

## 7. Grade inicial (9 primeiros posts)

O feed mostra 3 por linha. Publique de baixo para cima nesta ordem, para que o post 1 fique por último, embaixo à direita.

| # | Formato | Tema | Imagem |
|---|---|---|---|
| 1 | Post único | Apresentação: "Summa ERP: obra, escritório e financeiro no mesmo sistema" | 02 |
| 2 | Carrossel | 5 sinais de que sua empresa já precisa de um ERP | 04 |
| 3 | Carrossel | Margem por obra em tempo real: planejado × realizado | 06 |
| 4 | Carrossel | Cronograma da obra ligado ao custo | 07 |
| 5 | Post único | Conciliação bancária sem planilha | 14 |
| 6 | Carrossel | Do orçamento à proposta em PDF | 09 |
| 7 | Carrossel | Tudo integrado: compras, estoque, financeiro e obra | 11 |
| 8 | Post único | Acompanhe a empresa pelo celular | 10 |
| 9 | Post único | Peça uma demonstração | 01 |

Depoimentos entram assim que houver o primeiro cliente autorizado.

### Hashtags

Use de 3 a 5 por post, variando:
`#summaerp` `#erp` `#gestaoempresarial` `#gestaodeobras` `#construcaocivil` `#engenhariacivil` `#arquitetura` `#gestaofinanceira` `#construtora` `#orcamentodeobra` `#diariodeobra` `#pme`

## 8. Configuração no SmartPost

### 8.1 Álbum

1. Em **Imagens → Novo álbum**, crie o álbum **"Summa ERP"**.
2. Importe a pasta `summa-erp/instagram/album/` (ou um ZIP com ela). São PNG de 1080 × 1350; o SmartPost converte para JPG e a IA descreve cada imagem.
3. Ao criar um post do Summa ERP, escolha esse álbum em **Fotos**.
4. Quando tiver prints reais do ERP (dados de demonstração) ou fotos autorizadas de clientes e obras, importe no mesmo álbum: ficam melhores que as ilustrações nos posts de funcionalidade.

As imagens não têm texto e o desenho fica numa faixa central de 700 × 560 px. Assim ele aparece inteiro nos cortes do SmartPost: post 4:5, Stories 9:16 e a foto no topo dos estilos "Moldura" e "Dividido".

### 8.2 Perfil de conteúdo (Perfis → Novo perfil)

| Campo | Valor |
|---|---|
| Nome | Summa ERP |
| Pesquisa | Sem pesquisa (`none`): o tema não é biomédico |
| Público | Donos e gestores de construtoras, escritórios de engenharia e arquitetura e pequenas e médias empresas que hoje controlam obra, compras e financeiro em planilhas ou em sistemas que não conversam entre si. |
| Tom | Direto, concreto e profissional. Frases curtas, um problema real por post, sem jargão nem superlativos. Trata o leitor por "você". |
| Diretrizes de marca | Nome sempre "Summa ERP" (nunca "SmartERP"). SmartObra é o módulo de obras do Summa ERP; Arquitetura e Projetos é o módulo de escritórios. Cores: navy #0F172A e ciano #00A8E8. Chamada para ação: demonstração pelo link da bio ou palavra DEMO no direct. |
| Restrições | Não inventar funcionalidades, números, percentuais, clientes nem depoimentos. Não prometer resultado financeiro. Não citar concorrentes pelo nome. Não mostrar dados de clientes. Só anunciar o que está na lista de funcionalidades. |
| Pilares | Funcionalidades do Summa ERP · Dores da gestão de obras e empresas · Depoimentos e casos de clientes · Novidades do sistema · Demonstração e oferta |

**Instrução do perfil (system prompt):**

```
Você escreve posts de Instagram para o Summa ERP, um sistema de gestão empresarial (financeiro,
fiscal, estoque, suprimentos e documentos) com módulos para obras (SmartObra) e para escritórios
de arquitetura (Arquitetura e Projetos). O objetivo do perfil é apresentar o sistema, mostrar
funcionalidades e publicar depoimentos de clientes.

Cada post trata de UM problema da rotina do leitor e mostra como o Summa ERP resolve, sem exagero.
Estrutura do carrossel: capa com a dor ou a pergunta; 3 a 5 slides com o como funciona, um passo
por slide; fechamento com a chamada para a demonstração.

Fale só das funcionalidades listadas nas diretrizes. Se o pedido citar algo que não está lá,
deixe de fora e avise na nota ao revisor. Depoimentos: use somente o texto exato que vier no
pedido, com o nome e a empresa informados; nunca crie depoimento.
```

Cole a lista da seção 5 (Funcionalidades que existem hoje) no campo de diretrizes, depois do texto acima, para a IA saber o que pode anunciar.

### 8.3 Identidade visual do perfil

| Campo | Valor | Por quê |
|---|---|---|
| Layout | `frame` (Moldura) | A ilustração aparece inteira numa moldura no topo, com o texto abaixo, sobre o navy |
| Alinhamento | `left` | |
| Fundo | `#0F172A` | Navy da marca |
| Texto | `#FFFFFF` | |
| Destaque | `#00A8E8` | Ciano Summa. No slide de fechamento vira fundo, com texto navy |
| Fonte do título | `montserrat` | A mais próxima da Geist entre as do SmartPost |
| Fonte do texto | `sourcesans` | |
| @ | `@summaerp` | |
| Preferência de foto | `ilustrações de interface e marca do álbum; prints reais só com dados de demonstração; sem pessoas não autorizadas` | |
| Logo | `summa-erp/instagram/smartpost/logo-branco.png` | Branco e transparente: funciona no navy, sobre foto e no fechamento ciano |

### 8.4 Ficha de produto (Produtos → Novo)

Use nos posts de oferta: o SmartPost só escreve os fatos que estiverem na ficha.

| Campo | Valor |
|---|---|
| Nome | Summa ERP |
| Tipo | Outro |
| Para quem é | Construtoras, escritórios de engenharia e arquitetura e PMEs que querem obra, compras e financeiro no mesmo sistema |
| Para quem não é | *(preencher: ex.: quem só precisa emitir nota fiscal avulsa)* |
| Resultado | Ver em um só lugar o financeiro da empresa e, com o SmartObra, o custo e o prazo de cada obra, planejado × realizado |
| O que inclui | Core: financeiro, conciliação, estoque, suprimentos, documentos, relatórios. Módulos à parte: SmartObra e Arquitetura e Projetos |
| Acesso | Sistema web, no navegador e no celular |
| Preço, garantia, prazo, vagas | **Só valores reais.** Deixe em branco até definir. |
| Chamada | Link na bio, ou palavra `DEMO` no direct |
| Objeções | *(preencher com as perguntas que os clientes fazem: implantação, migração de planilhas, suporte, segurança dos dados)* |
