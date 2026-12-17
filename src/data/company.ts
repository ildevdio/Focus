// Dados institucionais e canais de contato verificados no repositório e no Manual V3.
// Regra de integridade: não adicionar clientes, métricas não comprovadas ou canais fictícios.

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href: string;
  description: string;
  external?: boolean;
}

export const COMPANY_INFO = {
  name: "Focus Solutions",
  shortName: "Focus",
  tagline: "Tecnologia sob medida. Soluções que fazem sentido.",
  institutionalHeadline: "Seu negócio tem desafios. A tecnologia tem caminhos.",
  institutionalSubheadline:
    "Desenvolvemos soluções tecnológicas para conectar processos, simplificar operações e atender às necessidades de empresas.",
  siteUrl: "https://focus-solutions.tech",
  instagramHandle: "@focus_solutions.tech",
  email: "focus-solutions@outlook.com",
  whatsappNumberDisplay: "(81) 98514-7293",
  whatsappUrl: "https://wa.me/5581985147293",
  githubUrl: "https://github.com/ildevdio",
  githubDisplay: "github.com/ildevdio",
} as const;

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: "whatsapp",
    label: "WhatsApp Comercial",
    value: COMPANY_INFO.whatsappNumberDisplay,
    href: `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(
      "Olá! Gostaria de conversar sobre as soluções da Focus Solutions."
    )}`,
    description: "Conversa direta para apresentação de produtos, dúvidas comerciais e agendamento.",
    external: true,
  },
  {
    id: "email",
    label: "E-mail",
    value: COMPANY_INFO.email,
    href: `mailto:${COMPANY_INFO.email}`,
    description: "Envio de demandas empresariais, solicitações de implantação e contato institucional.",
    external: false,
  },
  {
    id: "github",
    label: "GitHub",
    value: COMPANY_INFO.githubDisplay,
    href: COMPANY_INFO.githubUrl,
    description: "Repositórios e presença técnica pública vinculada ao projeto.",
    external: true,
  },
];

// Estrutura de atuação já documentada originalmente no repositório (README.md e TeamSection.tsx).
export interface TeamMember {
  name: string;
  area: string;
  focus: string;
  initials: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Diogo Woolley",
    area: "Administrativo & Desenvolvimento",
    focus: "Estratégia de Negócios e Gestão de Operações",
    initials: "DW",
  },
  {
    name: "Nicolas Natário",
    area: "Suporte & Desenvolvimento",
    focus: "Direção de Arte e Experiência do Usuário (UX/UI)",
    initials: "NN",
  },
  {
    name: "Lucas Henrique",
    area: "Comercial & Dados",
    focus: "Desenvolvimento Full-Stack e Otimização de Performance",
    initials: "LH",
  },
];
