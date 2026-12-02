import { defineConfig } from "astro/config";
import { bio } from "./src/config/bio.ts";

// A URL pública vem de src/config/bio.ts (publicUrl). Pode ser sobrescrita no build:
//   PUBLIC_SITE_URL=https://exemplo.com.br npm run build
const site = process.env.PUBLIC_SITE_URL || bio.publicUrl || undefined;

export default defineConfig({
  site,
  output: "static",
  trailingSlash: "ignore",
  build: { inlineStylesheets: "always" },
  compressHTML: true,
  devToolbar: { enabled: false },
});
