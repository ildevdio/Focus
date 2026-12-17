import { ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Barra superior contínua de progresso da apresentação ao rolar a página.
 * Reforça a narrativa sequencial sem interferir na leitura.
 */
export const ScrollProgressBar = () => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[100] pointer-events-none bg-gradient-to-r from-[#5500B2] via-[#A78BFA] to-[#5500B2]"
    />
  );
};

interface PresentationSlideProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

/**
 * Contêiner de seção com entrada coreografada em formato de apresentação:
 * revela a lâmina com deslocamento sutil, escala e linha editorial roxa.
 */
export const PresentationSlide = ({ children, className, id }: PresentationSlideProps) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <section id={id} className={className}>
        {children}
      </section>
    );
  }

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0.25, y: 36, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
      className={cn("relative", className)}
    >
      {children}
    </motion.section>
  );
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  direction?: "up" | "left" | "right";
}

/**
 * Wrapper de animação de entrada na rolagem estilo apresentação editorial.
 * Respeita automaticamente a preferência de movimento reduzido (prefers-reduced-motion).
 */
export const Reveal = ({
  children,
  className,
  delay = 0,
  y = 26,
  direction = "up",
}: RevealProps) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialOffset =
    direction === "left"
      ? { x: -32, y: 0 }
      : direction === "right"
        ? { x: 32, y: 0 }
        : { x: 0, y };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98, ...initialOffset }}
      whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
};

interface EditorialTagProps {
  index?: string;
  label: string;
  tone?: "dark" | "light" | "purple";
  className?: string;
}

/**
 * Marcador editorial numerado alinhado à diagramação do Manual V3 (ex.: "01 — MARCA"),
 * com traço horizontal animado na entrada da seção.
 */
export const EditorialTag = ({ index, label, tone = "dark", className }: EditorialTagProps) => {
  const prefersReducedMotion = useReducedMotion();

  const toneClasses = {
    dark: "text-white/80",
    light: "text-[#5500B2]",
    purple: "text-white/95",
  };

  const lineColor =
    tone === "purple" ? "bg-white/45" : tone === "light" ? "bg-[#5500B2]/50" : "bg-[#5500B2]/80";

  return (
    <div className={cn("inline-flex flex-col gap-2", toneClasses[tone], className)}>
      <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em]">
        {index && <span className="font-mono opacity-85">{index}</span>}
        {index && <span aria-hidden="true">—</span>}
        <span>{label}</span>
      </div>
      {prefersReducedMotion ? (
        <span aria-hidden="true" className={cn("h-px w-full", lineColor)} />
      ) : (
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={cn("h-px w-full origin-left", lineColor)}
        />
      )}
    </div>
  );
};
