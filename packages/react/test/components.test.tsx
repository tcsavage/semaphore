import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  Bars,
  Button,
  Card,
  ChangeList,
  DiffHunk,
  Disclosure,
  Glyph,
  HazardBanner,
  Legend,
  List,
  Mark,
  Menu,
  Meter,
  Sparkline,
  Stat,
  Status,
  Symbol,
  Tag,
  Underline,
} from "../src/index.js";

const html = (el: ReactElement) => renderToStaticMarkup(el);

describe("components render", () => {
  it("Symbol: status shapes carry a glyph; titles are announced", () => {
    const out = html(<Symbol name="warn" title="Warning" />);
    expect(out).toContain('role="img"');
    expect(out).toContain('aria-label="Warning"');
    expect(out.match(/<path/g)).toHaveLength(2);
    expect(html(<Symbol name="circle" />)).toContain('aria-hidden="true"');
  });

  it("Glyph: change kinds use the minus sign and a spoken word", () => {
    const out = html(<Glyph change="remove" hue="yellow" />);
    expect(out).toContain("−");
    expect(out).toContain('aria-label="removed"');
    expect(out).toContain("--h-ink:var(--yellow-ink)");
  });

  it("Glyph: underline weight falls back to text", () => {
    expect(html(<Glyph char="λ" weight="underline" title="function" />)).toContain("sm-w-text");
  });

  it("Mark: hue × pattern with an edge outline", () => {
    const out = html(<Mark hue="yellow" pattern="dots" />);
    expect(out).toContain("sm-pat-dots");
    expect(out).toContain("var(--yellow-edge)");
  });

  it("Legend: encodes unhued items by position", () => {
    const out = html(<Legend items={[{ label: "api" }, { label: "worker" }]} />);
    expect(out).toContain("var(--blue)");
    expect(out).toContain("var(--yellow)");
  });

  it("Tag: fill by default, neutral without a hue", () => {
    expect(html(<Tag hue="green">Home</Tag>)).toContain("sm-w-fill");
    expect(html(<Tag>v1.2</Tag>)).toContain("sm-neutral");
  });

  it("Status: hazards never drop below outline and keep the striped tab", () => {
    const out = html(<Status level="danger" weight="text" />);
    expect(out).toContain("sm-status-hazard");
    expect(out).toContain("sm-w-outline");
    expect(out).toContain("Danger");
    expect(html(<Status level="ok" weight="underline" />)).toContain("sm-w-outline");
  });

  it("HazardBanner: danger is an alert, warn a status", () => {
    expect(html(<HazardBanner level="danger" title="Search is down" />)).toContain('role="alert"');
    expect(html(<HazardBanner level="warn" title="Queue is backing up" />)).toContain('role="status"');
  });

  it("Stat: delta is neutral with an arrow", () => {
    const out = html(<Stat label="P95 latency" value="312" unit="ms" delta={-4} deltaUnit=" ms" status="ok" />);
    expect(out).toContain("▼");
    expect(out).toContain("-4 ms");
    expect(out).toContain("sm-status-ok");
  });

  it("Bars: scales to the max and keeps explicit hues", () => {
    const out = html(
      <Bars
        data={[
          { label: "a", value: 50 },
          { label: "b", value: 100, hue: "teal" },
        ]}
      />,
    );
    expect(out).toContain("width:50%");
    expect(out).toContain("var(--teal)");
  });

  it("Button: danger carries the octagon; type defaults to button", () => {
    const out = html(<Button variant="danger">Drain node</Button>);
    expect(out).toContain('type="button"');
    expect(out).toContain("sm-btn-danger");
    expect(out).toContain("var(--red)");
  });

  it("ChangeList and DiffHunk render glyphs, not red/green", () => {
    const list = html(<ChangeList items={[{ path: "a.ts", change: "add", hue: "blue", added: 3 }]} />);
    expect(list).toContain("sm-change-add");
    expect(list).not.toContain("var(--green");
    const hunk = html(
      <DiffHunk
        hue="purple"
        lines={[
          { change: "add", new: 1, text: "x" },
          { change: "remove", old: 1, text: "y" },
          { old: 2, new: 2, text: "z" },
        ]}
      />,
    );
    expect(hunk).toContain("var(--purple-soft)");
    expect(hunk).toContain("sm-hunk-context");
  });

  it("Meter: clamps and exposes meter semantics", () => {
    const out = html(<Meter label="Progress" value={140} />);
    expect(out).toContain('role="meter"');
    expect(out).toContain('aria-valuenow="100"');
    expect(out).toContain("100%");
  });

  it("Sparkline: speaks a summary", () => {
    const out = html(<Sparkline label="Activity" data={[1, 5, 3]} />);
    expect(out).toContain('aria-label="Activity: 3 points, from 1 to 3, low 1, high 5"');
    expect(html(<Sparkline data={[1]} />)).toContain('aria-hidden="true"');
  });

  it("Underline: encodes by index", () => {
    expect(html(<Underline index={10}>Renzo</Underline>)).toContain("sm-hue-purple sm-u-double");
  });

  it("Card: a button when clickable, a section otherwise", () => {
    expect(html(<Card title="A" onClick={() => {}} />)).toMatch(/^<button/);
    expect(html(<Card title="A" href="/a" />)).toMatch(/^<a/);
    expect(html(<Card title="A" />)).toMatch(/^<section/);
  });

  it("List: rows become buttons with onSelect", () => {
    const items = [{ title: "One", selected: true }, { title: "Two" }];
    expect(html(<List items={items} onSelect={() => {}} />)).toContain("<button");
    expect(html(<List items={items} />)).not.toContain("<button");
  });

  it("Disclosure: hidden panel when closed", () => {
    expect(html(<Disclosure summary="Details">Body</Disclosure>)).toContain("hidden");
    expect(html(<Disclosure summary="Details" defaultOpen>Body</Disclosure>)).toContain('aria-expanded="true"');
  });

  it("Menu: renders items when open", () => {
    const out = html(
      <Menu
        label="Sort"
        defaultOpen
        items={[{ heading: "Sort by" }, { label: "Name", checked: true }, { separator: true }, { label: "Delete", danger: true }]}
      />,
    );
    expect(out).toContain('role="menu"');
    expect(out).toContain('role="menuitemcheckbox"');
    expect(out).toContain("sm-menu-danger");
  });
});
