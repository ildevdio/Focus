import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Layers, Compass, ShieldCheck, Workflow } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import PageMeta from "@/components/PageMeta";
import InteractiveGrid from "@/components/InteractiveGrid";
import AmbientHorizon from "@/components/AmbientHorizon";
import BrandMark from "@/components/BrandMark";
import EshopDemoShowcase from "@/components/EshopDemoShowcase";
import ProductStageBadge from "@/components/ProductStageBadge";
import InteractiveCard3D from "@/components/InteractiveCard3D";
import Scroll3DStage from "@/components/Scroll3DStage";
import { Reveal, EditorialTag, PresentationSlide } from "@/components/MotionPrimitives";
import { COMPANY_INFO, CONTACT_CHANNELS } from "@/data/company";
import { ESHOP_PRICING, PRODUCTS_PORTFOLIO } from "@/data/products";

const Index = () => {
  const eshop = PRODUCTS_PORTFOLIO[0];

  return (
    <SiteLayout>
      <PageMeta
        title="Focus Solutions — Tecnologia sob medida. Soluções que fazem sentido."
        description="A Focus Solutions desenvolve produtos próprios e soluções tecnológicas para empresas. Conheça o Focus E-shop, plataforma de gestão comercial, operacional e e-commerce."
        canonicalPath="/"
      />

      {/* 1. HERO INSTITUCIONAL — Preto Absoluto + Grade Ortogonal + Halftone + 3D reativo ao scroll */}
      <section className="relative min-h-[88vh] flex items-center halftone-animated-dark text-white overflow-hidden border-b border-[#5500B2]/50">
        <InteractiveGrid />
        <AmbientHorizon />

        <div className="container relative z-10 mx-auto py-20 md:py-28">
          <div className="grid lg:grid-cols-12 gap-12 items-end">
            <Reveal className="lg:col-span-8 space-y-8" y={24}>
              <EditorialTag index="01" label="Focus Solutions · Tecnologia Empresarial" tone="dark" />

              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold leading-[1.06] text-white">
                Seu negócio tem desafios.{" "}
                <br />
                A tecnologia tem caminhos.
              </h1>

              <p className="text-base md:text-xl text-white/80 max-w-2xl leading-relaxed font-normal">
                {COMPANY_INFO.institutionalSubheadline}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link
                  to="/focus-eshop"
                  className="btn-focus-halftone inline-flex items-center justify-center gap-3 px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Conhecer o Focus E-shop
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/contato"
                  className="btn-focus-dark inline-flex items-center justify-center gap-3 px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5500B2]"
                >
                  Solicitar apresentação
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            {/* Painel editorial lateral com interação 3D ao hover do mouse */}
            <Reveal className="lg:col-span-4" delay={0.12} direction="right">
              <InteractiveCard3D
                surface="light"
                tiltIntensity={6}
                className="bg-white text-black border border-white"
              >
                <div className="p-7">
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-black/15">
                    <BrandMark variant="symbol" onSurface="white" className="h-9" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5500B2]">
                      Produto Principal
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-black">
                    Focus E-shop
                  </h2>
                  <p className="text-xs text-black/75 mt-2 leading-relaxed">
                    Plataforma SaaS multiempresa que integra loja virtual, pedidos, atendimento,
                    separação, conferência e entregas.
                  </p>
                  <div className="mt-5 pt-4 border-t border-black/15 flex items-baseline justify-between">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-black/60 font-semibold">
                      Plano base
                    </span>
                    <span className="font-display text-2xl font-bold text-[#5500B2]">
                      R$ {ESHOP_PRICING.baseMonthly},00/mês
                    </span>
                  </div>
                </div>
              </InteractiveCard3D>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. APRESENTAÇÃO DA FOCUS — Fundo Branco Puro + Halftone sutil + Pilares 3D ao hover */}
      <PresentationSlide className="py-24 md:py-28 halftone-animated-light text-black border-b border-[#5500B2]/30">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-5 space-y-5" direction="left">
              <EditorialTag index="02" label="Posicionamento" tone="light" />
              <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight text-black">
                {COMPANY_INFO.tagline}
              </h2>
            </Reveal>

            <Reveal className="lg:col-span-7 space-y-6" delay={0.1}>
              <p className="text-base md:text-lg text-black/80 leading-relaxed">
                A Focus Solutions é uma empresa de tecnologia dedicada a construir produtos
                próprios e soluções de software para o mercado empresarial. Transformamos gargalos
                operacionais e comerciais em sistemas organizados, confiáveis e adaptados à rotina
                de cada empresa.
              </p>

              <div className="grid sm:grid-cols-3 gap-4 pt-2">
                {[
                  {
                    title: "Preciso",
                    desc: "Arquitetura clara, fluxos bem definidos e controle de ponta a ponta da operação.",
                  },
                  {
                    title: "Claro",
                    desc: "Regras transparentes, usabilidade objetiva para equipes comerciais e operacionais.",
                  },
                  {
                    title: "Sob medida",
                    desc: "Parâmetros e módulos ajustados à realidade de cada empresa, sem excessos.",
                  },
                ].map((pillar) => (
                  <InteractiveCard3D
                    key={pillar.title}
                    surface="light"
                    tiltIntensity={7}
                    className="bg-white border border-black/20 hover:border-[#5500B2]"
                  >
                    <div className="p-5 h-full">
                      <h3 className="font-display text-xl font-bold text-[#5500B2]">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-black/75 mt-2 leading-relaxed">{pillar.desc}</p>
                    </div>
                  </InteractiveCard3D>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </PresentationSlide>

      {/* 3. DESTAQUE PRINCIPAL DO FOCUS E-SHOP — Com escultura 3D reativa ao scroll */}
      <PresentationSlide className="py-24 md:py-28 bg-black text-white border-b border-[#5500B2]/50 overflow-hidden">
        <div className="container mx-auto space-y-12">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <Reveal className="lg:col-span-8 space-y-5" direction="left">
              <EditorialTag index="03" label="Produto Principal" tone="dark" />
              <h2 className="font-display text-3xl md:text-5xl font-bold text-white leading-tight">
                Focus E-shop — {eshop.tagline}
              </h2>
              <p className="text-base md:text-lg text-white/75 max-w-2xl leading-relaxed">
                Uma plataforma para conectar sua loja virtual, seus pedidos, seu atendimento e sua
                logística em um único ambiente.
              </p>
              <div className="pt-2">
                <Link
                  to="/focus-eshop"
                  className="btn-focus-light inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em]"
                >
                  Explorar Focus E-shop
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <Scroll3DStage variant="layers" surface="dark" />
            </div>
          </div>

          <Reveal delay={0.12}>
            <EshopDemoShowcase />
          </Reveal>
        </div>
      </PresentationSlide>

      {/* 4. ECOSSISTEMA DE PRODUTOS FOCUS — Cards 3D interativos no hover */}
      <PresentationSlide className="py-24 md:py-28 bg-white text-black border-b border-black/15">
        <div className="container mx-auto space-y-14">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-4 max-w-2xl">
                <EditorialTag index="04" label="Portfólio de Produtos" tone="light" />
                <h2 className="font-display text-3xl md:text-5xl font-bold text-black">
                  Ecossistema em evolução contínua.
                </h2>
                <p className="text-sm md:text-base text-black/75 leading-relaxed">
                  Apresentamos cada produto com transparência sobre seu estágio atual: da operação
                  comercial ativa do Focus E-shop às iniciativas em construção e idealização.
                </p>
              </div>
              <Link
                to="/produtos"
                className="btn-focus-dark inline-flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] self-start md:self-auto"
              >
                Ver todos os produtos
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-6">
            {PRODUCTS_PORTFOLIO.map((product, index) => {
              const isPrimary = Boolean(product.isPrimary);
              return (
                <Reveal key={product.id} delay={index * 0.08} className="lg:col-span-6">
                  <InteractiveCard3D
                    surface={isPrimary ? "dark" : "light"}
                    tiltIntensity={5}
                    className={
                      isPrimary
                        ? "h-full bg-black text-white border-2 border-[#5500B2]"
                        : "h-full bg-white text-black border border-black/20 hover:border-[#5500B2]"
                    }
                  >
                    <article className="p-8 h-full flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                          <span
                            className={
                              isPrimary
                                ? "text-[11px] font-mono text-white/60"
                                : "text-[11px] font-mono text-black/55"
                            }
                          >
                            0{index + 1}
                          </span>
                          <ProductStageBadge
                            stage={product.stage}
                            label={product.stageLabel}
                            onSurface={isPrimary ? "dark" : "light"}
                          />
                        </div>

                        <h3 className="font-display text-2xl md:text-3xl font-bold">
                          {product.name}
                        </h3>
                        <p
                          className={
                            isPrimary
                              ? "text-sm font-medium text-[#A78BFA] mt-2"
                              : "text-sm font-medium text-[#5500B2] mt-2"
                          }
                        >
                          {product.tagline}
                        </p>
                        <p
                          className={
                            isPrimary
                              ? "text-sm text-white/80 mt-4 leading-relaxed"
                              : "text-sm text-black/75 mt-4 leading-relaxed"
                          }
                        >
                          {product.description}
                        </p>
                      </div>

                      <div
                        className={
                          isPrimary
                            ? "mt-8 pt-5 border-t border-white/15 flex items-center justify-between"
                            : "mt-8 pt-5 border-t border-black/10 flex items-center justify-between"
                        }
                      >
                        <Link
                          to={product.route}
                          className={
                            isPrimary
                              ? "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-white hover:text-[#A78BFA]"
                              : "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-black hover:text-[#5500B2]"
                          }
                        >
                          {isPrimary ? "Ver detalhes comerciais" : "Ver estágio do produto"}
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  </InteractiveCard3D>
                </Reveal>
              );
            })}
          </div>
        </div>
      </PresentationSlide>

      {/* 5. CAPACIDADE TECNOLÓGICA — Halftone Roxo Focus + Prisma 3D no scroll */}
      <PresentationSlide className="py-24 md:py-28 halftone-animated-purple text-white border-b border-black overflow-hidden">
        <div className="container mx-auto space-y-12">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <Reveal className="lg:col-span-8 space-y-4" direction="left">
              <EditorialTag index="05" label="Capacidade Tecnológica" tone="purple" />
              <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">
                Engenharia orientada à operação real de cada empresa.
              </h2>
              <p className="text-base text-white/90 leading-relaxed max-w-2xl">
                Construímos software para substituir controles dispersos por fluxos integrados,
                respeitando regras de negócio, perfis de acesso e identidade de cada cliente.
              </p>
            </Reveal>

            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <Scroll3DStage variant="prism" surface="purple" />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Layers,
                title: "Arquitetura Multiempresa",
                desc: "Ambientes isolados por empresa (multi-tenant) com slug, domínio, visual e configurações próprias.",
              },
              {
                icon: Workflow,
                title: "Processos Conectados",
                desc: "Integração entre catálogo, pedidos, separação, conferência, expedição e entregas no mesmo fluxo.",
              },
              {
                icon: Compass,
                title: "Implantação Acompanhada",
                desc: "Configuração inicial e ativação de módulos conduzidas diretamente pela equipe Focus Solutions.",
              },
              {
                icon: ShieldCheck,
                title: "Governança & LGPD",
                desc: "Matriz de permissões por perfil, hierarquia matriz/filial e registro de consentimento LGPD.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <InteractiveCard3D
                  surface="dark"
                  tiltIntensity={7}
                  className="bg-black text-white border border-black hover:border-white/50 h-full"
                >
                  <div className="p-7 h-full flex flex-col justify-between">
                    <div>
                      <item.icon className="w-6 h-6 text-[#A78BFA] mb-5" aria-hidden="true" />
                      <h3 className="font-display text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-xs text-white/75 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </InteractiveCard3D>
              </Reveal>
            ))}
          </div>
        </div>
      </PresentationSlide>

      {/* 6. DIFERENCIAIS */}
      <PresentationSlide className="py-24 md:py-28 bg-black text-white border-b border-[#5500B2]/50">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-5 space-y-4" direction="left">
              <EditorialTag index="06" label="Diferenciais" tone="dark" />
              <h2 className="font-display text-3xl md:text-4xl font-bold">
                Software pensado para quem vende e entrega no dia a dia.
              </h2>
              <p className="text-sm text-white/75 leading-relaxed">
                Em vez de ferramentas desconexas, entregamos estrutura comercial e operacional em
                uma mesma base, com custos transparentes.
              </p>
            </Reveal>

            <div className="lg:col-span-7 divide-y divide-white/15 border-t border-b border-white/15">
              {[
                {
                  num: "01",
                  title: "Vitrine + retaguarda operacional juntas",
                  text: "A loja virtual não fica isolada: cada pedido segue o fluxo interno até a entrega ou retirada.",
                },
                {
                  num: "02",
                  title: "Modelo comercial claro e modular",
                  text: "Plano base completo a partir de R$ 120,00/mês e módulos opcionais a R$ 35,00/mês conforme a necessidade real.",
                },
                {
                  num: "03",
                  title: "Parametrização sem custo extra por fluxo",
                  text: "Separação, conferência, rotas, peso, frete e entrega terceirizada são ajustes operacionais da plataforma.",
                },
              ].map((diff, idx) => (
                <Reveal key={diff.num} delay={idx * 0.08}>
                  <div className="py-6 flex gap-6 items-start hover:bg-white/[0.02] px-3 rounded-xl transition-colors">
                    <span className="font-mono text-xs text-[#A78BFA] pt-1">{diff.num}</span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">{diff.title}</h3>
                      <p className="text-sm text-white/75 mt-1.5 leading-relaxed">{diff.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </PresentationSlide>

      {/* 7. CHAMADA COMERCIAL */}
      <PresentationSlide className="py-24 md:py-28 halftone-animated-light text-black">
        <div className="container mx-auto">
          <InteractiveCard3D
            surface="dark"
            tiltIntensity={2.5}
            className="bg-black text-white border border-[#5500B2]"
          >
            <div className="p-8 md:p-14 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <EditorialTag index="07" label="Próximo Passo" tone="dark" />
                <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">
                  Vamos conversar sobre a operação da sua empresa.
                </h2>
                <p className="text-sm md:text-base text-white/75 max-w-2xl leading-relaxed">
                  Solicite uma apresentação do Focus E-shop ou envie sua demanda tecnológica pelos
                  nossos canais diretos de atendimento.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <Link
                  to="/contato"
                  className="btn-focus-halftone inline-flex items-center justify-center gap-2 px-6 py-4 text-xs font-bold uppercase tracking-[0.16em]"
                >
                  Ir para página de contato
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={CONTACT_CHANNELS[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-focus-light inline-flex items-center justify-center gap-2 px-6 py-4 text-xs font-bold uppercase tracking-[0.16em]"
                >
                  Chamar no WhatsApp
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </InteractiveCard3D>
        </div>
      </PresentationSlide>
    </SiteLayout>
  );
};

export default Index;
