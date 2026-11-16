import { color, fontFamily, hues, pattern, radius, shadow, spacing, stroke, textStyles, themes } from "./generated.js";

export * from "./generated.js";

export type Theme = (typeof themes)[number];
export type ColorToken = keyof (typeof color)["light"];
export type Hue = (typeof hues)[number];
export type SpacingToken = keyof typeof spacing;
export type RadiusToken = keyof typeof radius;
export type ShadowToken = keyof (typeof shadow)["light"];
export type StrokeToken = keyof typeof stroke;
export type PatternToken = keyof typeof pattern;
export type FontFamily = keyof typeof fontFamily;
export type TextStyle = keyof typeof textStyles;

/** Every name that tokens.css declares as a custom property. */
export type TokenName =
  | ColorToken
  | SpacingToken
  | RadiusToken
  | ShadowToken
  | StrokeToken
  | PatternToken
  | `font-${FontFamily}`;

/** `var(--name)`, for inline styles that must follow the active theme. */
export function cssVar(token: TokenName): `var(--${TokenName})` {
  return `var(--${token})`;
}

/** A colour's resolved value in a theme, for canvases, charts and other non-CSS output. */
export function colorValue(token: ColorToken, theme: Theme = "light"): string {
  return color[theme][token];
}
