import { getRelativeLocaleUrl } from "astro:i18n";
import { isLocale, type Locale } from "./locales";

/**
 * Traduce la ruta actual a otro idioma: quita el prefijo de locale que
 * tenga y pone el de destino. `/en/projects/` → `/ca/projects/`.
 *
 * `getRelativeLocaleUrl` ya respeta `base`, `trailingSlash` y `build.format`
 * (con `build.format: "directory"` devuelve la ruta con slash final, que es
 * justo lo que emite el build). Por eso aquí solo hay que quitar el prefijo.
 *
 * No se usa `getLocaleByPath` de `astro:i18n`: compara el locale contra el
 * pathname entero en vez de contra un segmento, y lanza
 * `i18nNoLocaleFoundInPath` cuando no encuentra nada. Está pensado para
 * locale paths personalizados (`{ path: "french" }`), que no usamos.
 */
export function translatePath(pathname: string, destino: Locale): string {
  const [head, ...rest] = pathname.split("/").filter(Boolean);
  const base = isLocale(head)
    ? rest.join("/")
    : pathname.replace(/^\/+|\/+$/g, "");
  return getRelativeLocaleUrl(destino, base);
}