import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import PageMeta from "@/components/PageMeta";
import ProductStageBadge from "@/components/ProductStageBadge";
import InteractiveCard3D from "@/components/InteractiveCard3D";
import Scroll3DStage from "@/components/Scroll3DStage";
import { Reveal, EditorialTag, PresentationSlide } from "@/components/MotionPrimitives";
import { COMPANY_INFO, TEAM_MEMBERS } from "@/data/company";
import { PRODUCTS_PORTFOLIO } from "@/data/products";

const AboutPage = () => {
  return (
    <SiteLayout>
      <PageMeta
        title="Sobre a Focus Solutions — Tecnologia sob medida"
        description="Conheça a Focus Solutions, empresa de tecnologia que desenvolve produtos próprios e soluções para empresas."
        canonicalPath="/sobre"
      />

      {/* Hero institucional com halftone e elemento 3D no scroll */}
      <section className="py-20 md:py-24 halftone-animated-dark text-white border-b border-[#5500B2]/60 overflow-hidden">
        <div className="container mx-auto grid lg:grid-cols-12 gap-8 items-center">
          <Reveal className="lg:col-span-8 space-y-6" y={20}>
            <EditorialTag index="SOBRE" label="Focus Solutions" tone="dark" />
            <h1 className="font-display text-4xl md:text-6xl font-bold max-w-4xl leading-tight">
              {COMPANY_INFO.tagline}
            </h1>
            <p className="text-base md:text-lg text-white/80 max-w-2xl leading-relaxed">
              A Focus Solutions é uma empresa de tecnologia que desenvolve produtos próprios e
              soluções digitais estruturadas para o mercado empresarial.
            </p>
          </Reveal>
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <Scroll3DStage variant="prism" surface="dark" />
          </div>
        </div>
      </section>

      {/* Visão tecnológica e proposta de valor */}
      <PresentationSlide className="py-20 md:py-24 bg-white text-black border-b border-black/15">
        <div className="container mx-auto grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-5 space-y-4" direction="left">
            <EditorialTag index="01" label="O que desenvolvemos" tone="light" />
            <h2 className="font-display text-3xl md:text-4xl font-bold">
              Necessidades operacionais convertidas em software.
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-7 space-y-6 text-sm md:text-base text-black/80 leading-relaxed" delay={0.08}>
            <p>
              Trabalhamos para que empresas de diferentes portes possam organizar seus processos
              comerciais, operacionais e administrativos com ferramentas consistentes, sem depender
              de fluxos fragmentados em planilhas, cadernos ou mensagens dispersas.
            </p>
            <p>
              Nossa atuação combina desenvolvimento de produtos próprios — liderados pelo Focus
              E-shop — com capacidade técnica para adaptar configurações, integrações e implantações
              conforme a realidade de cada negócio.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 pt-4">
              {[
                {
                  title: "Produtos Próprios",
                  text: "Construção contínua de plataformas SaaS e sistemas proprietários.",
                },
                {
                  title: "Rigor Técnico",
                  text: "Controle de permissões, arquitetura multiempresa e foco em estabilidade.",
                },
                {
                  title: "Proximidade",
                  text: "Acompanhamento direto na implantação e evolução da operação do cliente.",
                },
              ].map((item) => (
                <InteractiveCard3D
                  key={item.title}
                  surface="light"
                  tiltIntensity={6}
                  className="border border-black/20 hover:border-[#5500B2] bg-white"
                >
                  <div className="p-5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5500B2]">
                      {item.title}
                    </span>
                    <p className="text-xs text-black/75 mt-2 leading-relaxed">{item.text}</p>
                  </div>
                </InteractiveCard3D>
              ))}
            </div>
          </Reveal>
        </div>
      </PresentationSlide>

      {/* Visão geral do portfólio */}
      <PresentationSlide className="py-20 md:py-24 bg-black text-white border-b border-[#5500B2]/50">
        <div className="container mx-auto space-y-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-4">
                <EditorialTag index="02" label="Nossos Produtos" tone="dark" />
                <h2 className="font-display text-3xl md:text-4xl font-bold">
                  Um portfólio construído por etapas.
                </h2>
              </div>
              <Link
                to="/produtos"
                className="btn-focus-halftone inline-flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] self-start md:self-auto"
              >
                Detalhamento completo
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRODUCTS_PORTFOLIO.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 0.06}>
                <InteractiveCard3D
                  surface="dark"
                  tiltIntensity={6}
                  className="border border-white/15 hover:border-[#5500B2] bg-black h-full"
                >
                  <div className="p-6 h-full flex flex-col justify-between">
                    <div className="space-y-3">
                      <ProductStageBadge
                        stage={product.stage}
                        label={product.stageLabel}
                        onSurface="dark"
                      />
                      <h3 className="font-display text-2xl font-bold pt-2">{product.name}</h3>
                      <p className="text-xs text-white/75 leading-relaxed">{product.description}</p>
                    </div>

                    <Link
                      to={product.route}
                      className="mt-6 pt-4 border-t border-white/10 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white/85 hover:text-[#A78BFA]"
                    >
                      Acessar
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </InteractiveCard3D>
              </Reveal>
            ))}
          </div>
        </div>
      </PresentationSlide>

      {/* Equipe documentada no repositório */}
      <PresentationSlide className="py-20 md:py-24 halftone-animated-light text-black">
        <div className="container mx-auto space-y-12">
          <Reveal>
            <div className="space-y-4 max-w-2xl">
              <EditorialTag index="03" label="Estrutura" tone="light" />
              <h2 className="font-display text-3xl md:text-4xl font-bold">
                Responsáveis pela operação e desenvolvimento.
              </h2>
              <p className="text-sm text-black/75 leading-relaxed">
                Frentes de atuação documentadas na condução técnica, operacional e comercial da
                Focus Solutions.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 0.08}>
                <InteractiveCard3D
                  surface="light"
                  tiltIntensity={6}
                  className="bg-white border border-black/20 hover:border-[#5500B2] h-full"
                >
                  <div className="p-7 space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-[#5500B2] text-white flex items-center justify-center font-display text-lg font-bold">
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-black">{member.name}</h3>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5500B2] mt-1">
                        {member.area}
                      </p>
                      <p className="text-xs text-black/75 mt-3 leading-relaxed">{member.focus}</p>
                    </div>
                  </div>
                </InteractiveCard3D>
              </Reveal>
            ))}
          </div>
        </div>
      </PresentationSlide>
    </SiteLayout>
  );
};

export default AboutPage;
