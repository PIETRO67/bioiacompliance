// Gera os ativos de marca a partir do símbolo oficial (src/assets/brand/simbolo-oficial.png).
// Uso: npm run brand
// A arte circular oficial está em src/assets/brand/logo-circular.png (recortada de logo-oficial-original.png).
// Rode com --keep-logo (npm run brand já faz isso) para não sobrescrevê-la.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const SRC = "src/assets/brand/simbolo-oficial.png";
const LOGO = "src/assets/brand/logo-circular.png";
const keepLogo = process.argv.includes("--keep-logo");

const GOLD = "#E5B84F";
const RED = "#BB1733";

/** Disco preto com anel dourado e filete vermelho, símbolo oficial ao centro. */
async function circularLogo(size) {
  const r = size / 2;
  const ring = Math.round(size * 0.018);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <defs>
      <radialGradient id="g" cx="50%" cy="38%" r="65%">
        <stop offset="0" stop-color="#1b1b1d"/><stop offset="1" stop-color="#050505"/>
      </radialGradient>
    </defs>
    <circle cx="${r}" cy="${r}" r="${r - ring / 2}" fill="url(#g)"/>
    <circle cx="${r}" cy="${r}" r="${r - ring / 2}" fill="none" stroke="${GOLD}" stroke-width="${ring}"/>
    <circle cx="${r}" cy="${r}" r="${r - ring * 2.6}" fill="none" stroke="${RED}" stroke-width="${Math.max(1, ring * 0.45)}" stroke-opacity=".9"/>
  </svg>`;
  const symbolW = Math.round(size * 0.6);
  const symbol = await sharp(SRC).resize({ width: symbolW }).toBuffer();
  const meta = await sharp(symbol).metadata();
  return sharp(Buffer.from(svg))
    .composite([{ input: symbol, left: Math.round((size - meta.width) / 2), top: Math.round((size - meta.height) / 2 - size * 0.015) }])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

await mkdir("public/brand", { recursive: true });

const master = keepLogo ? await sharp(LOGO).png().toBuffer() : await circularLogo(1024);
if (!keepLogo) await sharp(master).toFile(LOGO);

// Favicons
await sharp(master).resize(32, 32).png().toFile("public/favicon-32.png");
await sharp(master).resize(180, 180).flatten({ background: "#0A121C" }).png({ palette: true, quality: 90, compressionLevel: 9 }).toFile("public/apple-touch-icon.png");
await sharp(master).resize(192, 192).png({ palette: true, quality: 90, compressionLevel: 9 }).toFile("public/brand/icon-192.png");
await sharp(master).resize(512, 512).png({ palette: true, quality: 90, compressionLevel: 9 }).toFile("public/brand/icon-512.png");

// Imagem de compartilhamento 1200×630 (WhatsApp, Instagram, LinkedIn...)
const W = 1200, H = 630;
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="glow" cx="26%" cy="50%" r="55%">
      <stop offset="0" stop-color="#1f3550"/><stop offset="1" stop-color="#0A121C"/>
    </radialGradient>
    <linearGradient id="rule" x1="0" x2="1"><stop offset="0" stop-color="${GOLD}"/><stop offset="1" stop-color="${RED}"/></linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <polygon points="${W - 150},0 ${W},0 ${W},150" fill="${RED}"/>
  <text x="560" y="262" font-family="Manrope, Segoe UI, Arial, sans-serif" font-weight="800" font-size="62" fill="#F5F7FA">Grupo IA Compliance</text>
  <rect x="562" y="292" width="420" height="4" rx="2" fill="url(#rule)"/>
  <text x="560" y="350" font-family="Manrope, Segoe UI, Arial, sans-serif" font-weight="600" font-size="28" fill="#C9D2DC">Consultoria e Contabilidade</text>
  <text x="560" y="392" font-family="Manrope, Segoe UI, Arial, sans-serif" font-weight="600" font-size="28" fill="#C9D2DC">Gestão e Soluções Financeiras e Tecnológicas</text>
  <text x="560" y="462" font-family="Manrope, Segoe UI, Arial, sans-serif" font-weight="700" font-size="26" fill="${GOLD}">Nossa missão é o seu sucesso</text>
</svg>`;
const ogLogo = await sharp(master).resize(400, 400).toBuffer();
await sharp(Buffer.from(og))
  .composite([{ input: ogLogo, left: 110, top: 115 }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile("public/brand/og-image.jpg");

console.log("Ativos de marca gerados.");
