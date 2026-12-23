import { defineConfig, envField, fontProviders } from "astro/config";
import { site } from "./src/config/site";

const font = (file, weight) => ({ src: [`./src/assets/fonts/${file}`], weight, style: "normal" });

export default defineConfig({
  site: site.url,
  trailingSlash: "always",
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Bricolage Grotesque",
      cssVariable: "--font-sans",
      fallbacks: ["Arial", "sans-serif"],
      options: { variants: [font("bricolage-grotesque-latin.woff2", "400 800")] },
    },
    {
      provider: fontProviders.local(),
      name: "IBM Plex Mono",
      cssVariable: "--font-mono",
      fallbacks: ["monospace"],
      options: {
        variants: [font("ibm-plex-mono-regular-latin.woff2", 400), font("ibm-plex-mono-semibold-latin.woff2", 600)],
      },
    },
  ],
  env: {
    // All optional: the site works without any of them. See the README.
    schema: {
      PUBLIC_FORM_ENDPOINT: envField.string({ context: "client", access: "public", optional: true }),
      PUBLIC_GOOGLE_TAG_ID: envField.string({ context: "client", access: "public", optional: true }),
      PUBLIC_GOOGLE_ADS_CONVERSION: envField.string({ context: "client", access: "public", optional: true }),
      PUBLIC_SHOW_DRAFTS: envField.boolean({ context: "client", access: "public", default: false }),
    },
  },
  vite: {
    server: { allowedHosts: true },
  },
});
