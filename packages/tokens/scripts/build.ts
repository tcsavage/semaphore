// Generates the tokens package's outputs from tokens.json, the single source of truth:
//   src/generated.ts      typed constants (aliases resolved), compiled by tsc afterwards
//   dist/tokens.css       custom properties: :root (light) and [data-theme="dark"]
//   dist/typography.css   text style classes (.display, .body, .metric-xl …)
//   dist/fonts.css        the Google Fonts import for the three families
//
// Run with: node scripts/build.ts  (Node ≥ 22.18 strips the types itself)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

type ThemedValue = string | Record<string, string>;

interface Token {
  name: string;
  value: ThemedValue;
  usage?: string;
}

interface TextStyle {
  name: string;
  fontSize: string;
  lineHeight: string;
  fontWeight: number | string;
  letterSpacing?: string;
  sample?: string;
  usage?: string;
}

interface Source {
  name: string;
  version: number;
  color: { themes: { id: string; name: string }[]; tokens: Token[] };
  type: {
    families: Record<string, string>;
    groups: { name: string; family: string; styles: TextStyle[] }[];
  };
  [family: string]: unknown;
}

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = JSON.parse(readFileSync(join(packageRoot, "tokens.json"), "utf8")) as Source;

const themes = source.color.themes.map((t) => t.id);
const [primaryTheme] = themes;
if (!primaryTheme) throw new Error("tokens.json: color.themes is empty");

const ALIAS = /^\{([A-Za-z0-9][A-Za-z0-9_.-]*)\}$/;

/** A token's raw value in one theme. A missing theme inherits the first theme's value. */
function rawValue(token: Token, theme: string): string {
  if (typeof token.value === "string") return token.value;
  const value = token.value[theme] ?? token.value[primaryTheme!];
  if (value == null) throw new Error(`Token ${token.name} has no value for theme ${theme}`);
  return value;
}

function aliasTarget(value: string): string | undefined {
  return ALIAS.exec(value)?.[1];
}

/* ---- tokens other than colour and type: spacing, radius, shadow, stroke, pattern ---- */

const familyNames = Object.keys(source).filter((k) => !["name", "version", "color", "type"].includes(k));
const families = familyNames.map((name) => ({
  name,
  tokens: (source[name] as { tokens: Token[] }).tokens,
}));

/* ---- colour: resolve aliases per theme ---- */

const colorByName = new Map(source.color.tokens.map((t) => [t.name, t]));

function resolveColor(name: string, theme: string, seen: string[] = []): string {
  if (seen.includes(name)) throw new Error(`Alias cycle: ${[...seen, name].join(" → ")}`);
  const token = colorByName.get(name);
  if (!token) throw new Error(`Alias to missing colour token {${name}} (via ${seen.join(" → ")})`);
  const value = rawValue(token, theme);
  const target = aliasTarget(value);
  return target ? resolveColor(target, theme, [...seen, name]) : value;
}

const resolvedColor: Record<string, Record<string, string>> = {};
const colorAliases: Record<string, Record<string, string>> = {};
for (const theme of themes) {
  resolvedColor[theme] = {};
  colorAliases[theme] = {};
  for (const token of source.color.tokens) {
    resolvedColor[theme]![token.name] = resolveColor(token.name, theme);
    const target = aliasTarget(rawValue(token, theme));
    if (target) colorAliases[theme]![token.name] = target;
  }
}

/* Category order comes from the cat-N tokens: cat-1 → blue, cat-2 → yellow, … */
const hues = source.color.tokens
  .filter((t) => /^cat-\d+$/.test(t.name))
  .sort((a, b) => Number(a.name.slice(4)) - Number(b.name.slice(4)))
  .map((t) => {
    const target = aliasTarget(rawValue(t, primaryTheme));
    if (!target) throw new Error(`${t.name} must alias a hue token`);
    return target;
  });

/* ---- duplicate-name check: every name is a CSS custom property ---- */

const allNames = [
  ...source.color.tokens.map((t) => t.name),
  ...families.flatMap((f) => f.tokens.map((t) => t.name)),
  ...Object.keys(source.type.families).map((f) => `font-${f}`),
];
const duplicates = allNames.filter((n, i) => allNames.indexOf(n) !== i);
if (duplicates.length) throw new Error(`Duplicate token names: ${duplicates.join(", ")}`);

/* ---- tokens.css ---- */

const isThemed = (t: Token) => typeof t.value !== "string";

function cssValue(value: string): string {
  const target = aliasTarget(value);
  return target ? `var(--${target})` : value;
}

function themeBlock(theme: string): string[] {
  const lines = [`  color-scheme: ${theme === "dark" ? "dark" : "light"};`];
  // Aliases stay var() references, re-declared in every theme block, so nested
  // [data-theme] subtrees resolve them against their own theme.
  for (const token of source.color.tokens) lines.push(`  --${token.name}: ${cssValue(rawValue(token, theme))};`);
  for (const family of families)
    for (const token of family.tokens.filter(isThemed)) lines.push(`  --${token.name}: ${cssValue(rawValue(token, theme))};`);
  return lines;
}

