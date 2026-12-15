// No "use client": servers call this to render an organization's colours on <html>.

export type ThemeMode = "light" | "dark";

/** The CSS variables one hero colour decides; set them on `<html>` next to the `dark` class. */
export type BrandTokens = Record<
  | "--primary"
  | "--primary-foreground"
  | "--primary-text"
  | "--primary-strong"
  | "--accent"
  | "--accent-foreground"
  | "--ring"
  | "--sidebar-ring",
  string
>;

type Rgb = [number, number, number];

const HEX = /^#[0-9a-f]{6}$/;
/** WCAG AA for normal text. */
const MIN_CONTRAST = 4.5;
/** The strongest tint of the primary that components put coloured text on (`bg-primary/15`). */
const MAX_TINT = 0.15;

/** `--card`, `--background` and `--muted` of `styles.css`; keep them in step with it. */
const SURFACES: Record<ThemeMode, string[]> = {
  light: ["#ffffff", "#f8fafc", "#f1f5f9"],
  dark: ["#252d38", "#1e252e", "#2c3540"],
};
const ACCENT_TINT: Record<ThemeMode, number> = { light: 0.1, dark: 0.18 };

const parse = (hex: string) =>
  [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16)) as Rgb;

/** `share` of `color` over `base`. */
function mix(color: string, base: string, share: number): string {
  const b = parse(base);
  const mixed = parse(color).map((v, i) => Math.round(v * share + (b[i] as number) * (1 - share)));
  return `#${mixed.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

function luminance(hex: string): number {
  const [r, g, b] = parse(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as Rgb;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio of two `#rrggbb` colours (1 to 21). */
export function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** White when it is readable, else the dark ink; pure black for the few mid tones neither fits. */
function textOn(fill: string): string {
  return ["#ffffff", "#0f172a"].find((ink) => contrast(ink, fill) >= MIN_CONTRAST) ?? "#000000";
}

/** The hero colour moved toward `end` only as far as it takes to be readable on every surface. */
function readable(hero: string, surfaces: string[], end: string): string {
  let text = hero;
  for (let share = 0.96; surfaces.some((s) => contrast(text, s) < MIN_CONTRAST); share -= 0.04) {
    text = mix(hero, end, Math.max(share, 0));
  }
  return text;
}

/**
 * An organization's colours from its one hero colour. Fills use the colour exactly as given;
 * coloured text is darkened (light mode) or lightened (dark mode) until it reaches 4.5:1.
 * Throws on anything but `#rrggbb`.
 */
export function brandTokens(heroColor: string, mode: ThemeMode): BrandTokens {
  const hero = heroColor.toLowerCase();
  if (!HEX.test(hero)) throw new TypeError("heroColor must be #rrggbb");

  const surfaces = SURFACES[mode];
  const accent = mix(hero, surfaces[0] as string, ACCENT_TINT[mode]);
  const tints = surfaces.map((s) => mix(hero, s, MAX_TINT));
  const text = readable(
    hero,
    [...surfaces, ...tints, accent],
    mode === "dark" ? "#ffffff" : "#000000"
  );
  return {
    "--primary": hero,
    "--primary-foreground": textOn(hero),
    "--primary-text": text,
    "--primary-strong": text,
    "--accent": accent,
    "--accent-foreground": text,
    "--ring": text,
    "--sidebar-ring": text,
  };
}
