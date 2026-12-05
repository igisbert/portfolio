import type { Locale } from "@/i18n/locales";

// Single source of truth for the contact actions. The footer bento and the
// hero socials both render these, so a value only ever changes here.
//
// Nothing here is translatable: labels live in src/i18n/dict.ts.

/** Copied to the clipboard by the `email` action. */
export const SOCIAL_EMAIL = "tu-correo@gmail.com";

/**
 * Profile URLs behind the GitHub and LinkedIn buttons (hero + footer bento).
 */
export const SOCIAL_GITHUB = "https://github.com/igisbert";
export const SOCIAL_LINKEDIN = "https://www.linkedin.com/in/inakigisbert/";

/**
 * One CV per language, served from /public. The files do not exist yet: the
 * placeholder is a 0 KB PDF so the download button does something.
 */
export const cvHref = (locale: Locale): string =>
  `/inaki_gisbert_cv_${locale}.pdf`;