import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { color, colorValue, cssVar, hues, textStyles, themes } from "../src/index.js";

const dist = join(import.meta.dirname, "../dist");
const tokensCss = readFileSync(join(dist, "tokens.css"), "utf8");
const typographyCss = readFileSync(join(dist, "typography.css"), "utf8");

/** WCAG relative-luminance contrast ratio between two #rrggbb colours. */
function contrast(a: string, b: string): number {
  const lum = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    }) as [number, number, number];
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

describe("colour", () => {
  it("resolves every alias to a hex value in every theme", () => {
    for (const theme of themes)
      for (const value of Object.values(color[theme])) expect(value).toMatch(/^#[0-9a-f]{6}$/i);
  });

  it("orders hues by category slot", () => {
    expect(hues).toEqual(["blue", "yellow", "purple", "green", "teal", "lime", "orange", "red"]);
  });

  it("gives every hue a soft, ink and edge variant", () => {
    for (const hue of hues)
      for (const suffix of ["", "-soft", "-ink", "-edge"]) expect(color.light).toHaveProperty(`${hue}${suffix}`);
  });

  it("keeps yellow-edge darker than the fill in light, equal in dark", () => {
    expect(colorValue("yellow-edge", "light")).not.toBe(colorValue("yellow", "light"));
    expect(colorValue("yellow-edge", "dark")).toBe(colorValue("yellow", "dark"));
  });

  it.each(themes)("meets the contrast the README promises (%s)", (theme) => {
    const c = color[theme];
    const grounds = [c.surface, c["surface-raised"], c["surface-sunken"]];
    for (const ground of grounds) {
      expect(contrast(c.ink, ground)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(c["ink-muted"], ground)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(c["line-strong"], ground)).toBeGreaterThanOrEqual(3);
    }
    for (const hue of hues) {
      expect(contrast(c["on-fill"], c[hue])).toBeGreaterThanOrEqual(4.5);
      for (const ground of [c.surface, c["surface-raised"], c[`${hue}-soft`]])
        expect(contrast(c[`${hue}-ink`], ground)).toBeGreaterThanOrEqual(4.5);
      for (const ground of [c.surface, c["surface-raised"]])
        expect(contrast(c[`${hue}-edge`], ground)).toBeGreaterThanOrEqual(3);
    }
  });
});

describe("tokens.css", () => {
  it("declares light on :root and dark under [data-theme]", () => {
    expect(tokensCss).toContain(':root,\n[data-theme="light"] {');
    expect(tokensCss).toContain('[data-theme="dark"] {');
    expect(tokensCss).toContain("--surface: #f8f9fb;");
    expect(tokensCss).toContain("--surface: #121314;");
  });

  it("keeps aliases as var() references so they follow the theme", () => {
    expect(tokensCss).toContain("--cat-1: var(--blue);");
    expect(tokensCss).toContain("--yellow-edge: #a68320;");
    expect(tokensCss).toContain("--yellow-edge: var(--yellow);");
  });

  it("declares non-colour tokens once", () => {
    expect(tokensCss.match(/--space-4: 16px;/g)).toHaveLength(1);
    expect(tokensCss).toContain("--font-mono:");
  });

  it("matches cssVar()", () => {
    expect(cssVar("surface-raised")).toBe("var(--surface-raised)");
  });
});

describe("typography.css", () => {
  it("has a class for every text style", () => {
    for (const name of Object.keys(textStyles)) expect(typographyCss).toContain(`.${name} {`);
  });
});
