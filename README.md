# Grupo IA Compliance — Links oficiais (link na bio)

Página estática em Astro + TypeScript, pensada para o link da bio do Instagram.

## Comandos

```bash
npm install        # primeira vez
npm run dev        # desenvolvimento em http://localhost:4321
npm run build      # checagem de tipos + build de produção
npm run preview    # serve a pasta dist/ localmente
npm test           # testes dos links (WhatsApp, cartões ocultos, fallbacks)
npm run brand      # regera logo circular, favicons e imagem de prévia
```

## Onde editar

**`src/config/bio.ts`** é o único arquivo a editar para textos, número do WhatsApp, URLs e redes.

- `hero` guarda os textos da capa. `headlineHighlight` aparece em dourado.
- Cada atalho tem um formato fixo: `diagnostico` vira o cartão amplo, `solucoes` e `site` formam o par de cartões, `avaliacao` vira a faixa com estrelas e `mapa` vira a ação compacta “Como chegar” no rodapé.
- Se um campo ficar `""`, o cartão correspondente some sozinho, a menos que tenha uma alternativa (veja abaixo).
- WhatsApp: use o número só com dígitos e com DDI (`5564...`). As mensagens são codificadas automaticamente.
- Diagnóstico sem página própria abre o WhatsApp com mensagem própria. Soluções sem página abre a seção local `#servicos`.
- Sem WhatsApp, o CTA usa a página de contato com a legenda “Veja nossos canais de atendimento”. Sem os dois, o CTA sai da página.
- `publicUrl` define a URL canônica e a imagem de prévia. Ela pode ser sobrescrita no build com `PUBLIC_SITE_URL=https://... npm run build`.
- Para usar outra arte circular oficial, salve-a em `src/assets/brand/logo-circular.png` (quadrada, 1024 px) e rode `node scripts/build-brand.mjs --keep-logo`.
- Para o retrato institucional opcional, coloque a foto em `src/assets/people/` e preencha `institutional` (`enabled: true`, `photo: "arquivo.jpg"`).

## Hospedagem

Depois de rodar `npm run build`, publique o conteúdo de **`dist/`** em qualquer hospedagem estática, como Vercel, Netlify, Cloudflare Pages ou cPanel.
