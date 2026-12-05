// Shared UI helpers: the button behaviour behind the socials (footer bento and
// hero row alike). No Astro, no contact DOM: pure functions.
import { SOCIAL_EMAIL } from "@/social";
import { playSfx } from "@/utils/sfx";

const restoreTimers = new WeakMap<Element, number>();
const pulseTimers = new WeakMap<Element, number>();

export function buzz(): void {
  if (
    "vibrate" in navigator &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    navigator.vibrate(80);
  }
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for non-secure contexts.
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
}

export function flashLabel(el: HTMLElement, text: string): void {
  if (el.dataset.labelOriginal === undefined) {
    el.dataset.labelOriginal = el.textContent ?? "";
  }
  const original = el.dataset.labelOriginal;
  el.textContent = text;
  window.clearTimeout(restoreTimers.get(el));
  restoreTimers.set(
    el,
    window.setTimeout(() => {
      if (el.isConnected) el.textContent = original;
    }, 2500),
  );
}

/**
 * Variante de `flashLabel` para botones que solo tienen icono: en vez de
 * reescribir un texto que no existe, ilumina el botón un momento.
 */
export function pulseClass(el: HTMLElement, cls: string, ms = 2500): void {
  el.classList.add(cls);
  window.clearTimeout(pulseTimers.get(el));
  pulseTimers.set(
    el,
    window.setTimeout(() => {
      if (el.isConnected) el.classList.remove(cls);
    }, ms),
  );
}

/**
 * Da la realimentación que corresponda al botón: si trae `data-label-flash`
 * reescribe su texto (bento), y si no, lo hace pulsar (botones de icono).
 */
function flashFeedback(el: HTMLElement): void {
  if (el.dataset.labelFlash) {
    flashLabel(el, el.dataset.labelFlash);
  } else {
    pulseClass(el, "is-flashing");
  }
}

/**
 * Botones de contacto (GitHub, LinkedIn, email, CV) en cualquier parte del
 * documento: antes solo existían en el footer y el selector estaba atado a
 * `.minibento`, así que los botones de la home no respondían.
 *
 * Delegado en `document` para sobrevivir a la navegación con ClientRouter,
 * con guard para no ligar el listener dos veces.
 *
 * `data-placeholder` marca los enlaces `href="#"` que aún no tienen URL real:
 * se neutralizan para que no hagan scroll al principio de la página.
 */
export function initContactButtons(): void {
  if (document.documentElement.dataset.contactBound) return;
  document.documentElement.dataset.contactBound = "true";
  document.addEventListener("click", async (e) => {
    const placeholder = (e.target as HTMLElement | null)?.closest?.(
      "[data-placeholder]",
    );
    if (placeholder) {
      e.preventDefault();
      return;
    }
    const btn = (e.target as HTMLElement | null)?.closest?.("[data-action]");
    if (!(btn instanceof HTMLElement)) return;
    if (btn.dataset.action === "email") {
      if (await copyText(SOCIAL_EMAIL)) {
        flashFeedback(btn);
        buzz();
        void playSfx("tick");
      }
    } else if (btn.dataset.action === "cv") {
      flashFeedback(btn);
      buzz();
      void playSfx("tick");
    }
  });
}
