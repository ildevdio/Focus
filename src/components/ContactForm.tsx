import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Mail, MessageSquare, Send, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { COMPANY_INFO } from "@/data/company";
import { ESHOP_OPTIONAL_MODULES } from "@/data/products";
import { cn } from "@/lib/utils";

const AVAILABLE_ESHOP_MODULES = ESHOP_OPTIONAL_MODULES.filter(
  (m) => m.status === "disponivel"
);

const SUBJECT_OPTIONS = [
  { id: "focus-eshop", label: "Focus E-shop (Implantação / Demonstração)" },
  { id: "solucao-sob-medida", label: "Solução Tecnológica Sob Medida" },
  { id: "integracao-sistemas", label: "Integração e Operação Comercial" },
  { id: "outro", label: "Contato Institucional / Outro" },
] as const;

interface ContactFormProps {
  defaultTopic?: string;
  surface?: "dark" | "light";
}

/**
 * Formulário comercial funcional da Focus Solutions.
 * Suporta pré-preenchimento via query string (?produto=focus-eshop&modulos=...)
 * e oferece envio direto por WhatsApp ou por cliente de e-mail oficial.
 */
const ContactForm = ({ defaultTopic = "focus-eshop", surface = "dark" }: ContactFormProps) => {
  const { toast } = useToast();
  const [searchParams] = useSearchParams();

  const [topic, setTopic] = useState<string>(defaultTopic);
  const [selectedModules, setSelectedModules] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [submittedChannel, setSubmittedChannel] = useState<"email" | "whatsapp" | null>(null);

  useEffect(() => {
    const paramProduct = searchParams.get("produto");
    const paramModules = searchParams.get("modulos");

    if (paramProduct && SUBJECT_OPTIONS.some((o) => o.id === paramProduct)) {
      setTopic(paramProduct);
    }
    if (paramModules) {
      const validIds = paramModules
        .split(",")
        .filter((id) => AVAILABLE_ESHOP_MODULES.some((m) => m.id === id));
      setSelectedModules(validIds);
    }
  }, [searchParams]);

  const toggleModule = (id: string) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const buildFormattedMessage = () => {
    const topicLabel =
      SUBJECT_OPTIONS.find((item) => item.id === topic)?.label ?? "Contato Comercial";
    const moduleLabels = selectedModules
      .map((id) => AVAILABLE_ESHOP_MODULES.find((m) => m.id === id)?.commercialLabel)
      .filter(Boolean)
      .join(", ");

    const lines = [
      `Assunto: ${topicLabel}`,
      `Nome: ${name.trim()}`,
      `E-mail: ${email.trim()}`,
      `Empresa: ${company.trim() || "Não informada"}`,
      ...(topic === "focus-eshop"
        ? [`Módulos de interesse: ${moduleLabels || "Somente plano base"}`]
        : []),
      "",
      "Necessidade / Mensagem:",
      message.trim(),
    ];
    return lines.join("\n");
  };

  const validateForm = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast({
        title: "Campos obrigatórios pendentes",
        description: "Informe nome, e-mail e uma breve descrição da sua necessidade.",
        variant: "destructive",
      });
      return false;
    }
    return true;
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const topicLabel =
      SUBJECT_OPTIONS.find((item) => item.id === topic)?.label ?? "Contato Comercial";
    const subject = encodeURIComponent(`[Focus Solutions] ${topicLabel}`);
    const body = encodeURIComponent(buildFormattedMessage());

    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
    setSubmittedChannel("email");
    toast({
      title: "Abrindo seu cliente de e-mail",
      description: `A mensagem foi preparada para ${COMPANY_INFO.email}.`,
    });
  };

  const handleWhatsAppSend = () => {
    if (!validateForm()) return;
    const text = encodeURIComponent(buildFormattedMessage());
    window.open(`${COMPANY_INFO.whatsappUrl}?text=${text}`, "_blank", "noopener,noreferrer");
    setSubmittedChannel("whatsapp");
    toast({
      title: "Redirecionando para o WhatsApp",
      description: `Conversa iniciada com ${COMPANY_INFO.whatsappNumberDisplay}.`,
    });
  };

  const isLight = surface === "light";

  return (
    <form onSubmit={handleEmailSubmit} className="space-y-6" noValidate>
      {/* Seleção de assunto com quinas arredondadas */}
      <div>
        <span
          className={cn(
            "block text-[11px] font-semibold uppercase tracking-[0.18em] mb-3",
            isLight ? "text-black/70" : "text-white/70"
          )}
        >
          Assunto do contato
        </span>
        <div className="grid sm:grid-cols-2 gap-2.5">
          {SUBJECT_OPTIONS.map((option) => {
            const active = topic === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => setTopic(option.id)}
                className={cn(
                  "px-4 py-3 rounded-xl text-left text-xs font-semibold border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5500B2]",
                  active
                    ? "btn-focus-halftone border-[#7C3AED] text-white"
                    : isLight
                      ? "bg-white border-black/20 text-black hover:border-[#5500B2] hover:-translate-y-0.5"
                      : "bg-black border-white/20 text-white/80 hover:border-[#5500B2] hover:text-white hover:-translate-y-0.5"
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Módulos de interesse quando o assunto é Focus E-shop */}
      {topic === "focus-eshop" && (
        <div>
          <span
            className={cn(
              "block text-[11px] font-semibold uppercase tracking-[0.18em] mb-3",
              isLight ? "text-black/70" : "text-white/70"
            )}
          >
            Módulos opcionais do Focus E-shop de interesse (opcional)
          </span>
          <div className="flex flex-wrap gap-2">
            {AVAILABLE_ESHOP_MODULES.map((mod) => {
              const active = selectedModules.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleModule(mod.id)}
                  className={cn(
                    "px-3.5 py-2 rounded-xl text-xs font-medium border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5500B2]",
                    active
                      ? "btn-focus-halftone border-[#7C3AED] text-white"
                      : isLight
                        ? "bg-white border-black/20 text-black/80 hover:border-[#5500B2]"
                        : "bg-black border-white/20 text-white/75 hover:border-[#5500B2]"
                  )}
                >
                  {mod.commercialLabel} (+R$ 35/mês)
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Campos do formulário */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className={cn(
              "block text-[11px] font-semibold uppercase tracking-[0.16em] mb-2",
              isLight ? "text-black/75" : "text-white/75"
            )}
          >
            Nome *
          </label>
          <Input
            id="contact-name"
            required
            placeholder="Seu nome completo"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={cn(
              "rounded-xl h-11",
              isLight
                ? "bg-white border-black/25 text-black placeholder:text-black/45 focus-visible:ring-[#5500B2]"
                : "bg-black border-white/25 text-white placeholder:text-white/45 focus-visible:ring-[#5500B2]"
            )}
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className={cn(
              "block text-[11px] font-semibold uppercase tracking-[0.16em] mb-2",
              isLight ? "text-black/75" : "text-white/75"
            )}
          >
            E-mail *
          </label>
          <Input
            id="contact-email"
            type="email"
            required
            placeholder="voce@empresa.com.br"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={cn(
              "rounded-xl h-11",
              isLight
                ? "bg-white border-black/25 text-black placeholder:text-black/45 focus-visible:ring-[#5500B2]"
                : "bg-black border-white/25 text-white placeholder:text-white/45 focus-visible:ring-[#5500B2]"
            )}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-company"
          className={cn(
            "block text-[11px] font-semibold uppercase tracking-[0.16em] mb-2",
            isLight ? "text-black/75" : "text-white/75"
          )}
        >
          Empresa
        </label>
        <Input
          id="contact-company"
          placeholder="Nome da sua empresa (opcional)"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className={cn(
            "rounded-xl h-11",
            isLight
              ? "bg-white border-black/25 text-black placeholder:text-black/45 focus-visible:ring-[#5500B2]"
              : "bg-black border-white/25 text-white placeholder:text-white/45 focus-visible:ring-[#5500B2]"
          )}
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className={cn(
            "block text-[11px] font-semibold uppercase tracking-[0.16em] mb-2",
            isLight ? "text-black/75" : "text-white/75"
          )}
        >
          Descrição da operação ou demanda *
        </label>
        <Textarea
          id="contact-message"
          required
          rows={5}
          placeholder="Conte como funciona sua operação atual, quantidade aproximada de pedidos ou o que precisa estruturar."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={cn(
            "rounded-xl resize-none",
            isLight
              ? "bg-white border-black/25 text-black placeholder:text-black/45 focus-visible:ring-[#5500B2]"
              : "bg-black border-white/25 text-white placeholder:text-white/45 focus-visible:ring-[#5500B2]"
          )}
        />
      </div>

      {/* Ações de envio com quinas arredondadas e gradiente halftone */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          className="btn-focus-halftone flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          Enviar por E-mail
          <Send className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={handleWhatsAppSend}
          className={cn(
            "flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5500B2]",
            isLight ? "btn-focus-dark" : "btn-focus-light"
          )}
        >
          <MessageSquare className="w-4 h-4" aria-hidden="true" />
          Enviar via WhatsApp
        </button>
      </div>

      {submittedChannel && (
        <div
          role="status"
          className={cn(
            "p-4 rounded-xl border text-xs flex items-start gap-2.5",
            isLight
              ? "border-[#5500B2] bg-[#5500B2]/5 text-black"
              : "border-[#5500B2] bg-[#5500B2]/15 text-white"
          )}
        >
          <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            {submittedChannel === "email"
              ? `Solicitação preparada para ${COMPANY_INFO.email}. Caso seu aplicativo de e-mail não tenha aberto automaticamente, envie diretamente para ${COMPANY_INFO.email}.`
              : `Solicitação preparada no WhatsApp (${COMPANY_INFO.whatsappNumberDisplay}).`}
          </span>
        </div>
      )}
    </form>
  );
};

export default ContactForm;
