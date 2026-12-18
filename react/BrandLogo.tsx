/**
 * Logo dos produtos Summa (Summa ERP, SmartObra, SmartWeb, SmartPost) em SVG nativo, sem dependências.
 *
 *   <BrandLogo product="summa-erp" />                          símbolo + nome, segue a cor do texto
 *   <BrandLogo product="smartobra" variant="symbol" size={24} /> só o S (sidebar, header)
 *   <BrandLogo product="summa-erp" variant="mark" size={96} />  símbolo completo com hexágono (login)
 *
 * tone="auto" (padrão): a viga de baixo e o nome usam currentColor, então o logo
 * acompanha o tema claro/escuro do lugar onde está. Use "mono" para impressão P&B.
 * Fonte: herda a Geist do app (next/font). Copiado de smart-brand/react; não edite no projeto.
 */
import type { CSSProperties } from "react";

export type BrandProduct = "summa-erp" | "smartobra" | "smartweb" | "smartpost";

const PRODUCTS: Record<BrandProduct, { a: string; b: string; tagline: string; color: string; text: string }> = {
  "summa-erp": { a: "Summa", b: " ERP", tagline: "Gestão empresarial", color: "#00A8E8", text: "#0284C7" },
  smartobra: { a: "Smart", b: "Obra", tagline: "Gestão de obras", color: "#F59E0B", text: "#D97706" },
  smartweb: { a: "Smart", b: "Web", tagline: "Soluções digitais", color: "#7C3AED", text: "#7C3AED" },
  smartpost: { a: "Smart", b: "Post", tagline: "Conteúdo profissional", color: "#DB2777", text: "#DB2777" },
};

const HEX = "50,3 90.7,26.5 90.7,73.5 50,97 9.3,73.5 9.3,26.5";
const TOP = "80,30 50,12.68 20,30 20,46 60,69.09 60,59.09 30,41.77 30,34.23 50,22.68 80,40";
const BOTTOM = "20,70 50,87.32 80,70 80,54 40,30.91 40,40.91 70,58.23 70,65.77 50,77.32 20,60";

type Props = {
  product?: BrandProduct;
  /** lockup: símbolo + nome · mark: símbolo com hexágono · symbol: só o S */
  variant?: "lockup" | "mark" | "symbol";
  tone?: "auto" | "mono";
  /** Altura do símbolo em px. */
  size?: number;
  /** Mostra a linha de apoio sob o nome (só no lockup). */
  tagline?: boolean;
  className?: string;
  style?: CSSProperties;
  /** Texto acessível; vazio quando o logo é decorativo ao lado do nome escrito. */
  title?: string;
};

export function BrandLogo({
  product = "summa-erp",
  variant = "lockup",
  tone = "auto",
  size = 32,
  tagline = false,
  className,
  style,
  title,
}: Props) {
  const p = PRODUCTS[product];
  const top = tone === "mono" ? "currentColor" : p.color;
  const name = `${p.a}${p.b}`.trim();
  const hex = variant !== "symbol";
  const symbol = (
    <svg
      viewBox={hex ? "0 0 100 100" : "10 10 80 80"}
      width={size}
      height={size}
      role={variant === "lockup" ? undefined : "img"}
      aria-hidden={variant === "lockup" ? true : undefined}
      aria-label={variant === "lockup" ? undefined : (title ?? name)}
      style={{ flex: "none", display: "block" }}
    >
      {hex && (
        <>
          <polygon points={HEX} fill="none" stroke="currentColor" strokeOpacity={0.25} strokeWidth={1.2} strokeLinejoin="round" />
          <circle cx="9.3" cy="26.5" r="3.2" fill={top} />
          <circle cx="90.7" cy="26.5" r="3.2" fill="currentColor" />
        </>
      )}
      <polygon points={TOP} fill={top} />
      <polygon points={BOTTOM} fill="currentColor" />
    </svg>
  );

  if (variant !== "lockup") return <span className={className} style={{ display: "inline-flex", ...style }}>{symbol}</span>;

  return (
    <span
      role="img"
      aria-label={title ?? name}
      className={className}
      style={{ display: "inline-flex", alignItems: "center", gap: size * 0.3, ...style }}
    >
      {symbol}
      <span style={{ display: "grid", lineHeight: 1 }}>
        <span style={{ fontWeight: 600, fontSize: size * 0.56, letterSpacing: "-0.02em", whiteSpace: "pre" }}>
          {p.a}
          <span style={{ color: tone === "mono" ? undefined : `var(--brand-accent, ${p.text})` }}>{p.b}</span>
        </span>
        {tagline && (
          <span style={{ fontWeight: 500, fontSize: Math.max(9, size * 0.15), letterSpacing: "0.2em", textTransform: "uppercase", opacity: 0.6, marginTop: size * 0.08 }}>
            {p.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
