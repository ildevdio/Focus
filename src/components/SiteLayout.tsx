import { ReactNode, useEffect } from "react";
import { useLocation } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { ScrollProgressBar } from "@/components/MotionPrimitives";

interface SiteLayoutProps {
  children: ReactNode;
}

/**
 * Estrutura base compartilhada entre todas as páginas do site Focus Solutions.
 * Inclui barra de progresso da apresentação, skip-link de acessibilidade e controle de scroll.
 */
const SiteLayout = ({ children }: SiteLayoutProps) => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace("#", ""));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <ScrollProgressBar />
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#5500B2] focus:text-white focus:text-xs focus:font-semibold"
      >
        Ir para o conteúdo principal
      </a>
      <SiteHeader />
      <main id="conteudo-principal" className="flex-1 pt-20">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
};

export default SiteLayout;
