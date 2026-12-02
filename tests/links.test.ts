import { test } from "node:test";
import assert from "node:assert/strict";
import { bio, type BioConfig } from "../src/config/bio.ts";
import { activeSocials, needsServicesSection, resolveCards, resolveCta, whatsappLink } from "../src/lib/links.ts";

const clone = (): BioConfig => structuredClone(bio);

test("gera link wa.me com mensagem codificada", () => {
  const url = whatsappLink("+55 (64) 3430-3113", "Olá! Vim pelo Instagram & quero ajuda?");
  assert.equal(url, "https://wa.me/556434303113?text=Ol%C3%A1!%20Vim%20pelo%20Instagram%20%26%20quero%20ajuda%3F");
  assert.equal(decodeURIComponent(new URL(url).searchParams.get("text")!), "Olá! Vim pelo Instagram & quero ajuda?");
});

test("mensagens oficiais decodificam exatamente", () => {
  const cta = resolveCta(bio)!;
  assert.equal(new URL(cta.href).searchParams.get("text"), bio.messages.cta);
  const diag = resolveCards(bio).find((c) => c.id === "diagnostico")!;
  assert.equal(new URL(diag.href).searchParams.get("text"), bio.messages.diagnostic);
});

test("número inválido ou vazio não gera link", () => {
  assert.equal(whatsappLink("", "x"), "");
  assert.equal(whatsappLink("123", "x"), "");
});

test("sem WhatsApp, CTA usa página de contato com legenda alternativa", () => {
  const c = clone();
  c.contact.whatsappNumber = "";
  const cta = resolveCta(c)!;
  assert.equal(cta.href, c.contact.contactPageUrl);
  assert.equal(cta.caption, "Veja nossos canais de atendimento");
});

test("sem WhatsApp e sem contato, CTA some", () => {
  const c = clone();
  c.contact.whatsappNumber = "";
  c.contact.contactPageUrl = "";
  assert.equal(resolveCta(c), null);
});

test("cartões sem destino somem e a ordem é mantida", () => {
  const c = clone();
  c.destinations.mapsUrl = "";
  c.destinations.reviewUrl = "";
  const ids = resolveCards(c).map((x) => x.id);
  assert.deepEqual(ids, ["diagnostico", "solucoes", "site"]);
});

test("diagnóstico sem página e sem WhatsApp some", () => {
  const c = clone();
  c.contact.whatsappNumber = "";
  c.destinations.diagnosticUrl = "";
  assert.ok(!resolveCards(c).some((x) => x.id === "diagnostico"));
});

test("soluções sem página usa a seção local", () => {
  const c = clone();
  c.destinations.solutionsUrl = "";
  const cards = resolveCards(c);
  assert.equal(cards.find((x) => x.id === "solucoes")!.href, "#servicos");
  assert.ok(needsServicesSection(cards));
});

test("URLs malformadas são ignoradas", () => {
  const c = clone();
  c.destinations.siteUrl = "javascript:alert(1)";
  c.destinations.mapsUrl = "www.sem-protocolo.com";
  const ids = resolveCards(c).map((x) => x.id);
  assert.ok(!ids.includes("site"));
  assert.ok(!ids.includes("mapa"));
});

test("redes sem URL não aparecem", () => {
  assert.deepEqual(activeSocials(bio).map((s) => s.label), ["Instagram"]);
});
