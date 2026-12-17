import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, X } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import { COMPANY_INFO, CONTACT_CHANNELS } from "@/data/company";
import { PRODUCTS_PORTFOLIO } from "@/data/products";

const SiteFooter = () => {
  const [showBrandCard, setShowBrandCard] = useState(false);

  return (
    <footer className="bg-black text-white border-t border-[#5500B2]/60 relative">
      <div className="container mx-auto py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Coluna institucional + marca oficial */}
          <div className="lg:col-span-5 flex flex-col items-start gap-5">
            <button
              type="button"
              onClick={() => setShowBrandCard(true)}
              aria-label="Visualizar assinatura institucional Focus Solutions"
              className="text-left rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5500B2] transition-opacity hover:opacity-90"
            >
              <BrandMark variant="wordmark" onSurface="black" className="h-11" />
            </button>
            <p className="text-sm text-white/75 max-w-sm leading-relaxed">
              {COMPANY_INFO.tagline} Desenvolvemos produtos próprios e soluções tecnológicas para
              empresas.
            </p>
            <p className="text-[11px] uppercase tracking-[0.22em] text-white/50">
              {COMPANY_INFO.instagramHandle}
            </p>
          </div>

          {/* Navegação institucional */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-white/55 mb-5">
              Navegação
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="text-white/80 hover:text-white transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/focus-eshop" className="text-white/80 hover:text-white transition-colors">
                  Focus E-shop
                </Link>
              </li>
              <li>
                <Link to="/produtos" className="text-white/80 hover:text-white transition-colors">
                  Portfólio de Produtos
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="text-white/80 hover:text-white transition-colors">
                  Sobre a Focus
                </Link>
              </li>
              <li>
                <Link to="/contato" className="text-white/80 hover:text-white transition-colors">
                  Contato Comercial
                </Link>
              </li>
            </ul>
          </div>

          {/* Ecossistema de produtos */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-white/55 mb-5">
              Produtos
            </h2>
            <ul className="space-y-3 text-sm">
              {PRODUCTS_PORTFOLIO.map((product) => (
                <li key={product.id}>
                  <Link
                    to={product.route}
                    className="text-white/80 hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>{product.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Canais oficiais de contato */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-white/55 mb-5">
              Canais
            </h2>
            <ul className="space-y-3 text-sm">
              {CONTACT_CHANNELS.map((channel) => (
                <li key={channel.id}>
                  <a
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    className="text-white/80 hover:text-white transition-colors inline-flex items-center gap-1 break-all"
                  >
                    <span>{channel.value}</span>
                    {channel.external && <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Rodapé inferior */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
          <div className="flex items-center gap-3">
            <BrandMark variant="symbol" onSurface="black" className="h-6" />
            <span>
              © {new Date().getFullYear()} {COMPANY_INFO.name}. Todos os direitos reservados.
            </span>
          </div>
          <span className="uppercase tracking-[0.18em] text-[10px] text-white/45">
            Fidelidade visual · Manual V3
          </span>
        </div>
      </div>

      {/* Modal institucional limpo (evolução do easter egg anterior em conformidade total com Manual V3) */}
      {showBrandCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Assinatura institucional Focus Solutions"
          className="fixed inset-0 z-[100] bg-black/90 halftone-animated-dark flex items-center justify-center p-6"
          onClick={() => setShowBrandCard(false)}
        >
          <div
            className="relative max-w-md w-full rounded-2xl bg-black border border-[#5500B2] p-10 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowBrandCard(false)}
              aria-label="Fechar janela institucional"
              className="absolute top-4 right-4 p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5500B2]"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex justify-center mb-6">
              <BrandMark variant="wordmark" onSurface="black" className="h-16" />
            </div>
            <p className="font-display text-2xl text-white mb-3">{COMPANY_INFO.tagline}</p>
            <p className="text-xs uppercase tracking-[0.22em] text-white/60">
              {COMPANY_INFO.name} · {COMPANY_INFO.instagramHandle}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
};

export default SiteFooter;
