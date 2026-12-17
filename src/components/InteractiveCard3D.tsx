import { ReactNode, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface InteractiveCard3DProps {
  children: ReactNode;
  className?: string;
  surface?: "dark" | "light" | "purple";
  tiltIntensity?: number;
}

/**
 * Superfície interativa em 3D que responde ao hover do mouse:
 * - Inclinação suave em perspectiva (rotateX / rotateY) acompanhando o cursor;
 * - Spotlight radial em textura halftone (#5500B2) sob o ponteiro;
 * - Respeita `prefers-reduced-motion` desativando rotação 3D quando solicitado.
 */
const InteractiveCard3D = ({
  children,
  className,
  surface = "dark",
  tiltIntensity = 6,
}: InteractiveCard3DProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [pointer, setPointer] = useState({ x: 50, y: 50, rx: 0, ry: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const rx = prefersReducedMotion ? 0 : ((py - 50) / 50) * -tiltIntensity;
    const ry = prefersReducedMotion ? 0 : ((px - 50) / 50) * tiltIntensity;

    setPointer({ x: px, y: py, rx, ry, active: true });
  };

  const handleMouseLeave = () => {
    setPointer((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  const spotlightBg =
    surface === "light"
      ? `radial-gradient(240px circle at ${pointer.x}% ${pointer.y}%, rgba(85, 0, 178, 0.14), transparent 72%)`
      : surface === "purple"
        ? `radial-gradient(240px circle at ${pointer.x}% ${pointer.y}%, rgba(255, 255, 255, 0.18), transparent 72%)`
        : `radial-gradient(260px circle at ${pointer.x}% ${pointer.y}%, rgba(85, 0, 178, 0.34), transparent 72%)`;

  const dotColor =
    surface === "light"
      ? "rgba(85, 0, 178, 0.22)"
      : surface === "purple"
        ? "rgba(255, 255, 255, 0.22)"
        : "rgba(167, 139, 250, 0.28)";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: prefersReducedMotion
          ? undefined
          : `perspective(950px) rotateX(${pointer.rx}deg) rotateY(${pointer.ry}deg) translateZ(${pointer.active ? "4px" : "0px"})`,
        transition: pointer.active
          ? "transform 120ms ease-out, border-color 220ms ease, box-shadow 220ms ease"
          : "transform 420ms cubic-bezier(0.16, 1, 0.3, 1), border-color 220ms ease, box-shadow 220ms ease",
      }}
      className={cn(
        "relative overflow-hidden rounded-2xl will-change-transform",
        pointer.active &&
          (surface === "light"
            ? "shadow-[0_14px_34px_rgba(85,0,178,0.14)]"
            : "shadow-[0_16px_38px_rgba(85,0,178,0.28)]"),
        className
      )}
    >
      {/* Spotlight radial seguindo o mouse */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: pointer.active ? 1 : 0,
          background: spotlightBg,
        }}
      />

      {/* Camada halftone revelada sob o cursor no hover */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: pointer.active ? 0.85 : 0,
          backgroundImage: `radial-gradient(circle, ${dotColor} 1.2px, transparent 1.4px)`,
          backgroundSize: "10px 10px",
          maskImage: `radial-gradient(170px circle at ${pointer.x}% ${pointer.y}%, black, transparent 78%)`,
          WebkitMaskImage: `radial-gradient(170px circle at ${pointer.x}% ${pointer.y}%, black, transparent 78%)`,
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

export default InteractiveCard3D;
