// Shared argTypes for the encoding props every component uses.

import { CATEGORY_SYMBOLS, HUES, PATTERNS, WEIGHTS } from "@tcsavage/semaphore-react";

export const hueArg = { control: "select", options: [...HUES] } as const;
export const patternArg = { control: "select", options: [...PATTERNS] } as const;
export const symbolArg = { control: "select", options: [...CATEGORY_SYMBOLS] } as const;
export const weightArg = { control: "inline-radio", options: [...WEIGHTS] } as const;
export const levelArg = { control: "inline-radio", options: ["ok", "info", "unknown", "warn", "danger"] } as const;

export const SERVICES = [
  "api",
  "worker",
  "scheduler",
  "cache",
  "db",
  "proxy",
  "search",
  "batch",
  "ingest",
  "export",
  "auth",
  "metrics",
];
