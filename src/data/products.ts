// Catálogo oficial de produtos da Focus Solutions.
// Todas as informações comerciais, funcionalidades, regras e estágios seguem
// rigorosamente as especificações confirmadas, sem extrapolações.

export type ProductStage =
  | "disponivel"
  | "em-fase-final"
  | "em-desenvolvimento"
  | "idealizacao";

export interface ProductSummary {
  id: string;
  slug: string;
  name: string;
  stage: ProductStage;
  stageLabel: string;
  isPrimary?: boolean;
  tagline: string;
  description: string;
  route: string;
  externalUrl?: string;
  highlights: string[];
  validationNote?: string;
}

export const PRODUCTS_PORTFOLIO: ProductSummary[] = [
  {
    id: "focus-eshop",
    slug: "focus-eshop",
    name: "Focus E-shop",
    stage: "disponivel",
    stageLabel: "Produto Principal · Disponível",
    isPrimary: true,
    tagline: "Sua operação comercial inteira, em um só lugar.",
    description:
      "Plataforma SaaS multiempresa de gestão comercial e operacional com vitrine de e-commerce integrada. Conecta catálogo, loja virtual, pedidos, atendimento, separação, conferência, expedição e entregas em um único ambiente.",
    route: "/focus-eshop",
    externalUrl: "https://shop.focus-solutions.tech",
    highlights: [
      "Vitrine individual por empresa (slug, domínio e identidade visual próprios)",
      "Fluxo completo do pedido: do recebimento à entrega",
      "Atendimento, automações e parâmetros operacionais configuráveis",
      "Plano base a partir de R$ 120,00/mês + módulos opcionais sob demanda",
    ],
  },
  {
    id: "focus-librarium",
    slug: "focus-librarium",
    name: "Focus Librarium",
    stage: "em-fase-final",
    stageLabel: "Desenvolvimento em fase final",
    tagline: "Produto próprio próximo da conclusão.",
    description:
      "Software proprietário da Focus Solutions atualmente na etapa final de desenvolvimento e preparação para lançamento.",
    route: "/produtos#focus-librarium",
    highlights: [
      "Desenvolvimento próprio Focus Solutions",
      "Fase final de construção e validação interna",
    ],
    validationNote:
      "Escopo funcional detalhado, público específico e condições comerciais serão publicados após a conclusão oficial.",
  },
  {
    id: "focus-sydesk",
    slug: "focus-sydesk",
    name: "Focus SyDesk",
    stage: "em-desenvolvimento",
    stageLabel: "Em desenvolvimento",
    tagline: "Solução empresarial em construção.",
    description:
      "Produto próprio da Focus Solutions em fase ativa de desenvolvimento, ainda não disponível para contratação comercial.",
    route: "/produtos#focus-sydesk",
    highlights: [
      "Arquitetura proprietária em construção",
      "Integrante do ecossistema de software da Focus Solutions",
    ],
    validationNote:
      "Especificações técnicas e comerciais em definição durante o ciclo de desenvolvimento.",
  },
  {
    id: "focus-eservice",
    slug: "focus-eservice",
    name: "Focus e-service",
    stage: "idealizacao",
    stageLabel: "Fase de idealização",
    tagline: "Parte da visão de longo prazo de produtos Focus.",
    description:
      "Iniciativa em fase de idealização que compõe o horizonte de evolução do portfólio de soluções da Focus Solutions.",
    route: "/produtos#focus-eservice",
    highlights: [
      "Estudo conceitual e direcionamento estratégico",
      "Sem previsão de disponibilidade comercial",
    ],
    validationNote:
      "Produto em etapa conceitual, apresentado apenas como parte da visão de desenvolvimento da empresa.",
  },
];

// ============================================================================
// ESPECIFICAÇÃO COMPLETA DO FOCUS E-SHOP (PRODUTO PRINCIPAL)
// ============================================================================

export interface EshopModule {
  id: string;
  commercialLabel: string;
  technicalName: string;
  description: string;
  monthlyPrice: number;
  status: "disponivel" | "em-desenvolvimento";
}

export const ESHOP_PRICING = {
  baseMonthly: 120,
  moduleMonthly: 35,
  currency: "R$",
  implementationPolicy:
    "Cobrança única calculada individualmente conforme complexidade da operação, configurações necessárias, personalizações, alterações solicitadas e necessidades de implantação.",
  activationRule:
    "Os módulos são licenças vendidas pela Focus Solutions. A ativação e a desativação são realizadas exclusivamente pela administração da Focus Solutions; a empresa cliente não ativa módulos diretamente pela loja.",
} as const;

