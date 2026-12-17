import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface Scroll3DStageProps {
  variant?: "prism" | "layers";
  surface?: "dark" | "light" | "purple";
  className?: string;
}

/**
 * Escultura geométrica 3D vinculada diretamente ao scroll da página.
 * Utiliza perspectiva CSS e planos ortogonais da identidade Focus (#5500B2, #000000, #FFFFFF)
 * para criar profundidade arquitetônica sem clichês de IA.
 */
const Scroll3DStage = ({
  variant = "prism",
  surface = "dark",
  className,
}: Scroll3DStageProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.6,
  });

  const rotateX = useTransform(smoothProgress, [0, 0.5, 1], [28, 12, -20]);
  const rotateY = useTransform(smoothProgress, [0, 0.5, 1], [-32, 0, 34]);
  const rotateZ = useTransform(smoothProgress, [0, 1], [-10, 12]);
  const layerOffsetBack = useTransform(smoothProgress, [0, 0.5, 1], [-18, -32, -16]);
  const layerOffsetFront = useTransform(smoothProgress, [0, 0.5, 1], [18, 42, 20]);
  const floatY = useTransform(smoothProgress, [0, 1], [24, -24]);

  const borderMain =
    surface === "light"
      ? "border-[#5500B2]/70"
      : surface === "purple"
        ? "border-white/70"
        : "border-[#5500B2]";

  const borderSecondary =
    surface === "light" ? "border-black/25" : "border-white/30";

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        "relative flex items-center justify-center select-none pointer-events-none",
        className
      )}
      style={{ perspective: "1100px" }}
    >
      <motion.div
        style={
          prefersReducedMotion
            ? { transformStyle: "preserve-3d", rotateX: 14, rotateY: -18 }
            : {
                transformStyle: "preserve-3d",
                rotateX,
                rotateY,
                rotateZ,
                y: floatY,
              }
        }
        className="relative w-52 h-52 md:w-64 md:h-64"
      >
        {variant === "prism" ? (
          <>
            {/* Camada posterior com textura halftone roxa */}
            <motion.div
              style={{
                translateZ: prefersReducedMotion ? -28 : layerOffsetBack,
                backgroundImage:
                  "radial-gradient(circle, rgba(85,0,178,0.45) 1.4px, transparent 1.6px)",
                backgroundSize: "10px 10px",
              }}
              className={cn(
                "absolute inset-4 border rounded-2xl",
                borderSecondary
              )}
            />

            {/* Plano estrutural central */}
            <div
              className={cn(
                "absolute inset-0 border-2 rounded-2xl backdrop-blur-[2px]",
                borderMain,
                surface === "light"
                  ? "bg-white/60"
                  : surface === "purple"
                    ? "bg-black/30"
                    : "bg-[#5500B2]/15"
              )}
              style={{ transform: "translateZ(0px)" }}
            >
              <div className="absolute inset-4 border border-dashed border-current opacity-20 rounded-xl" />
              <span className="absolute top-3 left-3 w-2 h-2 rounded-full bg-[#5500B2]" />
              <span className="absolute bottom-3 right-3 w-2 h-2 rounded-full bg-white" />
            </div>

            {/* Camada frontal flutuante que se desloca no eixo Z durante o scroll */}
            <motion.div
              style={{
                translateZ: prefersReducedMotion ? 32 : layerOffsetFront,
                backgroundImage:
                  "linear-gradient(135deg, rgba(85,0,178,0.35), rgba(167,139,250,0.08))",
              }}
              className={cn(
                "absolute inset-10 border rounded-xl flex items-center justify-center",
                borderMain
              )}
            >
              <div className="w-10 h-10 border border-white/60 rotate-45" />
            </motion.div>
          </>
        ) : (
          <>
            {/* Camadas empilhadas em perspectiva representando os módulos conectados */}
            {[
              { inset: "inset-1", z: -36, opacity: "opacity-45", label: "01 · VITRINE" },
              { inset: "inset-5", z: 0, opacity: "opacity-75", label: "02 · PEDIDOS" },
              { inset: "inset-9", z: 36, opacity: "opacity-100", label: "03 · LOGÍSTICA" },
            ].map((layer, idx) => (
              <motion.div
                key={layer.label}
                style={{
                  translateZ: prefersReducedMotion
                    ? layer.z
                    : idx === 0
                      ? layerOffsetBack
                      : idx === 2
                        ? layerOffsetFront
                        : 0,
                  backgroundImage:
                    idx === 2
                      ? "radial-gradient(circle, rgba(255,255,255,0.16) 1px, transparent 1.2px), linear-gradient(135deg, rgba(85,0,178,0.72), rgba(0,0,0,0.85))"
                      : undefined,
                  backgroundSize: idx === 2 ? "9px 9px, 100% 100%" : undefined,
                }}
                className={cn(
                  "absolute border rounded-2xl p-4 flex flex-col justify-between",
                  layer.inset,
                  layer.opacity,
                  idx === 2 ? "border-white/60 text-white" : cn(borderMain, "bg-black/60 text-white/75")
                )}
              >
                <span className="font-mono text-[9px] tracking-[0.2em] uppercase">
                  {layer.label}
                </span>
                <div className="h-px w-full bg-current opacity-25" />
              </motion.div>
            ))}
          </>
        )}
      </motion.div>
    </div>
  );
};

export default Scroll3DStage;
