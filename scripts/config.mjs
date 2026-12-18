// Fonte única das cores e dos produtos. Mude aqui e rode `npm run build`.
export const NAVY = "#0F172A";

export const COLORS = {
  navy800: "#1E293B",
  navy950: "#0B1120",
  cyan: "#00A8E8",        // viga do símbolo Summa (gráfico, nunca texto sobre branco)
  blue600: "#0284C7",     // botões
  blue700: "#0369A1",     // links e texto azul sobre branco
  amber: "#F59E0B",       // viga do símbolo SmartObra
  amber600: "#D97706",
  amber700: "#B45309",    // texto âmbar sobre branco
  violet: "#7C3AED",      // SmartWeb
  violet400: "#A78BFA",
  pink: "#DB2777",        // SmartPost
  pink400: "#F472B6",
  steel: "#64748B",
  line: "#CBD5E1",
  paper: "#F8FAFC",
  profit: "#059669",
  overrun: "#DC2626",
  warning: "#D97706",
};

export const PRODUCTS = [
  {
    slug: "summa-erp", name: "Summa ERP", short: "Summa ERP", a: "Summa", b: " ERP",
    tagline: "GESTÃO EMPRESARIAL",
    description: "ERP para obras, arquitetura e gestão empresarial.",
    startUrl: "/",
    color: COLORS.cyan, colorDark: COLORS.cyan, accentLight: COLORS.blue600, accentDark: COLORS.cyan,
  },
  {
    slug: "smartobra", name: "SmartObra", short: "SmartObra", a: "Smart", b: "Obra",
    tagline: "GESTÃO DE OBRAS",
    description: "Módulo de engenharia e obras do Summa ERP.",
    startUrl: "/",
    color: COLORS.amber, colorDark: COLORS.amber, accentLight: COLORS.amber600, accentDark: COLORS.amber,
  },
  {
    slug: "smartweb", name: "SmartWeb", short: "SmartWeb", a: "Smart", b: "Web",
    tagline: "SOLUÇÕES DIGITAIS",
    description: "Soluções digitais.",
    startUrl: "/",
    color: COLORS.violet, colorDark: COLORS.violet400, accentLight: COLORS.violet, accentDark: COLORS.violet400,
  },
  {
    slug: "smartpost", name: "SmartPost", short: "SmartPost", a: "Smart", b: "Post",
    tagline: "CONTEÚDO PROFISSIONAL",
    description: "Criação e curadoria de conteúdo profissional para o Instagram.",
    startUrl: "/",
    color: COLORS.pink, colorDark: COLORS.pink400, accentLight: COLORS.pink, accentDark: COLORS.pink400,
  },
];
