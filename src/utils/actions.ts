// Shared UI helpers (footer bento today, Presentation CTA tomorrow).
// No Astro, no footer DOM: pure functions + one constant.
export const CONTACT_EMAIL = "hola@ejemplo.dev"; // placeholder until the real one lands

const restoreTimers = new WeakMap<Element, number>();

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
