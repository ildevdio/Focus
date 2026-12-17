import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Clock, ArrowUpRight, Info } from "lucide-react";
import {
  ESHOP_BASE_INCLUDED,
  ESHOP_OPTIONAL_MODULES,
  ESHOP_PRICING,
} from "@/data/products";
import { cn } from "@/lib/utils";
import InteractiveCard3D from "@/components/InteractiveCard3D";

const formatBRL = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/**
 * Seção comercial oficial do Focus E-shop:
 * "Uma plataforma. Recursos na medida da sua operação."
 * Calcula exclusivamente plano base (R$ 120,00) + módulos disponíveis (R$ 35,00/cada),
 * mantendo módulos em desenvolvimento claramente sinalizados e não selecionáveis.
 */
const EshopPricingConfigurator = () => {
  const [selectedModules, setSelectedModules] = useState<string[]>([]);

  const availableModules = ESHOP_OPTIONAL_MODULES.filter((m) => m.status === "disponivel");
  const devModules = ESHOP_OPTIONAL_MODULES.filter((m) => m.status === "em-desenvolvimento");

  const toggleModule = (id: string) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const monthlyTotal =
    ESHOP_PRICING.baseMonthly + selectedModules.length * ESHOP_PRICING.moduleMonthly;

  const contactSearch = new URLSearchParams({
    produto: "focus-eshop",
    ...(selectedModules.length > 0 ? { modulos: selectedModules.join(",") } : {}),
  }).toString();

  return (
    <div className="space-y-12">
      {/* Grid principal: Plano Base vs Simulador de Módulos Disponíveis */}
      <div className="grid lg:grid-cols-12 gap-8 items-stretch">
        {/* Coluna 1: Plano Base com interação 3D ao hover */}
        <InteractiveCard3D
          surface="light"
          tiltIntensity={4}
          className="lg:col-span-5 bg-white text-black border border-black/25 hover:border-[#5500B2]"
        >
          <div className="p-8 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 pb-5 border-b border-black/15">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5500B2]">
                  Produto Base
                </span>
                <span className="rounded-lg text-[10px] font-semibold uppercase tracking-[0.16em] px-2.5 py-1 bg-black text-white">
                  Obrigatório
                </span>
              </div>

              <div className="mt-6">
                <p className="text-xs uppercase tracking-[0.18em] text-black/60 font-medium">
                  Mensalidade inicial
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-4xl md:text-5xl font-bold text-black">
                    {formatBRL(ESHOP_PRICING.baseMonthly)}
                  </span>
                  <span className="text-sm font-medium text-black/70">/mês</span>
                </div>
                <p className="text-xs text-black/65 mt-2">
                  + taxa única de implementação sob medida (orçada individualmente).
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-black/15">
                <h3 className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-black mb-4">
                  Recursos já inclusos na base
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                  {ESHOP_BASE_INCLUDED.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-black/85">
                      <Check className="w-4 h-4 text-[#5500B2] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-8 pt-4 border-t border-black/10 text-xs text-black/65 leading-relaxed">
              Todos os itens acima fazem parte da estrutura base do Focus E-shop e não são cobrados
              como módulos separados.
            </p>
          </div>
        </InteractiveCard3D>

        {/* Coluna 2: Módulos opcionais + Simulador de Mensalidade */}
        <div className="lg:col-span-7 rounded-2xl bg-black text-white border border-[#5500B2] p-8 flex flex-col justify-between shadow-[0_20px_50px_rgba(85,0,178,0.16)]">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/15">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A78BFA]">
                  Módulos adicionais disponíveis
                </span>
                <p className="text-xs text-white/70 mt-1">
                  Cada módulo contratado acrescenta{" "}
                  <strong className="text-white">
                    {formatBRL(ESHOP_PRICING.moduleMonthly)}/mês
                  </strong>{" "}
                  à mensalidade base.
                </p>
              </div>
              <span className="rounded-lg text-xs font-mono text-white/75 border border-[#5500B2]/60 px-3 py-1">
                Base + (módulos × R$ 35,00)
              </span>
            </div>

            {/* Seleção interativa apenas dos módulos comercialmente disponíveis */}
            <div className="mt-6 space-y-3" role="group" aria-label="Simulador de módulos opcionais">
              {availableModules.map((mod) => {
                const isSelected = selectedModules.includes(mod.id);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleModule(mod.id)}
                    className={cn(
                      "w-full text-left p-5 rounded-xl border transition-all duration-300 flex items-start justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5500B2]",
                      isSelected
                        ? "btn-focus-halftone border-[#7C3AED] text-white"
                        : "bg-black border-white/20 text-white hover:border-[#5500B2] hover:-translate-y-0.5 hover:bg-white/[0.03]"
                    )}
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-sans text-sm font-bold uppercase tracking-[0.12em]">
                          {mod.commercialLabel}
                        </span>
                        <span
                          className={cn(
                            "rounded-lg text-[11px] px-2 py-0.5 border",
                            isSelected
                              ? "border-white/40 text-white"
                              : "border-white/20 text-white/70"
                          )}
                        >
                          {mod.technicalName}
                        </span>
                      </div>
                      <p
                        className={cn(
                          "text-xs leading-relaxed",
                          isSelected ? "text-white/90" : "text-white/70"
                        )}
                      >
                        {mod.description}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="block text-sm font-bold">
                        +{formatBRL(mod.monthlyPrice)}/mês
                      </span>
                      <span
                        className={cn(
                          "mt-2 inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-semibold",
                          isSelected ? "text-white" : "text-[#A78BFA]"
                        )}
                      >
                        {isSelected ? "Selecionado" : "Adicionar"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Módulos em desenvolvimento (transparência absoluta: não anunciados como disponíveis) */}
            <div className="mt-6 pt-6 border-t border-white/15">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60 mb-3">
                <Clock className="w-3.5 h-3.5 text-[#A78BFA]" aria-hidden="true" />
                <span>Em desenvolvimento (indisponíveis para contratação no momento)</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {devModules.map((mod) => (
                  <div
                    key={mod.id}
                    className="p-4 rounded-xl border border-white/15 bg-white/[0.02] text-white/75"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-white">
                        {mod.commercialLabel}
                      </span>
                      <span className="rounded-lg text-[10px] uppercase tracking-[0.14em] px-2 py-0.5 border border-[#5500B2]/70 text-white/80">
                        Em desenvolvimento
                      </span>
                    </div>
                    <p className="text-xs text-white/60 mt-2 leading-relaxed">{mod.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Resultado da simulação + CTA arredondado */}
          <div className="mt-8 pt-6 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.18em] text-white/60 block">
                Estimativa mensal ({selectedModules.length}{" "}
                {selectedModules.length === 1 ? "módulo selecionado" : "módulos selecionados"})
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-display text-3xl md:text-4xl font-bold text-white">
                  {formatBRL(monthlyTotal)}
                </span>
                <span className="text-xs text-white/70">/mês + implementação</span>
              </div>
            </div>

            <Link
              to={`/contato?${contactSearch}`}
              className="btn-focus-light inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] shrink-0"
            >
              Solicitar implantação
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Faixa explicativa: Taxa de Implementação & Regra de Licenciamento */}
      <div className="grid md:grid-cols-2 gap-6">
        <InteractiveCard3D
          surface="light"
          tiltIntensity={3}
          className="border border-black/15 bg-white text-black hover:border-[#5500B2]"
        >
          <div className="p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#5500B2] mb-2">
              <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>1. Taxa de implementação (cobrança única)</span>
            </div>
            <p className="text-sm text-black/80 leading-relaxed">
              {ESHOP_PRICING.implementationPolicy} Não há valor fixo tabelado, pois cada
              implantação acompanha a realidade operacional do cliente.
            </p>
          </div>
        </InteractiveCard3D>

        <InteractiveCard3D
          surface="light"
          tiltIntensity={3}
          className="border border-black/15 bg-white text-black hover:border-[#5500B2]"
        >
          <div className="p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#5500B2] mb-2">
              <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>2. Ativação e gestão dos módulos</span>
            </div>
            <p className="text-sm text-black/80 leading-relaxed">
              {ESHOP_PRICING.activationRule} A loja apenas recebe e consulta os estados dessas
              permissões no ambiente.
            </p>
          </div>
        </InteractiveCard3D>
      </div>
    </div>
  );
};

export default EshopPricingConfigurator;
