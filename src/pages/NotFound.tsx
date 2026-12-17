import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import PageMeta from "@/components/PageMeta";
import { EditorialTag } from "@/components/MotionPrimitives";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.warn("Rota não encontrada:", location.pathname);
  }, [location.pathname]);

  return (
    <SiteLayout>
      <PageMeta
        title="Página não encontrada — Focus Solutions"
        description="O endereço acessado não está disponível. Navegue para a página inicial ou conheça o Focus E-shop."
      />
      <section className="py-28 md:py-36 halftone-animated-dark text-white">
        <div className="container mx-auto max-w-2xl space-y-6">
          <EditorialTag index="404" label="Página não encontrada" tone="dark" />
          <h1 className="font-display text-4xl md:text-6xl font-bold">
            Este endereço não existe ou foi reorganizado.
          </h1>
          <p className="text-sm md:text-base text-white/75 leading-relaxed">
            Você pode retornar à página inicial da Focus Solutions ou acessar diretamente a página
            comercial do Focus E-shop.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <Link
              to="/"
              className="btn-focus-light inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Voltar ao início
            </Link>
            <Link
              to="/focus-eshop"
              className="btn-focus-halftone inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em]"
            >
              Conhecer Focus E-shop
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default NotFound;