const staticLines: string[] = [];
for (const [family, stack] of Object.entries(source.type.families)) staticLines.push(`  --font-${family}: ${stack};`);
for (const family of families)
  for (const token of family.tokens.filter((t) => !isThemed(t))) staticLines.push(`  --${token.name}: ${token.value};`);

const header = `/* ${source.name} — generated from tokens.json. Do not edit. */`;
const css = [
  header,
  "",
  `:root,\n[data-theme="${primaryTheme}"] {`,
  ...themeBlock(primaryTheme),
  "}",
  "",
  ...themes.slice(1).flatMap((theme) => [`[data-theme="${theme}"] {`, ...themeBlock(theme), "}", ""]),
  ":root {",
  ...staticLines,
  "}",
  "",
].join("\n");

/* ---- typography.css ---- */

const textStyles: Record<string, TextStyle & { group: string; family: string }> = {};
for (const group of source.type.groups)
  for (const style of group.styles) textStyles[style.name] = { ...style, group: group.name, family: group.family };

const typographyCss = [
  header,
  ...Object.values(textStyles).map((s) =>
    [
      `.${s.name} {`,
      `  font-family: var(--font-${s.family});`,
      `  font-size: ${s.fontSize};`,
      `  line-height: ${s.lineHeight};`,
      `  font-weight: ${s.fontWeight};`,
      ...(s.letterSpacing ? [`  letter-spacing: ${s.letterSpacing};`] : []),
      "}",
    ].join("\n"),
  ),
  "/* Numbers are data: tabular, slashed-zero figures. */\n" +
    `${source.type.groups
      .filter((g) => g.name === "Data")
      .flatMap((g) => g.styles.map((s) => `.${s.name}`))
      .join(", ")} { font-variant-numeric: tabular-nums slashed-zero; }`,
].join("\n\n") + "\n";

/* ---- fonts.css ---- */

const fontsCss = `${header}

@import url("https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Mono:wght@400;500&family=Atkinson+Hyperlegible+Next:wght@400;600;700&family=Noto+Sans+Math&display=swap");
`;

/* ---- src/generated.ts ---- */

const json = (v: unknown) => JSON.stringify(v, null, 2);
const usage = Object.fromEntries(
  [...source.color.tokens, ...families.flatMap((f) => f.tokens)].map((t) => [t.name, t.usage ?? ""]),
);

function familyConst(family: { name: string; tokens: Token[] }): string {
  if (family.tokens.some(isThemed)) {
    const byTheme = Object.fromEntries(
      themes.map((theme) => [theme, Object.fromEntries(family.tokens.map((t) => [t.name, rawValue(t, theme)]))]),
    );
    return `/** ${family.name} tokens by theme. */\nexport const ${family.name} = ${json(byTheme)} as const;`;
  }
  const values = Object.fromEntries(family.tokens.map((t) => [t.name, t.value]));
  return `/** ${family.name} tokens. */\nexport const ${family.name} = ${json(values)} as const;`;
}

const ts = `// Generated from tokens.json by scripts/build.ts. Do not edit.

export const name = ${json(source.name)};
export const version = ${source.version};

/** Theme ids, primary first. Set one with data-theme on <html>. */
export const themes = ${json(themes)} as const;

/** Every colour token, aliases resolved, by theme. */
export const color = ${json(resolvedColor)} as const;

/** Colour tokens that alias another token, per theme (name → target). */
export const colorAliases = ${json(colorAliases)} as const;

/** The eight hues in category-slot order: hues[0] is cat-1. */
export type Hue = ${hues.map((h) => JSON.stringify(h)).join(" | ")};
export const hues = ${json(hues)} as const satisfies readonly Hue[];

/** CSS font stacks; also the custom properties --font-{name}. */
export const fontFamily = ${json(source.type.families)} as const;

/** Text styles by name; each is also a class in typography.css. */
export const textStyles = ${json(textStyles)} as const;

${families.map(familyConst).join("\n\n")}

/** What each token is for. */
export const usage = ${json(usage)} as const;
`;

/* ---- write ---- */

mkdirSync(join(packageRoot, "dist"), { recursive: true });
writeFileSync(join(packageRoot, "src/generated.ts"), ts);
writeFileSync(join(packageRoot, "dist/tokens.css"), css);
writeFileSync(join(packageRoot, "dist/typography.css"), typographyCss);
writeFileSync(join(packageRoot, "dist/fonts.css"), fontsCss);

console.log(
  `${source.name} tokens: ${source.color.tokens.length} colours × ${themes.length} themes, ` +
    `${families.reduce((n, f) => n + f.tokens.length, 0)} other tokens, ${Object.keys(textStyles).length} text styles`,
);
