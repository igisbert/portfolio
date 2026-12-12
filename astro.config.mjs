import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://igisbert.dev",
  i18n: {
    defaultLocale: "es",
    locales: ["es", "ca", "en"],
    fallback: { ca: "es", en: "es" },
    routing: {
      prefixDefaultLocale: false,
      fallbackType: "rewrite",
    },
  },
  integrations: [
    sitemap({
      // `i18n.fallback` replica también la página de error, así que aparecen
      // /ca/404 y /en/404. Los hosts estáticos solo usan /404.html raíz: las
      // otras son páginas muertas y no deben indexarse.
      filter: (page) => !/\/404\/?$/.test(page),
    }),
  ],
});