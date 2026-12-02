/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CONFIGURAÇÃO DA PÁGINA DE LINKS — Grupo IA Compliance
 *  Edite apenas este arquivo para trocar textos, ordem dos cartões e destinos.
 *
 *  Regras:
 *  • Deixe "" (string vazia) quando um dado oficial ainda não existir.
 *  • Cartões sem destino válido (e sem alternativa) somem da página sozinhos.
 *  • WhatsApp: número internacional só com dígitos (55 + DDD + número).
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type IconName =
  | "clipboard-check"
  | "briefcase"
  | "globe"
  | "star"
  | "map-pin"
  | "calculator"
  | "wallet"
  | "landmark"
  | "network";

export interface Contact {
  /** Número do WhatsApp com DDI e DDD, só dígitos. Ex.: "556434303113". */
  whatsappNumber: string;
  /** Página oficial de contato. Vira o CTA principal se não houver WhatsApp. */
  contactPageUrl: string;
}

export interface Destinations {
  /** Site institucional. */
  siteUrl: string;
  /** Página oficial de diagnóstico. Vazio → WhatsApp com mensagem própria. */
  diagnosticUrl: string;
  /** Página oficial de soluções. Vazio → seção local de serviços. */
  solutionsUrl: string;
  /** Link oficial de avaliação (ex.: Perfil da Empresa no Google). */
  reviewUrl: string;
  /** Link oficial do escritório no mapa (Google Maps "Compartilhar"). */
  mapsUrl: string;
}

export interface Social {
  label: string;
  /** Nome do ícone de marca (Simple Icons) disponível em src/lib/icons.ts. */
  icon: "instagram" | "whatsapp" | "linkedin" | "facebook" | "youtube";
  url: string;
}

export type CardId = "diagnostico" | "solucoes" | "site" | "avaliacao" | "mapa";

export interface CardText {
  id: CardId;
  title: string;
  subtitle: string;
  icon: IconName;
}

export interface Service {
  title: string;
  description: string;
  icon: IconName;
}

export interface BioConfig {
  /** URL pública final desta página (canônica e prévias). Ex.: "https://bio.iacompliance.net.br". */
  publicUrl: string;
  brand: {
    name: string;
    /** Descrição institucional curta (usada em prévias e na imagem de compartilhamento). */
    description: string;
    location: string;
    slogan: string;
    sloganEmoji: string;
    logoAlt: string;
  };
  /** Textos da capa. O destaque aparece em dourado na segunda linha do título. */
  hero: {
    headlineLead: string;
    headlineHighlight: string;
    description: string;
  };
  seo: {
    title: string;
    description: string;
    /** Caminho da imagem de prévia (em public/). */
    ogImage: string;
  };
  contact: Contact;
  destinations: Destinations;
  messages: {
    cta: string;
    diagnostic: string;
    services: string;
  };
  cta: {
    title: string;
    captionWhatsapp: string;
    captionContactPage: string;
  };
  /**
   * Textos e ícones dos atalhos. Cada id tem um formato próprio na página:
   * diagnostico → cartão amplo; solucoes + site → par de cartões;
   * avaliacao → faixa com estrelas; mapa → ação compacta no rodapé.
   */
  cards: CardText[];
  services: {
    heading: string;
    intro: string;
    items: Service[];
    whatsappLinkLabel: string;
  };
  /** Redes adicionais. Só aparecem as que tiverem URL confirmada. */
  socials: Social[];
  /** Cartão institucional opcional com retrato. Deixe enabled: false se não houver foto oficial. */
  institutional: {
    enabled: boolean;
    /** Arquivo em src/assets/ (ex.: "agmar.jpg"). */
    photo: string;
    name: string;
    role: string;
  };
}

