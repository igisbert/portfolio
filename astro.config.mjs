import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  // Temporal hasta que se decida el dominio real: reservado por la IANA
  // para documentación, así que nunca puede ser un sitio real. Todo lo que
  // sale de aquí se hornea en el HTML durante el build, así que el dominio
  // bueno entra con un rebuild. No desplegar builds hechos con este.
  site: "https://example.com",
  // Explícito para que la forma de las URLs no dependa del default. Con
  // build.format "directory" todo lo que sale de aquí lleva barra igual.
  trailingSlash: "always",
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