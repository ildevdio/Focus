import { useEffect, useRef } from "react";

interface InteractiveGridProps {
  className?: string;
}

/**
 * Grade ortogonal interativa em Roxo Focus (#5500B2) com nós técnicos e resposta sutil ao cursor.
 * Respeita integralmente `prefers-reduced-motion`, renderizando grade estática quando ativado.
 */
const InteractiveGrid = ({ className }: InteractiveGridProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;

    let animationFrameId = 0;
    let width = canvas.parentElement?.clientWidth || window.innerWidth;
    let height = canvas.parentElement?.clientHeight || window.innerHeight;

    const mouse = {
      x: width * 0.5,
      y: height * 0.45,
      tx: width * 0.5,
      ty: height * 0.45,
    };
    let isPointerActive = false;

    const drawGrid = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.floor(width * dpr);
      const targetH = Math.floor(height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const gridSize = width < 768 ? 52 : 68;
      const maxDist = 210;
      const step = 16;

      // Linhas verticais e horizontais finas em Roxo Focus (#5500B2)
      ctx.strokeStyle = "rgba(85, 0, 178, 0.34)";
      ctx.lineWidth = 1;

      ctx.beginPath();
      for (let x = 0; x <= width + gridSize; x += gridSize) {
        for (let y = 0; y <= height + gridSize; y += step) {
          let nx = x;
          let ny = y;
          if (!reduceMotion && isPointerActive) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0 && dist < maxDist) {
              const force = Math.pow((maxDist - dist) / maxDist, 2);
              nx += (dx / dist) * force * 14;
              ny += (dy / dist) * force * 14;
            }
          }
          if (y === 0) ctx.moveTo(nx, ny);
          else ctx.lineTo(nx, ny);
        }
      }
      ctx.stroke();

      ctx.beginPath();
      for (let y = 0; y <= height + gridSize; y += gridSize) {
        for (let x = 0; x <= width + gridSize; x += step) {
          let nx = x;
          let ny = y;
          if (!reduceMotion && isPointerActive) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0 && dist < maxDist) {
              const force = Math.pow((maxDist - dist) / maxDist, 2);
              nx += (dx / dist) * force * 14;
              ny += (dy / dist) * force * 14;
            }
          }
          if (x === 0) ctx.moveTo(nx, ny);
          else ctx.lineTo(nx, ny);
        }
      }
      ctx.stroke();

      // Nós técnicos discretos nas interseções principais (referência ao Manual V3, pág. 10)
      ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
      for (let x = gridSize * 2; x < width; x += gridSize * 3) {
        for (let y = gridSize * 2; y < height; y += gridSize * 3) {
          let nx = x;
          let ny = y;
          if (!reduceMotion && isPointerActive) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0 && dist < maxDist) {
              const force = Math.pow((maxDist - dist) / maxDist, 2);
              nx += (dx / dist) * force * 14;
              ny += (dy / dist) * force * 14;
            }
          }
          ctx.fillRect(nx - 1.5, ny - 1.5, 3, 3);
        }
      }
    };

    const renderLoop = () => {
      mouse.x += (mouse.tx - mouse.x) * 0.1;
      mouse.y += (mouse.ty - mouse.y) * 0.1;
      drawGrid();
      if (!reduceMotion) {
        animationFrameId = requestAnimationFrame(renderLoop);
      }
    };

    const handleResize = () => {
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || window.innerHeight;
      drawGrid();
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = e.clientX - rect.left;
      mouse.ty = e.clientY - rect.top;
      isPointerActive =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      cancelAnimationFrame(animationFrameId);
      if (reduceMotion) {
        drawGrid();
      } else {
        animationFrameId = requestAnimationFrame(renderLoop);
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    motionQuery.addEventListener("change", handleMotionChange);

    if (reduceMotion) {
      drawGrid();
    } else {
      animationFrameId = requestAnimationFrame(renderLoop);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      motionQuery.removeEventListener("change", handleMotionChange);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className ?? "absolute inset-0 w-full h-full pointer-events-none"}
    />
  );
};

export default InteractiveGrid;
