import type { Locale } from "@/i18n/locales";

// Single source of truth for the contact links. The footer bento and the hero
// socials both render these, so a destination only ever changes here.
//
// Nothing here is translatable: labels live in src/i18n/dict.ts.

/** Copied to the clipboard by the `email` action. */
export const SOCIAL_EMAIL = "tu-correo@gmail.com";

/** `null` until there is a real destination to point at. */
export const SOCIAL_GITHUB: string | null = null;
export const SOCIAL_LINKEDIN: string | null = null;

/**
 * One CV per language, served from /public. The files do not exist yet: the
 * placeholder is a 0 KB PDF so the download button does something.
 */
export const cvHref = (locale: Locale): string =>
  `/inaki_gisbert_cv_${locale}.pdf`;

/**
 * Attributes for a contact link. Without a destination the link is marked as a
 * placeholder so the click is a no-op instead of scrolling to the top of the
 * page.
 */
export const linkAttrs = (
  href: string | null,
): { href: string } | { href: string; "data-placeholder": true } =>
  href ? { href } : { href: "#", "data-placeholder": true };