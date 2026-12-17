import { useState } from "react";
import { ESHOP_ORDER_PIPELINE, ESHOP_TENANT_SETTINGS } from "@/data/products";
import { cn } from "@/lib/utils";
import { Store, GitBranch, ShieldCheck, ArrowRight, Check } from "lucide-react";

type DemoTab = "vitrine" | "operacao" | "governanca";

const DEMO_TABS: { id: DemoTab; label: string; icon: typeof Store }[] = [
  { id: "vitrine", label: "01 · Vitrine Multi-tenant", icon: Store },
  { id: "operacao", label: "02 · Fluxo de Pedido", icon: GitBranch },
  { id: "governanca", label: "03 · Governança & Módulos", icon: ShieldCheck },
];

/**
 * Prévia interativa do funcionamento do Focus E-shop.
 * Identificada explicitamente como demonstração ilustrativa com dados fictícios,
 * em conformidade com a regra de não apresentar mockups conceituais como capturas reais.
 */
const EshopDemoShowcase = () => {
  const [activeTab, setActiveTab] = useState<DemoTab>("vitrine");
  const [activeStageIdx, setActiveStageIdx] = useState(2);

  return (
    <div className="rounded-2xl overflow-hidden border border-[#5500B2]/70 bg-black text-white shadow-[0_20px_50px_rgba(85,0,178,0.2)]">
      {/* Barra superior em gradiente halftone identificando claramente tratar-se de demonstração */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-[#5500B2]/45 halftone-animated-purple">
        <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
          <span aria-hidden="true" className="w-2 h-2 rounded-full bg-white" />
          <span>Demonstração ilustrativa do fluxo Focus E-shop</span>
        </div>
        <span className="text-[10px] uppercase tracking-[0.16em] text-white/85">
          Dados fictícios de simulação
        </span>
      </div>

      {/* Seletor de visões reais da plataforma com quinas arredondadas */}
      <div
        role="tablist"
        aria-label="Visões da arquitetura Focus E-shop"
        className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-3 border-b border-white/15 bg-black"
      >
        {DEMO_TABS.map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2.5 px-4 py-3.5 rounded-xl text-left text-xs font-semibold uppercase tracking-[0.14em] transition-all border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5500B2]",
                isSelected
                  ? "bg-white text-black border-white shadow-sm"
                  : "bg-black text-white/75 border-white/10 hover:text-white hover:border-[#5500B2]/70 hover:bg-[#5500B2]/10"
              )}
            >
              <tab.icon
                className={cn("w-4 h-4 shrink-0", isSelected ? "text-[#5500B2]" : "text-white/60")}
                aria-hidden="true"
              />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Conteúdo da aba selecionada */}
      <div className="p-6 md:p-8 min-h-[320px] flex flex-col justify-between">
        {activeTab === "vitrine" && (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
                Ambiente individual por empresa (Tenant)
              </p>
              <h3 className="font-display text-2xl md:text-3xl text-white">
                Cada empresa opera com a própria marca e regras.
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                A Focus Solutions administra a infraestrutura da plataforma enquanto cada empresa
                cadastrada utiliza sua vitrine pública e painel próprio com domínio, identidade
                visual e parâmetros operacionais configurados para o negócio.
              </p>
              <div className="pt-2 flex flex-wrap gap-2">
                {ESHOP_TENANT_SETTINGS.map((setting) => (
                  <span
                    key={setting}
                    className="px-3 py-1.5 rounded-lg text-[11px] font-medium border border-[#5500B2]/60 text-white/90 bg-black hover:border-white/50 transition-colors"
                  >
                    {setting}
                  </span>
                ))}
              </div>
            </div>

            {/* Simulação estrutural de tenant */}
            <div className="lg:col-span-6 rounded-xl border border-white/20 bg-white text-black p-6">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-black/15">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#5500B2] font-semibold">
                    Exemplo ilustrativo de loja tenant
                  </span>
                  <p className="font-display text-xl font-bold mt-1">
                    Empório Exemplo Local
                  </p>
                </div>
                <span className="text-[10px] font-mono px-2.5 py-1 rounded-lg bg-black text-white">
                  /emporio-exemplo
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl border border-black/15 hover:border-[#5500B2] transition-colors">
                  <p className="font-semibold uppercase tracking-wider text-[10px] text-black/60">
                    Catálogo & Checkout
                  </p>
                  <p className="mt-1 font-medium">
                    Departamentos, marcas, cupons e compra com ou sem cadastro.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl border border-black/15 hover:border-[#5500B2] transition-colors">
                  <p className="font-semibold uppercase tracking-wider text-[10px] text-black/60">
                    Frete & Retirada
                  </p>
                  <p className="mt-1 font-medium">
                    Faixa de quilometragem ou região, ida e volta ou retirada.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl border border-black/15 hover:border-[#5500B2] transition-colors">
                  <p className="font-semibold uppercase tracking-wider text-[10px] text-black/60">
                    Identidade Visual
                  </p>
                  <p className="mt-1 font-medium">
                    Cores, fontes, banners, menu e página de links configuráveis.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl border border-black/15 hover:border-[#5500B2] transition-colors">
                  <p className="font-semibold uppercase tracking-wider text-[10px] text-black/60">
                    Conformidade
                  </p>
                  <p className="mt-1 font-medium">
                    Política de privacidade e registro de consentimento LGPD.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "operacao" && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
                  Ciclo operacional do pedido
                </p>
                <h3 className="font-display text-2xl md:text-3xl text-white mt-1">
                  Acompanhamento completo até a entrega.
                </h3>
              </div>
              <p className="text-xs text-white/65">
                Clique em uma etapa para inspecionar o fluxo real do sistema.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {ESHOP_ORDER_PIPELINE.map((stage, idx) => {
                const isActive = idx === activeStageIdx;
                const isDone = idx < activeStageIdx;
                return (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className={cn(
                      "p-3 rounded-xl text-left border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5500B2]",
                      isActive
                        ? "btn-focus-halftone border-[#7C3AED] text-white -translate-y-0.5"
                        : isDone
                          ? "bg-white/10 border-white/25 text-white hover:border-[#5500B2]"
                          : "bg-black border-white/15 text-white/65 hover:border-[#5500B2]/70 hover:-translate-y-0.5"
                    )}
                  >
                    <span className="block text-[10px] font-mono opacity-75">
                      0{idx + 1}
                    </span>
                    <span className="mt-1 block text-xs font-semibold leading-snug">
                      {stage}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-white/15 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/[0.03]">
              <div>
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#A78BFA] font-semibold">
                  Etapa selecionada: 0{activeStageIdx + 1} · {ESHOP_ORDER_PIPELINE[activeStageIdx]}
                </span>
                <p className="text-sm text-white/80 mt-1.5">
                  O fluxo operacional integra produção, separação de itens, conferência, impressão de
                  etiquetas, expedição, rotas, veículos, rastreamento e transferências entre matriz e
                  filiais, respeitando os parâmetros ativos da empresa.
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#A78BFA] shrink-0 hidden md:block" aria-hidden="true" />
            </div>
          </div>
        )}

        {activeTab === "governanca" && (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="rounded-xl border border-white/15 p-5 space-y-3 hover:border-[#5500B2]/70 transition-colors">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
                Administração da Loja
              </p>
              <h4 className="font-display text-xl text-white">
                Permissões e operação multiempresa
              </h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#A78BFA] mt-0.5 shrink-0" />
                  <span>Usuários, setores, perfis e matriz granular de permissões</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#A78BFA] mt-0.5 shrink-0" />
                  <span>Hierarquia matriz/filial e usuários multiempresa</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#A78BFA] mt-0.5 shrink-0" />
                  <span>Mural de avisos, enquetes e chat interno para a equipe</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#5500B2]/60 p-5 space-y-3 bg-[#5500B2]/10 hover:border-[#7C3AED] transition-colors">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75">
                Regra técnica de licenciamento
              </p>
              <h4 className="font-display text-xl text-white">
                Ativação controlada pela Focus Solutions
              </h4>
              <p className="text-sm text-white/80 leading-relaxed">
                Os módulos adicionais são licenças administradas pela Focus Solutions. O ambiente da
                empresa consulta automaticamente as permissões habilitadas pela nossa equipe, sem
                risco de ativação acidental diretamente na loja.
              </p>
              <p className="text-xs text-white/60 pt-1">
                Módulos em construção (Financeiro e Integração iFood) permanecem sinalizados como
                em desenvolvimento até liberação oficial.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EshopDemoShowcase;
