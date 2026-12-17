import { ArrowUpRight, Mail, MessageSquare, Github } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import PageMeta from "@/components/PageMeta";
import ContactForm from "@/components/ContactForm";
import InteractiveCard3D from "@/components/InteractiveCard3D";
import { Reveal, EditorialTag, PresentationSlide } from "@/components/MotionPrimitives";
import { COMPANY_INFO, CONTACT_CHANNELS } from "@/data/company";

const CHANNEL_ICONS: Record<string, typeof Mail> = {
  whatsapp: MessageSquare,
  email: Mail,
  github: Github,
};

const ContactPage = () => {
  return (
    <SiteLayout>
      <PageMeta
        title="Contato Comercial — Focus Solutions"
        description="Entre em contato com a Focus Solutions por WhatsApp ou e-mail para solicitar apresentação do Focus E-shop ou discutir soluções tecnológicas para sua empresa."
        canonicalPath="/contato"
      />

      {/* Cabeçalho com halftone animado */}
      <section className="py-20 md:py-24 halftone-animated-dark text-white border-b border-[#5500B2]/60">
        <div className="container mx-auto space-y-6">
          <Reveal y={20}>
            <div className="space-y-6">
              <EditorialTag index="CONTATO" label="Atendimento Comercial" tone="dark" />
              <h1 className="font-display text-4xl md:text-6xl font-bold max-w-3xl leading-tight">
                Vamos conversar sobre as necessidades da sua empresa.
              </h1>
              <p className="text-base md:text-lg text-white/75 max-w-2xl leading-relaxed">
                Utilize o formulário ou acione diretamente nossos canais oficiais para demonstração
                do Focus E-shop, avaliação de implantação ou demandas tecnológicas empresariais.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Canais reais + Formulário */}
      <PresentationSlide className="py-20 md:py-24 bg-white text-black">
        <div className="container mx-auto grid lg:grid-cols-12 gap-12 items-start">
          {/* Coluna esquerda: canais reais com cards 3D interativos no hover */}
          <Reveal className="lg:col-span-5 space-y-6" direction="left">
            <div className="space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5500B2]">
                Canais diretos
              </span>
              <h2 className="font-display text-3xl font-bold text-black">
                Fale diretamente com a equipe.
              </h2>
            </div>

            <div className="space-y-4">
              {CONTACT_CHANNELS.map((channel) => {
                const Icon = CHANNEL_ICONS[channel.id] ?? Mail;
                return (
                  <InteractiveCard3D
                    key={channel.id}
                    surface="light"
                    tiltIntensity={5}
                    className="border border-black/20 hover:border-[#5500B2] bg-white"
                  >
                    <a
                      href={channel.href}
                      target={channel.external ? "_blank" : undefined}
                      rel={channel.external ? "noopener noreferrer" : undefined}
                      className="block p-6 group"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className="w-11 h-11 rounded-xl bg-black text-white group-hover:bg-[#5500B2] transition-colors flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <div>
                            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/60 block">
                              {channel.label}
                            </span>
                            <span className="font-sans text-sm md:text-base font-bold text-black break-all">
                              {channel.value}
                            </span>
                            <p className="text-xs text-black/70 mt-1.5 leading-relaxed">
                              {channel.description}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 text-black/40 group-hover:text-[#5500B2] shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                    </a>
                  </InteractiveCard3D>
                );
              })}
            </div>

            <div className="rounded-xl border border-black/15 p-5 bg-black/[0.02] text-xs text-black/75 leading-relaxed">
              <strong className="text-black block mb-1">Presença institucional</strong>
              Perfil oficial no Manual de Identidade Visual: {COMPANY_INFO.instagramHandle}
            </div>
          </Reveal>

          {/* Coluna direita: formulário funcional */}
          <Reveal className="lg:col-span-7" delay={0.1} direction="right">
            <div className="rounded-2xl border border-black/25 bg-white p-7 md:p-10 shadow-[0_18px_45px_rgba(0,0,0,0.06)]">
              <div className="pb-6 mb-6 border-b border-black/15">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5500B2]">
                  Solicitação estruturada
                </span>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-black mt-1">
                  Envie os detalhes da sua operação
                </h2>
              </div>

              <ContactForm surface="light" />
            </div>
          </Reveal>
        </div>
      </PresentationSlide>
    </SiteLayout>
  );
};

export default ContactPage;
