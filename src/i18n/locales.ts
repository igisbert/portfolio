export const DEFAULT_LOCALE = "es" as const;

export const LOCALES = ["es", "ca", "en"] as const;

export type Locale = (typeof LOCALES)[number];

/** Endonymo: el nombre de cada idioma se escribe en su propio idioma. */
export const LOCALE_LABELS: Record<Locale, string> = {
  es: "Español",
  ca: "Català",
  en: "English",
};

export function isLocale(value: string | undefined): value is Locale {
  return LOCALES.includes(value as Locale);
}

/**
 * Estrecha `Astro.currentLocale` al tipo `Locale`.
 *
 * Astro lo tipa como `string`, no como la unión de `i18n.locales`, porque su
 * definición no puede saber qué hay en la config del proyecto. Además no
 * Bastaría con `as Locale`: si la URL devolviera un locale fuera de la
 * configuración, se indexaría el dict con una clave inexistente y la página
 * mostraría el literal `"tools.foo"` en vez de caer al español.
 */
export function toLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

/** Los locales que llevan prefijo en la URL (`es` no lo lleva). */
export const PREFIXED_LOCALES = LOCALES.filter(
  (locale) => locale !== DEFAULT_LOCALE,
);