export const ESHOP_OPTIONAL_MODULES: EshopModule[] = [
  {
    id: "pagamentos",
    commercialLabel: "Pagamentos",
    technicalName: "Integração Mercado Pago",
    description:
      "Libera cobrança por cartão diretamente na vitrine utilizando a conta Mercado Pago da própria empresa.",
    monthlyPrice: 35,
    status: "disponivel",
  },
  {
    id: "atendimento",
    commercialLabel: "Atendimento",
    technicalName: "Integração WhatsApp",
    description:
      "Libera atendimento integrado, histórico de conversas e habilita a categoria de atendimento na interface administrativa.",
    monthlyPrice: 35,
    status: "disponivel",
  },
  {
    id: "exportacao",
    commercialLabel: "Exportação",
    technicalName: "Banco de dados externo",
    description:
      "Libera exportação de produtos para uma base externa da empresa.",
    monthlyPrice: 35,
    status: "disponivel",
  },
  {
    id: "financeiro",
    commercialLabel: "Financeiro",
    technicalName: "Módulo Financeiro",
    description:
      "Relaciona-se a títulos, parcelas, baixas, estornos, liberações financeiras de pedidos e sugestões de bloqueio de clientes.",
    monthlyPrice: 35,
    status: "em-desenvolvimento",
  },
  {
    id: "ifood",
    commercialLabel: "Integração iFood",
    technicalName: "Integração iFood",
    description:
      "Relaciona-se ao recebimento de pedidos e à sincronização de catálogo com o iFood.",
    monthlyPrice: 35,
    status: "em-desenvolvimento",
  },
];

export const ESHOP_BASE_INCLUDED = [
  "Vitrine",
  "Pedidos",
  "Catálogo",
  "Separação",
  "Conferência",
  "Entregas",
  "Logística",
  "Relatórios",
  "Mural",
  "Chat interno",
  "Configurações",
] as const;

export const ESHOP_OPERATIONAL_PARAMS = [
  {
    name: "Separação ativa",
    detail: "Ativa ou desativa a etapa dedicada de separação de itens no fluxo operacional.",
  },
  {
    name: "Conferência ativa",
    detail: "Define se os pedidos passam por conferência antes da liberação para entrega.",
  },
  {
    name: "Utilização de rotas",
    detail: "Habilita o agrupamento e a organização de entregas por rotas configuradas.",
  },
  {
    name: "Utilização de peso",
    detail: "Considera peso dos produtos na operação e nos parâmetros logísticos.",
  },
  {
    name: "Entrega terceirizada",
    detail: "Adapta o fluxo de expedição para operações que utilizam terceiros na entrega.",
  },
  {
    name: "Frete ativo",
    detail: "Controla o cálculo e a exibição de frete na loja conforme regras da empresa.",
  },
] as const;

export const ESHOP_TARGET_AUDIENCE = [
  {
    title: "Distribuidoras e revendas",
    description:
      "Operações que recebem pedidos recorrentes e precisam organizar catálogo, separação, conferência e rotas de entrega local.",
  },
  {
    title: "Empórios de produtos naturais",
    description:
      "Negócios com variedade de itens, promoções e atendimento próximo que desejam unir loja online e controle operacional.",
  },
  {
    title: "Lojas de produtos embalados",
    description:
      "Comércios que precisam padronizar pedidos, estoque, retirada e entregas sem depender de planilhas isoladas.",
  },
  {
    title: "Negócios de artesanato em pequena escala",
    description:
      "Empresas que buscam vitrine própria com identidade visual configurável e fluxo claro do pedido até a entrega.",
  },
] as const;

export const ESHOP_TENANT_SETTINGS = [
  "Slug",
  "Domínio próprio",
  "Identidade visual",
  "Cores e fontes",
  "Design e banners",
  "Módulos contratados",
  "Configurações operacionais",
] as const;

export const ESHOP_ORDER_PIPELINE = [
  "Pendente",
  "Produção",
  "Separação",
  "Conferência",
  "Pronto",
  "Entrega",
  "Entregue / Devolvido",
] as const;

export interface FeatureGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: string[];
  note?: string;
}

