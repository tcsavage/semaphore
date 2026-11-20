// Fixture data for the demo: a small ingest pipeline.

import { encode, type ChangeItem, type DiffLine, type StatusLevel } from "@tcsavage/semaphore-react";

/** Services in canonical order. Each keeps the encoding its position gives it, everywhere. */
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
] as const;
export type Service = (typeof SERVICES)[number];

export const serviceEncoding = (s: Service) => encode(SERVICES.indexOf(s));

export const THROUGHPUT: Record<Service, number> = {
  api: 4210,
  worker: 3880,
  scheduler: 1120,
  cache: 2760,
  db: 2400,
  proxy: 1990,
  search: 3720,
  batch: 1400,
  ingest: 1080,
  export: 820,
  auth: 560,
  metrics: 310,
};

export const HEALTH: { service: Service; level: StatusLevel; word: string; region: string; p95: number }[] = [
  { service: "api", level: "ok", word: "Healthy", region: "eu-west-1", p95: 84 },
  { service: "search", level: "danger", word: "Down", region: "eu-west-1", p95: 0 },
  { service: "worker", level: "warn", word: "Degraded", region: "eu-west-2", p95: 412 },
  { service: "db", level: "ok", word: "Healthy", region: "eu-west-1", p95: 12 },
  { service: "metrics", level: "unknown", word: "No data", region: "us-east-1", p95: 0 },
  { service: "cache", level: "info", word: "Draining", region: "eu-west-2", p95: 3 },
];

export const LATENCY: { service: Service; series: number[] }[] = [
  { service: "api", series: [92, 88, 85, 90, 87, 84, 86, 83, 84, 82, 85, 84] },
  { service: "worker", series: [180, 190, 210, 240, 260, 300, 320, 350, 380, 400, 405, 412] },
  { service: "db", series: [14, 13, 12, 15, 14, 12, 11, 12, 13, 12, 12, 12] },
];

export const CAPACITY: { service: Service; used: number; max: number; unit: string; target?: number }[] = [
  { service: "db", used: 412, max: 500, unit: "GB", target: 400 },
  { service: "cache", used: 9.6, max: 16, unit: "GB" },
  { service: "batch", used: 37, max: 64, unit: "cores" },
  { service: "export", used: 1800, max: 10000, unit: "files" },
];

export const QUEUE_DEPTH = [120, 140, 135, 180, 260, 410, 620, 880, 1040, 1180, 1250, 1284];

export const CHANGES: ChangeItem[] = [
  { change: "change", path: "services/search/query.ts", hue: serviceEncoding("search").hue, kind: "λ", kindLabel: "function", added: 42, removed: 7 },
  { change: "add", path: "services/search/schema.ts", hue: serviceEncoding("search").hue, kind: "Σ", kindLabel: "type", added: 188 },
  { change: "change", path: "services/worker/retry.ts", hue: serviceEncoding("worker").hue, kind: "λ", kindLabel: "function", added: 15, removed: 31 },
  { change: "remove", path: "services/api/legacy_routes.ts", hue: serviceEncoding("api").hue, removed: 260 },
  { change: "rename", path: "docs/runbook.md → docs/runbooks/search.md", added: 3, removed: 3 },
];

export const HUNK: DiffLine[] = [
  { old: 41, new: 41, text: "export async function runQuery(q: Query) {" },
  { change: "remove", old: 42, text: "  const shards = await cluster.shards();" },
  { change: "add", new: 42, text: "  const shards = await cluster.shards({ healthyOnly: true });" },
  { change: "add", new: 43, text: "  if (shards.length === 0) throw new ClusterUnavailable(q.index);" },
  { old: 43, new: 44, text: "  return fanOut(shards, q);" },
  { old: 44, new: 45, text: "}" },
];

export const PEOPLE = ["Renzo", "Amara", "Kenji", "Lotte"];