export const bio: BioConfig = {
  // Domínio previsto para esta página. Enquanto o DNS não existir, mantenha;
  // basta publicar no endereço final para que canônica e prévias funcionem.
  publicUrl: "https://bio.iacompliance.net.br",

  brand: {
    name: "Grupo IA Compliance",
    description: "Consultoria e Contabilidade • Gestão e Soluções Financeiras e Tecnológicas",
    location: "Itumbiara, GO",
    slogan: "Nossa missão é o seu sucesso",
    sloganEmoji: "✨",
    logoAlt: "Logo do Grupo IA Compliance",
  },

  hero: {
    headlineLead: "Sua empresa pode crescer",
    headlineHighlight: "com segurança.",
    description: "Consultoria e contabilidade, gestão financeira e soluções tecnológicas.",
  },

  seo: {
    title: "Grupo IA Compliance | Links oficiais",
    description:
      "Atendimento, soluções e canais oficiais do Grupo IA Compliance — consultoria, contabilidade e gestão financeira em Itumbiara, GO.",
    ogImage: "/brand/og-image.jpg",
  },

  contact: {
    // Fonte: site oficial (www.iacompliance.net.br) e projeto de avaliação — (64) 3430-3113.
    whatsappNumber: "556434303113",
    contactPageUrl: "https://www.iacompliance.net.br/contato",
  },

  destinations: {
    siteUrl: "https://www.iacompliance.net.br",
    diagnosticUrl: "", // não existe página própria → usa WhatsApp
    solutionsUrl: "https://www.iacompliance.net.br/solucoes",
    // Página própria de avaliação do Grupo IA Compliance.
    reviewUrl: "https://avalia.iacompliance.net.br",
    // Perfil da Empresa no Google, que abre o escritório no Maps.
    // Confirme ou troque pelo link "Compartilhar" do Google Maps.
    // Endereço oficial: Rua Santa Rosa, Nº 77 — Sala 05 (Vapt Vupt), Itumbiara – GO.
    mapsUrl: "https://g.page/r/CZ6taTivpqwZEBM",
  },

  messages: {
    cta: "Olá! Vim pelo Instagram do Grupo IA Compliance e gostaria de falar com a equipe.",
    diagnostic:
      "Olá! Vim pelo Instagram do Grupo IA Compliance e gostaria de solicitar um diagnóstico para minha empresa.",
    services: "Olá! Vim pelo Instagram do Grupo IA Compliance e gostaria de conversar sobre os serviços.",
  },

  cta: {
    title: "Fale com nossa equipe",
    captionWhatsapp: "Atendimento pelo WhatsApp",
    captionContactPage: "Veja nossos canais de atendimento",
  },

  cards: [
    { id: "diagnostico", title: "Solicite um diagnóstico", subtitle: "Conte o que sua empresa precisa.", icon: "clipboard-check" },
    { id: "solucoes", title: "Nossas soluções", subtitle: "Contabilidade, gestão financeira e planejamento.", icon: "briefcase" },
    { id: "site", title: "Site oficial", subtitle: "Saiba mais sobre o Grupo IA Compliance.", icon: "globe" },
    { id: "avaliacao", title: "Avalie nosso atendimento", subtitle: "Sua avaliação é importante para nós.", icon: "star" },
    { id: "mapa", title: "Como chegar", subtitle: "Escritório em Itumbiara, GO.", icon: "map-pin" },
  ],

  services: {
    heading: "Nossos serviços",
    intro: "Soluções para empresas que querem crescer com segurança.",
    items: [
      { title: "Contabilidade consultiva e fiscal", description: "Rotina contábil e fiscal em dia, com leitura estratégica dos números.", icon: "calculator" },
      { title: "BPO financeiro", description: "Contas, conciliações e relatórios conduzidos pela nossa equipe.", icon: "wallet" },
      { title: "Planejamento tributário e Reforma Tributária", description: "Menos carga dentro da lei e preparo para as novas regras.", icon: "landmark" },
      { title: "Planejamento societário e sucessório", description: "Estrutura societária, proteção patrimonial e continuidade.", icon: "network" },
    ],
    whatsappLinkLabel: "Conversar sobre os serviços",
  },

  socials: [
    { label: "Instagram", icon: "instagram", url: "https://www.instagram.com/ia_compliance/" },
    { label: "LinkedIn", icon: "linkedin", url: "" },
    { label: "Facebook", icon: "facebook", url: "" },
    { label: "YouTube", icon: "youtube", url: "" },
  ],

  institutional: {
    enabled: false,
    photo: "",
    name: "Agmar Alves Hilario",
    role: "Fundador do Grupo IA Compliance",
  },
};
