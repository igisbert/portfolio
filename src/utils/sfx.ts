// Sound-effect state and playback. The audio library is imported lazily on
// the first play so it never weighs on the initial page load.
import type { SoundDefinition } from "@web-kits/audio";

const KEY = "sfx";

export function isSfxOn(): boolean {
  return localStorage.getItem(KEY) !== "off";
}

export function setSfxOn(on: boolean): void {
  localStorage.setItem(KEY, on ? "on" : "off");
  document.documentElement.toggleAttribute("data-sfx-off", !on);
}

// UI sounds: soft, warm and tactile — a wooden tap and a muted knock.
// Filtered noise only (no oscillators). Shaping rules: gentle highs
// (nothing above ~3 kHz carries energy), slightly softer attacks so
// repeated plays don't fatigue, low gains, and resonant bandpasses so the
// filtered layers read as materials, not as synth.
// `as const` is deliberately absent: it would make the layer arrays
// readonly tuples, which do not satisfy `Layer[]`.
const SOUNDS = {
  // Soft wooden tap: a rounded mid "tok" over a low, muffled body. The
  // default sound for every UI action and every internal link.
  tick: {
    layers: [
      {
        source: { type: "noise", color: "pink" },
        filter: { type: "bandpass", frequency: 1600, resonance: 4 },
        envelope: { attack: 0.002, decay: 0.035 },
        gain: 0.22,
      },
      {
        source: { type: "noise", color: "brown" },
        filter: { type: "lowpass", frequency: 320 },
        envelope: { attack: 0.003, decay: 0.06 },
        gain: 0.28,
        delay: 0.003,
      },
    ],
  },
  // Muted knock: a rounded thud with a hint of resonance, like a finger
  // on a padded desk. Slightly longer decay than before so it feels soft.
  pop: {
    layers: [
      {
        source: { type: "noise", color: "brown" },
        filter: { type: "lowpass", frequency: 520, resonance: 2 },
        envelope: { attack: 0.004, decay: 0.09 },
        gain: 0.42,
      },
      {
        source: { type: "noise", color: "pink" },
        filter: { type: "bandpass", frequency: 240, resonance: 6 },
        envelope: { attack: 0.004, decay: 0.08 },
        gain: 0.2,
      },
    ],
  },
} satisfies Record<string, SoundDefinition>;

export type SfxName = keyof typeof SOUNDS;

// Compiled on first use: the definitions above are plain data until a play
// pulls the library in and turns each one into a play function.
let players: Partial<Record<SfxName, () => unknown>> | null = null;

async function getPlayers(): Promise<Partial<Record<SfxName, () => unknown>>> {
  if (players) return players;
  const { defineSound, ensureReady, setMasterVolume } = await import(
    "@web-kits/audio"
  );
  // Resumes the AudioContext. Must run inside a user gesture, which every
  // call site guarantees: all plays are triggered by clicks.
  await ensureReady();
  // Global loudness knob: one place to tame every sound, whatever the
  // per-sound gains say. Raise/lower this first when retuning volumes.
  setMasterVolume(0.9);
  players = Object.fromEntries(
    (Object.keys(SOUNDS) as SfxName[]).map(
      (name) => [name, defineSound(SOUNDS[name])] as const,
    ),
  ) as Partial<Record<SfxName, () => unknown>>;
  return players;
}

/**
 * Fire a sound effect. Never throws and never blocks: playback is
 * best-effort feedback, so any failure (unsupported context, blocked
 * autoplay) is swallowed — the UI action itself has already happened.
 */
export async function playSfx(name: SfxName): Promise<void> {
  try {
    if (!isSfxOn()) return;
    const play = (await getPlayers())[name];
    play?.();
  } catch {
    // Audio unavailable: stay silent.
  }
}

/**
 * Tick on every in-site link click: section anchors, the back link, the
 * language switch, card links — anything whose `origin` matches the page.
 * External links (GitHub, Astro, project sites) stay silent, and so do the
 * `data-placeholder` stubs, which are inert on purpose. `data-action` links
 * are excluded too: actions.ts already plays their own tick, so counting
 * them here would double the sound.
 *
 * The mobile-menu button is not a link but it is navigation, so it is
 * matched by class.
 *
 * Bound from ToggleSound because that component renders inside every
 * header, so its script runs on every page whatever the header. Delegated
 * on document with a dataset guard: the listener outlives ClientRouter
 * swaps, where the header nodes are re-created (same pattern as
 * initContactButtons).
 */
export function initNavSounds(): void {
  if (document.documentElement.dataset.navSoundsBound) return;
  document.documentElement.dataset.navSoundsBound = "true";
  document.addEventListener("click", (e) => {
    const el = e.target as HTMLElement | null;
    if (el?.closest?.("header .show-menu")) {
      void playSfx("tick");
      return;
    }
    const link = el?.closest?.("a[href]");
    if (!(link instanceof HTMLAnchorElement)) return;
    if (link.hasAttribute("data-placeholder")) return;
    if (link.hasAttribute("data-action")) return;
    if (link.origin !== location.origin) return;
    void playSfx("tick");
  });
}
