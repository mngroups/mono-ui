import { describe, expect, it } from "vitest";
import { brandTokens, contrast, type ThemeMode } from "../brand-tokens.js";

const steps = ["00", "33", "66", "99", "cc", "ff"];
const COLORS = [
  ...steps.flatMap((r) => steps.flatMap((g) => steps.map((b) => `#${r}${g}${b}`))),
  // The default brand, the dark card itself, mid greys, and common brand colours.
  ...["#0097b2", "#252d38", "#767676", "#808080", "#e11d48", "#ffd400", "#0b1f4b", "#f97316"],
];

/** The card, page and muted surfaces of `styles.css`. */
const SURFACES: Record<ThemeMode, string[]> = {
  light: ["#ffffff", "#f8fafc", "#f1f5f9"],
  dark: ["#252d38", "#1e252e", "#2c3540"],
};

const over = (color: string, base: string, alpha: number) =>
  `#${[1, 3, 5]
    .map((i) => {
      const [a, b] = [color, base].map((c) => Number.parseInt(c.slice(i, i + 2), 16)) as [
        number,
        number,
      ];
      return Math.round(a * alpha + b * (1 - alpha))
        .toString(16)
        .padStart(2, "0");
    })
    .join("")}`;

describe("brandTokens", () => {
  it.each(["light", "dark"] as const)("keeps every text readable in %s mode", (mode) => {
    const failures: string[] = [];
    for (const color of COLORS) {
      const t = brandTokens(color, mode);
      const pairs: [string, string][] = [
        [t["--accent-foreground"], t["--accent"]],
        // Colored text on each surface, plain and tinted as `bg-primary/5` to `bg-primary/15`.
        ...SURFACES[mode].flatMap((s) =>
          [0, 0.05, 0.1, 0.15].map((a): [string, string] => [
            t["--primary-text"],
            over(t["--primary"], s, a),
          ])
        ),
      ];
      const ink = t["--primary-foreground"];
      // White needs 3:1 on a fill; dark ink is only chosen where it reads far better.
      if (contrast(ink, t["--primary"]) < (ink === "#ffffff" ? 3 : 4.5)) {
        failures.push(`${color}: ${ink} on its fill`);
      }
      for (const [text, on] of pairs) {
        if (contrast(text, on) < 4.5) failures.push(`${color}: ${text} on ${on}`);
      }
    }
    expect(failures).toEqual([]);
  });

  it("fills with the exact colour, and leaves a readable one alone as text", () => {
    expect(brandTokens("#ffd400", "light")["--primary"]).toBe("#ffd400");
    expect(brandTokens("#0B1F4B", "light")).toMatchObject({
      "--primary": "#0b1f4b",
      "--primary-text": "#0b1f4b",
      "--primary-foreground": "#ffffff",
    });
  });

  it("keeps fills visible when the colour would disappear into the page", () => {
    for (const color of COLORS) {
      for (const s of SURFACES.dark) {
        expect(contrast(brandTokens(color, "dark")["--primary"], s)).toBeGreaterThanOrEqual(2);
      }
    }
    expect(brandTokens("#0b1f4b", "dark")["--primary"]).not.toBe("#0b1f4b");
    expect(brandTokens("#ffffff", "light")["--primary"]).not.toBe("#ffffff");
    expect(brandTokens("#e11d48", "dark")["--primary"]).toBe("#e11d48");
  });

  it.each([
    ["#e55325", "#ffffff"],
    ["#e11d48", "#ffffff"],
    ["#0097b2", "#ffffff"],
    ["#ffd400", "#0f172a"],
    ["#a3e635", "#0f172a"],
  ])("writes on a %s fill in %s", (hero, ink) => {
    expect(brandTokens(hero, "light")["--primary-foreground"]).toBe(ink);
    expect(brandTokens(hero, "dark")["--primary-foreground"]).toBe(ink);
  });

  it("refuses anything but #rrggbb, so it can never carry CSS", () => {
    for (const bad of ["red", "#fff", "#12345g", "#123456;}", ""]) {
      expect(() => brandTokens(bad, "light")).toThrow(TypeError);
    }
  });
});
