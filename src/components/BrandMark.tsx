import wordmarkWhite from "@/assets/brand/focus-wordmark-white-framed.png";
import wordmarkPurple from "@/assets/brand/focus-wordmark-purple-framed.png";
import symbolWhite from "@/assets/brand/focus-symbol-white-framed.png";
import symbolPurple from "@/assets/brand/focus-symbol-purple-framed.png";
import { cn } from "@/lib/utils";

type SurfaceTone = "black" | "purple" | "white";
type BrandVariant = "wordmark" | "symbol";

interface BrandMarkProps {
  variant?: BrandVariant;
  /**
   * Superfície onde a marca será aplicada.
   * Regra oficial do Manual V3 (pág. 6):
   * - Fundo Preto (#000000) -> Marca Branco Puro (#FFFFFF)
   * - Fundo Roxo Focus (#5500B2) -> Marca Branco Puro (#FFFFFF)
   * - Fundo Branco (#FFFFFF) -> Marca Roxo Focus (#5500B2)
   */
  onSurface?: SurfaceTone;
  className?: string;
  alt?: string;
}

/**
 * Componente oficial para renderização do logotipo e do símbolo da Focus Solutions.
 * Preserva integralmente os arquivos oficiais V3 sem distorções, sombras, contornos ou filtros.
 */
const BrandMark = ({
  variant = "wordmark",
  onSurface = "black",
  className,
  alt,
}: BrandMarkProps) => {
  const useWhiteAsset = onSurface === "black" || onSurface === "purple";

  const src =
    variant === "wordmark"
      ? useWhiteAsset
        ? wordmarkWhite
        : wordmarkPurple
      : useWhiteAsset
        ? symbolWhite
        : symbolPurple;

  const defaultAlt =
    variant === "wordmark"
      ? "Focus Solutions — Logotipo oficial"
      : "Focus Solutions — Símbolo oficial";

  return (
    <img
      src={src}
      alt={alt ?? defaultAlt}
      decoding="async"
      draggable={false}
      className={cn(
        "select-none object-contain pointer-events-none block w-auto shrink-0",
        variant === "wordmark" ? "h-9" : "h-8",
        className
      )}
    />
  );
};

export default BrandMark;
