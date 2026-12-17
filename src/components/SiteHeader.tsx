import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Início", to: "/" },
  { label: "Focus E-shop", to: "/focus-eshop", featured: true },
  { label: "Produtos", to: "/produtos" },
  { label: "Sobre", to: "/sobre" },
  { label: "Contato", to: "/contato" },
];

const SiteHeader = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-editorial">
      <div className="container mx-auto h-20 flex items-center justify-between gap-6">
        {/* Assinatura oficial sobre fundo Preto Absoluto (#000000) -> marca Branco Puro (#FFFFFF) */}
        <Link
          to="/"
          aria-label="Focus Solutions — Página inicial"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-4 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5500B2] py-1"
        >
          <BrandMark variant="wordmark" onSurface="black" className="h-9 md:h-10" />
          <span className="hidden xl:inline-block text-[10px] font-medium uppercase tracking-[0.24em] text-white/60 border-l border-[#5500B2]/60 pl-4">
            Soluções Tecnológicas
          </span>
        </Link>

        {/* Navegação principal desktop */}
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                cn(
                  "px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-[0.16em] transition-colors border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5500B2]",
                  isActive
                    ? "text-white border-[#5500B2] bg-[#5500B2]/15"
                    : item.featured
                      ? "text-white/90 border-transparent hover:border-[#5500B2]/60 hover:text-white hover:bg-white/5"
                      : "text-white/70 border-transparent hover:text-white hover:bg-white/5"
                )
              }
            >
              <span className="inline-flex items-center gap-2">
                {item.featured && (
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#5500B2] inline-block"
                  />
                )}
                {item.label}
              </span>
            </NavLink>
          ))}
        </nav>

        {/* Ação comercial direta com quinas arredondadas e gradiente animado em halftone */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/contato"
            className="btn-focus-halftone inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Falar com a Focus
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Botão do menu mobile */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="menu-mobile-focus"
          aria-label={mobileOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#5500B2]/60 bg-black text-white hover:bg-[#5500B2] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Painel de navegação mobile */}
      {mobileOpen && (
        <div
          id="menu-mobile-focus"
          className="lg:hidden bg-black border-t border-[#5500B2]/50 halftone-animated-dark"
        >
          <nav
            aria-label="Navegação mobile"
            className="container mx-auto py-6 flex flex-col gap-1.5"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.to === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(item.to);

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "px-4 py-3.5 rounded-xl text-sm font-semibold uppercase tracking-[0.16em] border-l-2 transition-colors",
                    active
                      ? "border-[#5500B2] bg-[#5500B2]/20 text-white"
                      : "border-transparent text-white/75 hover:text-white hover:bg-white/5"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-4 mt-3 border-t border-white/10">
              <Link
                to="/contato"
                onClick={() => setMobileOpen(false)}
                className="btn-focus-halftone w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em]"
              >
                Falar com a Focus
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default SiteHeader;
