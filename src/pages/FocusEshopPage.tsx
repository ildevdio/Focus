import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, Sliders, AlertCircle } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import PageMeta from "@/components/PageMeta";
import EshopDemoShowcase from "@/components/EshopDemoShowcase";
import EshopPricingConfigurator from "@/components/EshopPricingConfigurator";
import InteractiveCard3D from "@/components/InteractiveCard3D";
import Scroll3DStage from "@/components/Scroll3DStage";
import { Reveal, EditorialTag, PresentationSlide } from "@/components/MotionPrimitives";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ESHOP_FAQ,
  ESHOP_FEATURE_GROUPS,
  ESHOP_OPERATIONAL_PARAMS,
  ESHOP_ORDER_PIPELINE,
  ESHOP_PRICING,
  ESHOP_TARGET_AUDIENCE,
  ESHOP_TENANT_SETTINGS,
} from "@/data/products";
import { CONTACT_CHANNELS } from "@/data/company";

const FocusEshopPage = () => {
  return (
    <SiteLayout>
      <PageMeta
        title="Focus E-shop — Sua operação comercial inteira, em um só lugar"
        description="Plataforma SaaS multiempresa de gestão comercial e operacional com e-commerce integrado. Plano base a partir de R$ 120,00/mês e módulos adicionais por R$ 35,00/mês."
        canonicalPath="/focus-eshop"
      />

      {/* 1. HERO ESPECÍFICO — Halftone escuro animado + Botões arredondados */}
      <section className="py-20 md:py-28 halftone-animated-dark text-white border-b border-[#5500B2]/60 overflow-hidden">
        <div className="container mx-auto grid lg:grid-cols-12 gap-12 items-end">
          <Reveal className="lg:col-span-8 space-y-6" y={20}>
            <EditorialTag index="PRODUTO PRINCIPAL" label="Focus E-shop" tone="dark" />

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.08] text-white">
              Sua operação comercial inteira, em um só lugar.
            </h1>

            <p className="text-base md:text-xl text-white/80 max-w-2xl leading-relaxed">
              Conecte sua loja virtual, pedidos, atendimento e logística em uma plataforma
              desenvolvida para acompanhar a operação da sua empresa.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 pt-2">
              <Link
                to="/contato?produto=focus-eshop"
                className="btn-focus-halftone inline-flex items-center justify-center gap-2.5 px-7 py-4 text-xs font-bold uppercase tracking-[0.18em]"
              >
                Solicitar demonstração
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href="#modelo-comercial"
                className="btn-focus-light inline-flex items-center justify-center gap-2.5 px-7 py-4 text-xs font-bold uppercase tracking-[0.18em]"
              >
                Ver planos e módulos
              </a>
              <a
                href="https://shop.focus-solutions.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-focus-dark inline-flex items-center justify-center gap-2 px-6 py-4 text-xs font-bold uppercase tracking-[0.16em]"
              >
                Acessar plataforma
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-4" delay={0.1} direction="right">
            <InteractiveCard3D
              surface="dark"
              tiltIntensity={6}
              className="border border-[#5500B2] bg-black"
            >
              <div className="p-7 space-y-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A78BFA]">
                  Resumo comercial
                </span>
                <div>
                  <span className="text-xs text-white/65 block">Plano base mensal</span>
                  <span className="font-display text-3xl font-bold text-white">
                    R$ {ESHOP_PRICING.baseMonthly},00/mês
                  </span>
                </div>
                <p className="text-xs text-white/75 leading-relaxed border-t border-white/15 pt-3">
                  + R$ {ESHOP_PRICING.moduleMonthly},00/mês por módulo adicional contratado e taxa
                  única de implementação avaliada caso a caso.
                </p>
              </div>
            </InteractiveCard3D>
          </Reveal>
        </div>
      </section>

      {/* 2. PROBLEMA QUE RESOLVE & 3. PROPOSTA DE VALOR */}
      <PresentationSlide className="py-20 md:py-24 bg-white text-black border-b border-black/15">
        <div className="container mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-5" direction="left">
            <EditorialTag index="01" label="O Problema" tone="light" />
            <h2 className="font-display text-3xl md:text-4xl font-bold">
              Chega de operar pedidos entre WhatsApp, cadernos e planilhas.
            </h2>
            <p className="text-sm md:text-base text-black/80 leading-relaxed">
              Muitas pequenas e médias empresas que vendem, separam e entregam produtos localmente
              administram o catálogo em um lugar, recebem pedidos por mensagens soltas e controlam
              separação e entrega em planilhas ou anotações manuais.
            </p>
            <p className="text-sm md:text-base text-black/80 leading-relaxed">
              O Focus E-shop centraliza o ciclo comercial e operacional — conectando catálogo, loja
              virtual, pedidos, clientes, atendimento, estoque, separação, conferência, expedição,
              entregas e administração — sem exigir que sua empresa construa um sistema próprio do
              zero.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={0.1} direction="right">
            <InteractiveCard3D
              surface="dark"
              tiltIntensity={4}
              className="bg-black text-white border border-[#5500B2]"
            >
              <div className="p-8 md:p-10 space-y-6">
                <EditorialTag index="02" label="Proposta de Valor" tone="dark" />
                <h3 className="font-display text-2xl md:text-3xl font-bold">
                  Mais que um criador de lojas: e-commerce + gestão operacional juntos.
                </h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Cada empresa cadastrada funciona como um ambiente individual (tenant) administrado
                  na infraestrutura da Focus Solutions, utilizando a plataforma com sua própria
                  identidade e configurações:
                </p>
                <div className="flex flex-wrap gap-2">
                  {ESHOP_TENANT_SETTINGS.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-lg text-xs border border-[#5500B2]/70 bg-[#5500B2]/15 text-white"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </InteractiveCard3D>
          </Reveal>
        </div>
      </PresentationSlide>

      {/* 4. PÚBLICO-ALVO */}
      <PresentationSlide className="py-20 md:py-24 bg-black text-white border-b border-[#5500B2]/50">
        <div className="container mx-auto space-y-12">
          <Reveal>
            <div className="max-w-3xl space-y-4">
              <EditorialTag index="03" label="Público-alvo" tone="dark" />
              <h2 className="font-display text-3xl md:text-4xl font-bold">
                Desenvolvido para negócios que vendem, separam e entregam localmente.
              </h2>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ESHOP_TARGET_AUDIENCE.map((target, idx) => (
              <Reveal key={target.title} delay={idx * 0.08}>
                <InteractiveCard3D
                  surface="dark"
                  tiltIntensity={7}
                  className="h-full border border-white/20 hover:border-[#5500B2] bg-black"
                >
                  <div className="p-6 h-full">
                    <span className="font-mono text-xs text-[#A78BFA]">0{idx + 1}</span>
                    <h3 className="font-display text-xl font-bold text-white mt-3">
                      {target.title}
                    </h3>
                    <p className="text-xs text-white/75 mt-2.5 leading-relaxed">
                      {target.description}
                    </p>
                  </div>
                </InteractiveCard3D>
              </Reveal>
            ))}
          </div>
        </div>
      </PresentationSlide>

      {/* 5. DEMONSTRAÇÃO INTERATIVA DA ARQUITETURA + ELEMENTO 3D NO SCROLL */}
      <PresentationSlide className="py-20 md:py-24 halftone-animated-light text-black border-b border-black/15 overflow-hidden">
        <div className="container mx-auto space-y-10">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <Reveal className="lg:col-span-8 space-y-4" direction="left">
              <EditorialTag index="04" label="Visão da Plataforma" tone="light" />
              <h2 className="font-display text-3xl md:text-4xl font-bold">
                Como a vitrine, os pedidos e a operação se conectam.
              </h2>
              <p className="text-sm md:text-base text-black/75 leading-relaxed max-w-2xl">
                Explore abaixo os três pilares estruturais do Focus E-shop em uma simulação
                ilustrativa interativa.
              </p>
            </Reveal>
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <Scroll3DStage variant="prism" surface="light" />
            </div>
          </div>

          <Reveal delay={0.1}>
            <EshopDemoShowcase />
          </Reveal>
        </div>
      </PresentationSlide>

      {/* 6 a 10. FUNCIONALIDADES COMPLETAS + PIPELINE LOGÍSTICO + PARÂMETROS */}
      <PresentationSlide className="py-20 md:py-24 bg-black text-white border-b border-[#5500B2]/50">
        <div className="container mx-auto space-y-16">
          <Reveal>
            <div className="max-w-3xl space-y-4">
              <EditorialTag index="05" label="Funcionalidades" tone="dark" />
              <h2 className="font-display text-3xl md:text-5xl font-bold">
                Do catálogo público à entrega final.
              </h2>
              <p className="text-sm md:text-base text-white/75 leading-relaxed">
                Recursos organizados por frente operacional para dar controle completo à loja, ao
                atendimento, à logística e à administração.
              </p>
            </div>
          </Reveal>

          {/* 4 blocos de funcionalidades com interação 3D ao hover */}
          <div className="grid md:grid-cols-2 gap-6">
            {ESHOP_FEATURE_GROUPS.map((group, idx) => (
              <Reveal key={group.id} delay={idx * 0.08}>
                <InteractiveCard3D
                  surface="dark"
                  tiltIntensity={4}
                  className="border border-white/20 hover:border-[#5500B2] bg-black h-full"
                >
                  <div id={group.id} className="p-8 h-full flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between border-b border-[#5500B2]/50 pb-3">
                        <span className="font-mono text-xs text-[#A78BFA]">{group.index}</span>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-white/60">
                          Frente Operacional
                        </span>
                      </div>
                      <h3 className="font-display text-2xl md:text-3xl font-bold text-white">
                        {group.title}
                      </h3>
                      <p className="text-xs text-white/70 leading-relaxed">{group.subtitle}</p>
                      <ul className="space-y-2.5 pt-2">
                        {group.items.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                            <Check
                              className="w-4 h-4 text-[#A78BFA] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {group.note && (
                      <div className="p-4 rounded-xl border border-[#5500B2]/60 bg-[#5500B2]/10 text-xs text-white/80 flex items-start gap-2.5">
                        <AlertCircle className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
                        <span>{group.note}</span>
                      </div>
                    )}
                  </div>
                </InteractiveCard3D>
              </Reveal>
            ))}
          </div>

          {/* Pipeline visual das 7 etapas do pedido */}
          <Reveal>
            <div className="rounded-2xl border border-[#5500B2] p-8 space-y-6 bg-[#5500B2]/10">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A78BFA]">
                  Fluxo padrão de pedidos
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-white mt-2">
                  Sete etapas do pedido na operação
                </h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
                {ESHOP_ORDER_PIPELINE.map((step, index) => (
                  <InteractiveCard3D
                    key={step}
                    surface="dark"
                    tiltIntensity={8}
                    className="bg-black border border-white/20 hover:border-[#5500B2]"
                  >
                    <div className="p-4">
                      <span className="font-mono text-[10px] text-[#A78BFA]">0{index + 1}</span>
                      <p className="text-xs font-bold text-white mt-1.5">{step}</p>
                    </div>
                  </InteractiveCard3D>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Parâmetros operacionais (claramente separados dos módulos pagos) */}
          <Reveal>
            <div className="rounded-2xl border border-white/20 p-8 space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A78BFA]">
                    <Sliders className="w-4 h-4" aria-hidden="true" />
                    <span>Parâmetros operacionais da empresa</span>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-white mt-2">
                    Configurações de operação — não são módulos pagos.
                  </h3>
                </div>
                <span className="text-xs text-white/65">
                  Ajustes de fluxo inclusos conforme necessidade de cada empresa
                </span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {ESHOP_OPERATIONAL_PARAMS.map((param) => (
                  <InteractiveCard3D
                    key={param.name}
                    surface="dark"
                    tiltIntensity={5}
                    className="border border-white/15 bg-white/[0.02] hover:border-[#5500B2]"
                  >
                    <div className="p-4">
                      <h4 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-white">
                        {param.name}
                      </h4>
                      <p className="text-xs text-white/70 mt-1.5 leading-relaxed">{param.detail}</p>
                    </div>
                  </InteractiveCard3D>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </PresentationSlide>

      {/* 11 e 12. MODELO COMERCIAL & MÓDULOS ADICIONAIS */}
      <PresentationSlide
        id="modelo-comercial"
        className="py-20 md:py-24 halftone-animated-light text-black border-b border-black/15"
      >
        <div className="container mx-auto space-y-12">
          <Reveal>
            <div className="max-w-3xl space-y-4">
              <EditorialTag index="06" label="Modelo Comercial" tone="light" />
              <h2 className="font-display text-3xl md:text-5xl font-bold text-black">
                Uma plataforma. Recursos na medida da sua operação.
              </h2>
              <p className="text-sm md:text-base text-black/80 leading-relaxed">
                Comece com a estrutura base completa por R$ 120,00/mês e adicione apenas os
                módulos opcionais necessários (R$ 35,00/mês cada). Simule abaixo sua mensalidade.
              </p>
            </div>
          </Reveal>

          <EshopPricingConfigurator />
        </div>
      </PresentationSlide>

      {/* 13. PERGUNTAS FREQUENTES */}
      <PresentationSlide className="py-20 md:py-24 bg-black text-white border-b border-[#5500B2]/50">
        <div className="container mx-auto max-w-4xl space-y-10">
          <Reveal>
            <div className="space-y-4">
              <EditorialTag index="07" label="Dúvidas Frequentes" tone="dark" />
              <h2 className="font-display text-3xl md:text-4xl font-bold">
                Perguntas frequentes sobre o Focus E-shop
              </h2>
            </div>
          </Reveal>

          <Accordion type="single" collapsible className="border-t border-white/15">
            {ESHOP_FAQ.map((item, idx) => (
              <AccordionItem
                key={item.question}
                value={`faq-${idx}`}
                className="border-b border-white/15"
              >
                <AccordionTrigger className="text-left font-sans text-sm md:text-base font-semibold text-white hover:text-[#A78BFA] hover:no-underline py-5">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-white/75 leading-relaxed pb-5">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </PresentationSlide>

      {/* 14. CHAMADA PARA CONTATO OU DEMONSTRAÇÃO — Halftone Roxo animado */}
      <PresentationSlide className="py-20 md:py-24 halftone-animated-purple text-white">
        <div className="container mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <Reveal className="space-y-4 max-w-2xl" direction="left">
            <EditorialTag index="08" label="Implantação e Demonstração" tone="purple" />
            <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">
              Pronto para estruturar sua operação no Focus E-shop?
            </h2>
            <p className="text-sm md:text-base text-white/90 leading-relaxed">
              Converse com nossa equipe para avaliar os módulos adequados e calcular a implantação
              sob medida para sua empresa.
            </p>
          </Reveal>

          <Reveal className="flex flex-col sm:flex-row gap-4 shrink-0" delay={0.1}>
            <Link
              to="/contato?produto=focus-eshop"
              className="btn-focus-light inline-flex items-center justify-center gap-2 px-7 py-4 text-xs font-bold uppercase tracking-[0.18em]"
            >
              Solicitar contato
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={CONTACT_CHANNELS[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-focus-dark inline-flex items-center justify-center gap-2 px-7 py-4 text-xs font-bold uppercase tracking-[0.18em]"
            >
              Falar no WhatsApp
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </PresentationSlide>
    </SiteLayout>
  );
};

export default FocusEshopPage;
