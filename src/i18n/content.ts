import { DEFAULT_LOCALE, type Locale } from "./locales";

/**
 * Textos de contenido: descripciones de proyectos y blurbs de herramientas.
 *
 * Separado de `dict.ts` a propósito. Allí vive el *chrome* (interfaz), que es
 * estable y está ya en los tres idiomas. Aquí vive el contenido, que se
 * reescribe mucho más a menudo, y así los dos no se mezclan ni en el fichero
 * ni en el diff.
 *
 * Sigue el mismo patrón que `dict.ts`: `es` define el conjunto de claves y
 * `ca`/`en` son parciales a propósito, de modo que una clave que falte cae al
 * español y avisa por consola en cada build.
 *
 * ---
 *
 * CÓMO SE USA
 *
 * 1. Referencia la clave desde el dato, no el texto. La clave sale de un slug
 *    que ya existe, así que no hay que añadir ningún campo al esquema:
 *
 *      src/data/projects.js   →  { name: "Machiverse",
 *                                   descriptionKey: "project.machiverse.description",
 *                                   image: "machiverse", … }
 *      src/data/tools.js      →  { id: "kali",
 *                                   blurbKey: "tool.kali.blurb", … }
 *
 *    El componente recibe `descriptionKey` / `blurbKey` y llama a `tContent()`.
 *
 * 2. Escribe el texto en `es`:
 *
 *      export const es = {
 *        "project.machiverse.description": "Lo que sea, en español.",
 *        "tool.kali.blurb": "Distro con todo el arsenal preinstalado.",
 *      } as const;
 *
 * 3. Cuando lo traduzcas, añádelo a `ca` y/o `en`. En cuanto la clave exista,
 *    `tContent()` deja de caer al español, y con ello desaparece el
 *    `lang="es"` que marcaba ese pasaje como pendiente.
 *
 * ESTE FICHERO AÚN NO SE USA
 *
 * Está vacío a propósito: 16 de las 22 descripciones de proyectos son
 * literalmente `"lorem"` y otras 6 son Lorem ipsum. Declarar 69 claves ahora
 * es declarar 69 claves que se reescriben enteras en cuanto haya los textos
 * de verdad. Se llena cuando exista el primer contenido real, y en ese momento
 * sí que se cablea (`descriptionKey` → `blurbKey` → `tContent()`).
 */

export const es = {
  // "project.machiverse.description": "…",
  // "tool.kali.blurb": "…",
} as const;

export type ContentKey = keyof typeof es;

export const ca: Partial<Record<ContentKey, string>> = {};

export const en: Partial<Record<ContentKey, string>> = {};

const DICTS: Record<Locale, Partial<Record<ContentKey, string>>> = { es, ca, en };

const warned = new Set<string>();

/**
 * Texto de contenido en el idioma pedido, con fallback al español (nunca
 * vacío) y un aviso por clave cuando cae, que es lo que delata lo que falta
 * por traducir.
 *
 * Es el gemelo de `t()` en `dict.ts`, con la diferencia de que el contenido
 * no lleva parámetros: los placeholders aquí no tienen sentido.
 */
export function tContent(locale: Locale, key: ContentKey): string {
  const value = DICTS[locale]?.[key];
  if (value !== undefined) return value;

  if (locale !== DEFAULT_LOCALE) {
    const token = `${locale}:${key}`;
    if (!warned.has(token)) {
      warned.add(token);
      console.warn(
        `[i18n] "${key}" no existe en "${locale}"; cae al español.`,
      );
    }
  }

  return es[key] ?? key;
}

/** Clave de la descripción de un proyecto, a partir del slug de `image`. */
export function projectDescriptionKey(image: string): ContentKey {
  return `project.${image}.description` as ContentKey;
}

/** Clave del blurb de una herramienta, a partir de su `id`. */
export function toolBlurbKey(id: string): ContentKey {
  return `tool.${id}.blurb` as ContentKey;
}