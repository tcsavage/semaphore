// Reads the design system's guideline text (copied verbatim into ../guidelines) for the docs pages.

import brandBook from "../guidelines/brand-book.md?raw";

const componentFiles = import.meta.glob<string>("../guidelines/components/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

/**
 * The guidelines were written for the design system's single-file bundle. Point the few
 * references to that bundle at the packages instead.
 */
const ADAPTATIONS: [string | RegExp, string][] = [
  ["`Semaphore.encode(i)`", "`encode(i)`"],
  ["`Semaphore.SYMBOLS`", "`SYMBOLS`"],
  ["(`components/bundle.css` imports them)", "(`@tcsavage/semaphore-tokens/fonts.css` imports them)"],
  [/`bundle\.css` loads/g, "`@tcsavage/semaphore-tokens/fonts.css` loads"],
  [", see the Diagram card", ""],
  ["(see Colour weights in the README)", "(see Colour weights under Foundations / Colour)"],
];

function adapt(md: string): string {
  return ADAPTATIONS.reduce((s, [from, to]) => s.replaceAll(from, to), md);
}

/** Drop a leading `# Title` line: the docs page already shows the title. */
function withoutTitle(md: string): string {
  return md.replace(/^# .*\n+/, "");
}

/** The opening paragraph of the brand book, before its first section. */
export const overview: string = adapt(brandBook.split(/\n## /)[0]!.trim());

/** One `## Heading` section of the brand book, without its heading. */
export function section(heading: string): string {
  const parts = brandBook.split(/\n## /);
  const found = parts.find((p) => p.startsWith(`${heading}\n`));
  if (!found) throw new Error(`Brand book has no section "${heading}"`);
  return adapt(found.slice(heading.length).trim());
}

/** Several brand book sections, each under its own heading. */
export function sections(...headings: string[]): string {
  return headings.map((h) => `## ${h}\n\n${section(h)}`).join("\n\n");
}

/** A component's guidelines from components/<name>.md. */
export function componentGuide(name: string): string {
  const md = componentFiles[`../guidelines/components/${name}.md`];
  if (md == null) throw new Error(`No guidelines for ${name}`);
  return adapt(withoutTitle(md)).trim();
}
