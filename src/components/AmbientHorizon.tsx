import { useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Elemento tridimensional abstrato e iluminação radial ambiental em Roxo Focus (#5500B2) no Hero.
 * Reage tanto à rolagem da página (profundidade 3D no eixo Z/rotação) quanto ao movimento do mouse.
 * Respeita integralmente `prefers-reduced-motion`.
 */
const AmbientHorizon = () => {
  const prefersReducedMotion = useReducedMotion();
  const [pointerTilt, setPointerTilt] = useState({ x: 0, y: 0 });
  const { scrollY } = useScroll();

  const smoothScroll = useSpring(scrollY, { stiffness: 90, damping: 24 });
  const scrollRotateX = useTransform(smoothScroll, [0, 650], [54, 34]);
  const scrollRotateZ = useTransform(smoothScroll, [0, 650], [-10, 14]);
  const scrollYShift = useTransform(smoothScroll, [0, 650], [0, 90]);
  const orbParallax = useTransform(smoothScroll, [0, 650], [0, -70]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerTilt({ x: nx * 12, y: ny * -12 });
  };

  return (
    <div
      aria-hidden="true"
      onMouseMove={handleMouseMove}
      className="absolute inset-0 overflow-hidden pointer-events-none"
    >
      {/* Camada ambiental em halftone animado no quadrante superior direito */}
      <div
        className="absolute inset-0 opacity-65 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(85,0,178,0.4) 1.3px, transparent 1.5px)",
          backgroundSize: "16px 16px",
          maskImage:
            "radial-gradient(ellipse 65% 60% at 78% 28%, black 15%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 65% 60% at 78% 28%, black 15%, transparent 75%)",
        }}
      />

      {/* Iluminação radial ambiental controlada em Roxo Focus (#5500B2) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: orbParallax }}
        className="absolute -top-32 right-[-10%] w-[620px] h-[620px] rounded-full opacity-40 blur-[110px]"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(85,0,178,0.9) 0%, rgba(85,0,178,0) 70%)",
          }}
        />
      </motion.div>

      <div
        className="absolute bottom-[-180px] left-[-12%] w-[520px] h-[520px] rounded-full opacity-25 blur-[120px]"
        style={{
          background: "radial-gradient(circle, rgba(85,0,178,0.75) 0%, rgba(85,0,178,0) 72%)",
        }}
      />

      {/* Plano arquitetônico 3D abstrato reativo ao scroll e ao ponteiro */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 0.65 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="hidden lg:block absolute right-[-4%] top-[14%] w-[520px] h-[520px] border border-[#5500B2]/75 rounded-2xl"
        style={
          prefersReducedMotion
            ? {
                transform: "perspective(1100px) rotateX(54deg) rotateZ(-10deg)",
                transformStyle: "preserve-3d",
                background:
                  "linear-gradient(135deg, rgba(85,0,178,0.22) 0%, rgba(0,0,0,0) 65%)",
              }
            : {
                transformPerspective: 1100,
                transformStyle: "preserve-3d",
                rotateX: scrollRotateX,
                rotateY: pointerTilt.x,
                rotateZ: scrollRotateZ,
                y: scrollYShift,
                background:
                  "linear-gradient(135deg, rgba(85,0,178,0.24) 0%, rgba(0,0,0,0) 65%)",
              }
        }
      >
        <div
          className="absolute inset-8 border border-[#5500B2]/55 rounded-xl"
          style={{
            transform: "translateZ(34px)",
            backgroundImage:
              "radial-gradient(circle, rgba(167,139,250,0.22) 1.2px, transparent 1.4px)",
            backgroundSize: "12px 12px",
          }}
        />
        <div
          className="absolute inset-20 border border-white/25 rounded-lg"
          style={{ transform: "translateZ(68px)" }}
        />
        <span className="absolute -top-1 -left-1 w-2.5 h-2.5 rounded-full bg-[#5500B2]" />
        <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full bg-white/90" />
      </motion.div>
    </div>
  );
};

export default AmbientHorizon;
