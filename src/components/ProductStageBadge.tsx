import { ProductStage } from "@/data/products";
import { cn } from "@/lib/utils";

interface ProductStageBadgeProps {
  stage: ProductStage;
  label: string;
  onSurface?: "dark" | "light" | "purple";
  className?: string;
}

/**
 * Selo padronizado de estágio de desenvolvimento dos produtos Focus.
 * Mantém fidelidade absoluta às cores oficiais (#5500B2, #000000, #FFFFFF).
 */
const ProductStageBadge = ({
  stage,
  label,
  onSurface = "dark",
  className,
}: ProductStageBadgeProps) => {
  const stylesByStage: Record<ProductStage, string> = {
    disponivel: "bg-[#5500B2] text-white border-[#5500B2]",
    "em-fase-final":
      onSurface === "light"
        ? "bg-black text-white border-black"
        : "bg-white text-black border-white",
    "em-desenvolvimento":
      onSurface === "light"
        ? "bg-white text-black border-black/35"
        : "bg-black text-white border-[#5500B2]/70",
    idealizacao:
      onSurface === "light"
        ? "bg-white text-black/75 border-black/25"
        : "bg-black text-white/75 border-white/30",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1 rounded-lg text-[10px] font-semibold uppercase tracking-[0.18em] border",
        stylesByStage[stage],
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "w-1.5 h-1.5 rounded-full",
          stage === "disponivel"
            ? "bg-white"
            : stage === "em-fase-final"
              ? "bg-[#5500B2]"
              : "bg-current opacity-60"
        )}
      />
      {label}
    </span>
  );
};

export default ProductStageBadge;
