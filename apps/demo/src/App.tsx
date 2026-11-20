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
  CATEGORY_SYMBOLS,
  type StatusLevel,
  type Weight,
} from "@tcsavage/semaphore-react";
import { useEffect, useState, type ReactNode } from "react";
import {
  CAPACITY,
  CHANGES,
  HEALTH,
  HUNK,
  LATENCY,
  PEOPLE,
  QUEUE_DEPTH,
  SERVICES,
  THROUGHPUT,
  serviceEncoding,
} from "./data";

type ThemeChoice = "light" | "dark" | "system";

function useTheme(): [ThemeChoice, (t: ThemeChoice) => void] {
  const [choice, setChoice] = useState<ThemeChoice>(() => (new URLSearchParams(location.search).get("theme") as ThemeChoice) || "system");
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const theme = choice === "system" ? (media.matches ? "dark" : "light") : choice;
      document.documentElement.dataset.theme = theme;
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [choice]);
  return [choice, setChoice];
}

const fmt = (n: number) => n.toLocaleString("en-GB");

export function App() {
  const [theme, setTheme] = useTheme();
  const [sort, setSort] = useState<"canonical" | "value">("value");
  const [selected, setSelected] = useState(0);

  const bars = SERVICES.map((s) => ({ label: s, value: THROUGHPUT[s], display: fmt(THROUGHPUT[s]), ...serviceEncoding(s) }));
  if (sort === "value") bars.sort((a, b) => b.value - a.value);

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <h1 className="display">Ingest pipeline</h1>
          <p className="caption sm-muted">Production · eu-west-1 · updated 2 min ago</p>
        </div>
        <div className="row">
          <Menu
            label="Theme"
            align="end"
            items={[
              { heading: "Theme" },
              ...(["light", "dark", "system"] as const).map((t) => ({
                label: t[0]!.toUpperCase() + t.slice(1),
                checked: theme === t,
                onSelect: () => setTheme(t),
              })),
            ]}
          />
          <Button variant="primary">Refresh</Button>
        </div>
      </header>

      <HazardBanner
        level="danger"
        title="Search cluster is down — 3 of 3 nodes unreachable since 09:12 UTC"
        action={<Button variant="primary">Open runbook</Button>}
      >
        Queries fall back to the cache. Indexing is paused; 1,284 documents are waiting.
      </HazardBanner>

      <section className="stats">
        <Stat label="Requests / min" value="18,420" delta={6.2} deltaUnit=" %" deltaLabel="vs last hour" />
        <Stat label="P95 latency" value="412" unit="ms" delta={128} deltaUnit=" ms" status="warn" />
        <Stat label="Queue depth" value="1,284" delta={1164} deltaLabel="since 09:12" status="danger" />
        <Stat label="Error rate" value="0.04" unit="%" delta={0} status="ok" />
      </section>

      <section className="tiles">
        <Card
          title="Throughput by service"
          subtitle="Documents per minute · 12 services, hue then pattern"
          actions={
            <Menu
              trigger="icon"
              label="Sort throughput"
              align="end"
              items={[
                { heading: "Sort by" },
                { label: "Value", checked: sort === "value", onSelect: () => setSort("value") },
                { label: "Canonical order", checked: sort === "canonical", onSelect: () => setSort("canonical") },
              ]}
            />
          }
        >
          <Bars data={bars} />
        </Card>

        <Card title="Service health" subtitle="Select a service" meta={<Status level="danger">1 down</Status>}>
          <List
            label="Services"
            onSelect={(_, i) => setSelected(i)}
            items={HEALTH.map((h, i) => ({
              key: h.service,
              leading: <Mark {...serviceEncoding(h.service)} size={12} />,
              title: h.service,
              description: `${h.region}${h.p95 ? ` · p95 ${h.p95} ms` : ""}`,
              trailing: <Status level={h.level}>{h.word}</Status>,
              selected: i === selected,
            }))}
          />
        </Card>

        <Card title="Capacity" subtitle="Hue is the service, never the health">
          <div className="meters">
            {CAPACITY.map((c) => (
              <Meter
                key={c.service}
                label={c.service}
                value={c.used}
                max={c.max}
                target={c.target}
                hue={serviceEncoding(c.service).hue}
                pattern={serviceEncoding(c.service).pattern}
                display={`${fmt(c.used)} / ${fmt(c.max)} ${c.unit}`}
              />
            ))}
          </div>
        </Card>

        <Card
          title="P95 latency"
          subtitle="Last 12 hours, shared scale"
          footer={
            <>
              <span>Queue depth</span>
              <Sparkline label="Queue depth" data={QUEUE_DEPTH} area showValue display={fmt(1284)} width={140} />
            </>
          }
        >
          <List
            dividers={false}
            dense
            items={LATENCY.map((l) => ({
              key: l.service,
              leading: <Mark {...serviceEncoding(l.service)} size={12} />,
              title: l.service,
              trailing: (
                <Sparkline
                  label={`${l.service} p95`}
                  data={l.series}
                  hue={serviceEncoding(l.service).hue}
                  min={0}
                  max={420}
                  baseline={250}
                  showValue
                  display={`${l.series.at(-1)} ms`}
                />
              ),
            }))}
          />
        </Card>
      </section>

      <section className="tiles tiles-wide">
        <Card title="Pending change" subtitle="Colour is the service; the glyph is the change">
          <div className="stack">
            <Legend
              neutral
              items={[
                { label: "added", glyph: "+" },
                { label: "removed", glyph: "−" },
                { label: "changed", glyph: "~" },
                { label: "renamed", glyph: "→" },
                { label: "function", glyph: "λ" },
                { label: "type", glyph: "Σ" },
              ]}
            />
            <ChangeList items={CHANGES} />
            <Disclosure summary="services/search/query.ts" meta="+2 −1">
              <DiffHunk header="@@ -41,4 +41,5 @@ runQuery" hue={serviceEncoding("search").hue} lines={HUNK} />
            </Disclosure>
          </div>
        </Card>

        <Card title="Labels and signals" subtitle="One weight per element; same hue + weight = one meaning">
          <div className="stack">
            <Disclosure summary="Tags at each weight" defaultOpen variant="section">
              <WeightRow render={(w) => SERVICES.slice(0, 4).map((s, i) => (
                <Tag key={s} weight={w} symbol={CATEGORY_SYMBOLS[i]} {...serviceEncoding(s)}>
                  {s}
                </Tag>
              ))} />
            </Disclosure>
            <Disclosure summary="Statuses at each weight" defaultOpen variant="section">
              <WeightRow
                render={(w) =>
                  (["ok", "info", "unknown", "warn", "danger"] as StatusLevel[]).map((l) => <Status key={l} level={l} weight={w} />)
                }
              />
            </Disclosure>
            <Disclosure summary="Symbols and glyphs" variant="section">
              <div className="row">
                {CATEGORY_SYMBOLS.map((s, i) => (
                  <Symbol key={s} name={s} size={20} color={`var(--${serviceEncoding(SERVICES[i]!).hue}-edge)`} title={s} />
                ))}
                {(["ok", "info", "unknown", "warn", "danger"] as const).map((s) => (
                  <Symbol
                    key={s}
                    name={s}
                    size={20}
                    color={s === "unknown" ? "var(--line-strong)" : `var(--status-${s})`}
                    glyphColor={s === "unknown" ? "var(--surface-raised)" : undefined}
                    title={s}
                  />
                ))}
              </div>
              <div className="row">
                <Glyph change="add" />
                <Glyph change="remove" hue="blue" />
                <Glyph change="change" hue="yellow" boxed />
                <Glyph change="rename" hue="purple" weight="outline" />
                <Glyph char="λ" title="function" size="lg" hue="teal" />
                <span className="math">∀α. (α → β) → List α → List β</span>
              </div>
            </Disclosure>
            <Disclosure summary="Identities in running text" variant="section">
              <p className="body">
                <Underline index={0}>{PEOPLE[0]}</Underline> paged{" "}
                <Underline index={1}>{PEOPLE[1]}</Underline> at 09:14; <Underline index={2}>{PEOPLE[2]}</Underline> took
                the search incident and handed the worker backlog to <Underline index={9}>{PEOPLE[3]}</Underline>.{" "}
                <Underline index={0}>{PEOPLE[0]}</Underline> is reviewing the fix.
              </p>
            </Disclosure>
          </div>
        </Card>
      </section>

      <footer className="caption sm-muted">
        Semaphore demo · every colour above is backed by a pattern, symbol, glyph or word.
      </footer>
    </div>
  );
}

function WeightRow({ render }: { render: (w: Weight) => ReactNode }) {
  return (
    <div className="weights">
      {(["fill", "outline", "underline", "text"] as const).map((w) => (
        <div key={w} className="weight-row">
          <span className="label sm-muted">{w}</span>
          <div className="row">{render(w)}</div>
        </div>
      ))}
    </div>
  );
}