export const ESHOP_FEATURE_GROUPS: FeatureGroup[] = [
  {
    id: "vitrine",
    index: "01",
    title: "Vitrine e e-commerce",
    subtitle: "Cada empresa opera sua loja pública individual com identidade visual própria.",
    items: [
      "Loja pública individual por empresa",
      "Identidade visual configurável (cores, fontes, design, banners e menu)",
      "Catálogo de produtos, departamentos, categorias e marcas",
      "Promoções, preços promocionais e controle de estoque",
      "Carrinho e checkout com ou sem cadastro",
      "Cupons de desconto",
      "Frete por faixa de quilometragem ou região e frete de ida e volta",
      "Opção de retirada no local",
      "Pagamento por cartão via integração Mercado Pago (quando contratada)",
      "Página de links e redirecionamentos curtos",
      "Política de privacidade e consentimento LGPD",
    ],
  },
  {
    id: "comercial",
    index: "02",
    title: "Gestão comercial e atendimento",
    subtitle: "Centralização de pedidos, relacionamento com clientes e fluxos comerciais.",
    items: [
      "Gestão centralizada de pedidos",
      "Cadastro e histórico de clientes e contatos",
      "Histórico completo de atendimento",
      "Integração WhatsApp e chat integrado (quando contratado o módulo Atendimento)",
      "Automações e bots modulares",
      "Fluxos de gatilho, reação e ação",
      "Prospecção por Google Maps",
      "Gestão de cupons promocionais",
    ],
  },
  {
    id: "logistica",
    index: "03",
    title: "Operação e logística",
    subtitle: "Do recebimento do pedido até a entrega final ou devolução, com rastreabilidade.",
    items: [
      "Separação e conferência de produtos",
      "Expedição e impressão de etiquetas",
      "Gestão de entregas, rotas e veículos",
      "Rastreamento das etapas de entrega",
      "Transferências entre matriz e filiais",
    ],
  },
  {
    id: "administracao",
    index: "04",
    title: "Administração e governança",
    subtitle: "Controle granular de permissões, unidades, comunicação interna e indicadores.",
    items: [
      "Usuários, setores, perfis e matriz de permissões",
      "Hierarquia matriz/filial e usuários multiempresa",
      "Configurações de identidade visual e de impressão",
      "Configurações de SMTP, frete e parâmetros operacionais",
      "Dashboard, indicadores e relatórios operacionais",
      "Mural de avisos, enquetes e chat interno da equipe",
    ],
    note: "Funcionalidades ligadas ao módulo Financeiro (títulos, parcelas, baixas, estornos e liberações financeiras) estão atualmente em desenvolvimento e não integram o pacote disponível hoje.",
  },
];

export const ESHOP_FAQ = [
  {
    question: "O Focus E-shop é apenas um criador de lojas virtuais?",
    answer:
      "Não. Além da vitrine pública com identidade própria da sua empresa, o Focus E-shop conecta pedidos, atendimento, estoque, separação, conferência, expedição, entregas e administração em uma mesma plataforma.",
  },
  {
    question: "Como funciona a cobrança de mensalidade e implementação?",
    answer:
      "A mensalidade parte de R$ 120,00/mês no plano base. Cada módulo adicional contratado acrescenta R$ 35,00/mês. Além da mensalidade, existe uma taxa única de implementação, calculada individualmente conforme complexidade da operação, configurações, personalizações e necessidades de implantação.",
  },
  {
    question: "Quais recursos já estão inclusos no plano base de R$ 120,00/mês?",
    answer:
      "Vitrine, pedidos, catálogo, separação, conferência, entregas, logística, relatórios, mural, chat interno e configurações já fazem parte do produto base, sem cobrança adicional por módulo.",
  },
  {
    question: "Quais módulos adicionais podem ser contratados hoje?",
    answer:
      "Atualmente estão disponíveis para contratação os módulos Pagamentos (Integração Mercado Pago), Atendimento (Integração WhatsApp) e Exportação (Banco de dados externo), cada um por R$ 35,00/mês. Os módulos Financeiro e Integração iFood encontram-se em desenvolvimento e não estão disponíveis no momento.",
  },
  {
    question: "Minha empresa consegue ativar ou desativar módulos diretamente no painel?",
    answer:
      "Não. Os módulos são licenças administradas pela Focus Solutions. A ativação e a desativação são realizadas exclusivamente pela nossa equipe administrativa, e o ambiente da loja consulta essas permissões automaticamente.",
  },
  {
    question: "Configurações como separação ativa, conferência e rotas são cobradas à parte?",
    answer:
      "Não. Separação ativa, conferência ativa, utilização de rotas, utilização de peso, entrega terceirizada e frete ativo são parâmetros operacionais do sistema base para adequar a plataforma ao funcionamento da sua empresa.",
  },
];
