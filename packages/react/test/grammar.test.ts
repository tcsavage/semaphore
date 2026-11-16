import { describe, expect, it } from "vitest";
import { capacity, encode, encodeUnderline, HUES, PATTERNS } from "../src/index.js";

describe("encode", () => {
  it("assigns hue first, then pattern", () => {
    expect(encode(0)).toEqual({ hue: "blue", pattern: "solid" });
    expect(encode(7)).toEqual({ hue: "red", pattern: "solid" });
    expect(encode(8)).toEqual({ hue: "blue", pattern: "dots" });
    expect(encode(39)).toEqual({ hue: "red", pattern: "grid" });
  });

  it("is a bijection onto hues × patterns", () => {
    const seen = new Set(Array.from({ length: capacity() }, (_, i) => JSON.stringify(encode(i))));
    expect(seen.size).toBe(HUES.length * PATTERNS.length);
  });

  it("keeps orange and red out with hues: 6", () => {
    const used = Array.from({ length: capacity({ hues: 6 }) }, (_, i) => encode(i, { hues: 6 }).hue);
    expect(used).not.toContain("orange");
    expect(used).not.toContain("red");
    expect(capacity({ hues: 6 })).toBe(30);
  });

  it("throws past capacity", () => {
    expect(() => encode(40)).toThrow(/group the tail/);
  });
});

describe("encodeUnderline", () => {
  it("covers 32 identities, then throws", () => {
    expect(encodeUnderline(9)).toEqual({ hue: "yellow", style: "double" });
    expect(encodeUnderline(31)).toEqual({ hue: "red", style: "dotted" });
    expect(() => encodeUnderline(32)).toThrow();
  });
});
