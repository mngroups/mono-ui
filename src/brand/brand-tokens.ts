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
/**
 * WCAG AA for controls and large text. White on a fill only has to reach this: on orange or red
 * the ratio favours dark ink, but people read white better there. The default teal sits at 3.5.
 */
const MIN_WHITE_ON_FILL = 3;
/**
 * Fills (buttons, progress bars, the active tab's line) need to stand out from the surface, or a
 * navy brand vanishes in dark mode. Low enough that a yellow stays the brand's own yellow.
 */
const MIN_FILL_CONTRAST: Record<ThemeMode, number> = { light: 1.25, dark: 2 };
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

const toHex = (rgb: number[]) =>
  `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;

/** `share` of `color` over `base`. */
function mix(color: string, base: string, share: number): string {
  const b = parse(base);
  return toHex(parse(color).map((v, i) => v * share + (b[i] as number) * (1 - share)));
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

/** White on every fill that can carry it; dark ink only on light ones such as yellow. */
function textOn(fill: string): string {
  return contrast("#ffffff", fill) >= MIN_WHITE_ON_FILL ? "#ffffff" : "#0f172a";
}

/**
 * `color` moved `amount` (0 to 1) toward black or white. Lightening brightens the colour itself
 * before it adds white, so a navy turns blue instead of grey.
 */
function shift(color: string, mode: ThemeMode, amount: number): string {
  if (mode === "light") return mix("#000000", color, amount);
  const rgb = parse(color);
  const peak = Math.max(...rgb);
  const vivid = peak === 0 ? color : toHex(rgb.map((v) => (v * 255) / peak));
  return amount <= 0.5 ? mix(vivid, color, amount * 2) : mix("#ffffff", vivid, amount * 2 - 1);
}

/** The colour shifted only as far as it takes to reach `min` contrast on every surface. */
function reach(color: string, surfaces: string[], mode: ThemeMode, min: number): string {
  let result = color;
  for (let amount = 0.02; surfaces.some((s) => contrast(result, s) < min); amount += 0.02) {
    result = shift(color, mode, Math.min(amount, 1));
  }
  return result;
}

/**
 * An organization's colours from its one hero colour. Fills use the colour as given, unless it
 * would disappear into the page (white in light mode, navy in dark mode). Coloured text is darkened (light mode) or lightened (dark mode) until it reaches 4.5:1.
 * Throws on anything but `#rrggbb`.
 */
export function brandTokens(heroColor: string, mode: ThemeMode): BrandTokens {
  const hero = heroColor.toLowerCase();
  if (!HEX.test(hero)) throw new TypeError("heroColor must be #rrggbb");

  const surfaces = SURFACES[mode];
  const fill = reach(hero, surfaces, mode, MIN_FILL_CONTRAST[mode]);
  const accent = mix(fill, surfaces[0] as string, ACCENT_TINT[mode]);
  const tints = surfaces.map((s) => mix(fill, s, MAX_TINT));
  const text = reach(hero, [...surfaces, ...tints, accent], mode, MIN_CONTRAST);
  return {
    "--primary": fill,
    "--primary-foreground": textOn(fill),
    "--primary-text": text,
    "--primary-strong": text,
    "--accent": accent,
    "--accent-foreground": text,
    "--ring": text,
    "--sidebar-ring": text,
  };
}
