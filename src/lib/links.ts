import type { BioConfig, CardText, IconName } from "../config/bio.ts";

/** Mantém só dígitos; retorna "" se o número não parecer internacional válido (10–15 dígitos). */
export function normalizePhone(raw: string): string {
  const digits = (raw ?? "").replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15 ? digits : "";
}

/** https://wa.me/<numero>?text=<mensagem-codificada> — ou "" se não houver número válido. */
export function whatsappLink(number: string, message: string): string {
  const phone = normalizePhone(number);
  if (!phone) return "";
  return message ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}` : `https://wa.me/${phone}`;
}

/** Aceita apenas http(s) absolutos ou âncoras locais (#...). */
export function isValidHref(href: string | undefined | null): href is string {
  if (!href) return false;
  const value = href.trim();
  if (value.startsWith("#") && value.length > 1) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export interface ResolvedCta {
  href: string;
  title: string;
  caption: string;
  kind: "whatsapp" | "contact";
}

export function resolveCta(cfg: BioConfig): ResolvedCta | null {
  const wa = whatsappLink(cfg.contact.whatsappNumber, cfg.messages.cta);
  if (wa) return { href: wa, title: cfg.cta.title, caption: cfg.cta.captionWhatsapp, kind: "whatsapp" };
  if (isValidHref(cfg.contact.contactPageUrl)) {
    return { href: cfg.contact.contactPageUrl, title: cfg.cta.title, caption: cfg.cta.captionContactPage, kind: "contact" };
  }
  return null;
}

export interface ResolvedCard extends CardText {
  href: string;
  external: boolean;
  /** Detalhe visual: estrelas de contorno no cartão de avaliação. */
  stars: boolean;
}

export const SERVICES_ANCHOR = "#servicos";

function cardHref(card: CardText, cfg: BioConfig): string {
  const d = cfg.destinations;
  switch (card.id) {
    case "diagnostico":
      return isValidHref(d.diagnosticUrl) ? d.diagnosticUrl : whatsappLink(cfg.contact.whatsappNumber, cfg.messages.diagnostic);
    case "solucoes":
      return isValidHref(d.solutionsUrl) ? d.solutionsUrl : SERVICES_ANCHOR;
    case "site":
      return isValidHref(d.siteUrl) ? d.siteUrl : "";
    case "avaliacao":
      return isValidHref(d.reviewUrl) ? d.reviewUrl : "";
    case "mapa":
      return isValidHref(d.mapsUrl) ? d.mapsUrl : "";
    default:
      return "";
  }
}

/** Cartões na ordem configurada, sem os que não têm destino válido. */
export function resolveCards(cfg: BioConfig): ResolvedCard[] {
  return cfg.cards
    .map((card) => {
      const href = cardHref(card, cfg);
      return { ...card, href, external: !href.startsWith("#"), stars: card.id === "avaliacao" };
    })
    .filter((card) => card.href !== "");
}

/** A seção local de serviços aparece quando algum cartão aponta para ela. */
export function needsServicesSection(cards: ResolvedCard[]): boolean {
  return cards.some((c) => c.href === SERVICES_ANCHOR);
}

export function activeSocials(cfg: BioConfig) {
  return cfg.socials.filter((s) => isValidHref(s.url));
}

export type { IconName };
