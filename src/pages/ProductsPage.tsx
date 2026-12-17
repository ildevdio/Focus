import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Info } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import PageMeta from "@/components/PageMeta";
import ProductStageBadge from "@/components/ProductStageBadge";
import InteractiveCard3D from "@/components/InteractiveCard3D";
import Scroll3DStage from "@/components/Scroll3DStage";
import { Reveal, EditorialTag, PresentationSlide } from "@/components/MotionPrimitives";
import { PRODUCTS_PORTFOLIO } from "@/data/products";

const ProductsPage = () => {
  return (
    <SiteLayout>
      <PageMeta
        title="Produtos — Portfólio Focus Solutions"
        description="Conheça o portfólio de produtos da Focus Solutions: Focus E-shop (disponível), Focus Librarium (fase final), Focus SyDesk (em desenvolvimento) e Focus e-service (idealização)."
        canonicalPath="/produtos"
      />

      {/* Cabeçalho editorial com halftone e escultura 3D no scroll */}
      <section className="py-20 md:py-24 halftone-animated-dark text-white border-b border-[#5500B2]/60 overflow-hidden">
        <div className="container mx-auto grid lg:grid-cols-12 gap-8 items-center">
          <Reveal className="lg:col-span-8 space-y-6" y={20}>
            <EditorialTag index="PORTFÓLIO" label="Produtos Focus Solutions" tone="dark" />
            <h1 className="font-display text-4xl md:text-6xl font-bold max-w-3xl leading-tight">
              Produtos desenvolvidos com clareza de estágio e propósito empresarial.
            </h1>
            <p className="text-base md:text-lg text-white/75 max-w-2xl leading-relaxed">
              Organizamos nosso portfólio por maturidade real de desenvolvimento. O Focus E-shop é
              a nossa plataforma principal disponível comercialmente hoje.
            </p>
          </Reveal>
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <Scroll3DStage variant="layers" surface="dark" />
          </div>
        </div>
      </section>

      {/* Lista hierárquica dos 4 produtos */}
      <PresentationSlide className="py-20 md:py-24 bg-white text-black">
        <div className="container mx-auto space-y-10">
          {PRODUCTS_PORTFOLIO.map((product, index) => {
            const isPrimary = Boolean(product.isPrimary);

            return (
              <Reveal key={product.id} delay={index * 0.08}>
                <InteractiveCard3D
                  surface={isPrimary ? "dark" : "light"}
                  tiltIntensity={3}
                  className={
                    isPrimary
                      ? "bg-black text-white border-2 border-[#5500B2]"
                      : "bg-white text-black border border-black/20 hover:border-[#5500B2]"
                  }
                >
                  <article id={product.id} className="p-8 md:p-12">
                    <div className="grid lg:grid-cols-12 gap-8 items-start">
                      <div className="lg:col-span-7 space-y-5">
                        <div className="flex flex-wrap items-center gap-4">
                          <span
                            className={
                              isPrimary
                                ? "font-mono text-xs text-[#A78BFA]"
                                : "font-mono text-xs text-black/50"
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

                        <h2 className="font-display text-3xl md:text-4xl font-bold">
                          {product.name}
                        </h2>
                        <p
                          className={
                            isPrimary
                              ? "text-base font-medium text-[#A78BFA]"
                              : "text-base font-medium text-[#5500B2]"
                          }
                        >
                          {product.tagline}
                        </p>
                        <p
                          className={
                            isPrimary
                              ? "text-sm md:text-base text-white/80 leading-relaxed"
                              : "text-sm md:text-base text-black/75 leading-relaxed"
                          }
                        >
                          {product.description}
                        </p>

                        {product.validationNote && (
                          <div className="p-4 rounded-xl border border-black/15 bg-black/[0.03] flex items-start gap-2.5 text-xs text-black/75">
                            <Info
                              className="w-4 h-4 text-[#5500B2] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{product.validationNote}</span>
                          </div>
                        )}
                      </div>

                      <div className="lg:col-span-5 space-y-6">
                        <div
                          className={
                            isPrimary
                              ? "rounded-xl border border-white/15 p-6 bg-white/[0.03]"
                              : "rounded-xl border border-black/15 p-6 bg-black/[0.02]"
                          }
                        >
                          <h3
                            className={
                              isPrimary
                                ? "font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-white/65 mb-4"
                                : "font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-black/60 mb-4"
                            }
                          >
                            {isPrimary ? "Destaques da plataforma" : "Status atual"}
                          </h3>
                          <ul className="space-y-2.5 text-sm">
                            {product.highlights.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="w-1.5 h-1.5 rounded-full bg-[#5500B2] mt-2 shrink-0"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {isPrimary ? (
                          <div className="flex flex-col sm:flex-row gap-3">
                            <Link
                              to="/focus-eshop"
                              className="btn-focus-halftone flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.16em]"
                            >
                              Ver página completa
                              <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </Link>
                            {product.externalUrl && (
                              <a
                                href={product.externalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-focus-light inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.16em]"
                              >
                                Acessar ambiente
                                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        ) : (
                          <Link
                            to="/contato"
                            className="btn-focus-dark inline-flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em]"
                          >
                            Consultar informações sobre o roadmap
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                </InteractiveCard3D>
              </Reveal>
            );
          })}
        </div>
      </PresentationSlide>
    </SiteLayout>
  );
};

export default ProductsPage;
