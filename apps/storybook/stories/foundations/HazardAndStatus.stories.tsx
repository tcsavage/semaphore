import { HazardBanner, Stat, Status, type StatusLevel } from "@tcsavage/semaphore-react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { section } from "../guidelines";

const meta: Meta = {
  title: "Foundations/Hazard and status",
  parameters: { docs: { description: { component: section("Hazard and status") } } },
};
export default meta;
type Story = StoryObj;

const LEVELS: StatusLevel[] = ["ok", "info", "unknown", "warn", "danger"];

export const Levels: Story = {
  render: () => (
    <div className="sb-row">
      {LEVELS.map((l) => (
        <Status key={l} level={l} />
      ))}
    </div>
  ),
};

export const Stripes: Story = {
  name: "Hazard stripes (reserved)",
  render: () => (
    <div className="sb-row" style={{ gap: "var(--space-5)" }}>
      {(["orange", "red"] as const).map((h) => (
        <span
          key={h}
          className="sm-hazard"
          style={{ width: 96, height: 48, background: `var(--${h})`, borderRadius: "var(--radius-sm)" }}
          title={h === "red" ? "danger" : "warn"}
        />
      ))}
    </div>
  ),
};

export const DeltaIsNotStatus: Story = {
  name: "A delta is not a status",
  render: () => (
    <div className="sb-grid">
      <Stat label="Error rate" value="0.04" unit="%" delta={-0.02} deltaUnit=" pp" status="ok" />
      <Stat label="Throughput" value="1,080" delta={-2900} deltaLabel="since 09:12" status="danger" />
    </div>
  ),
};

export const Banner: Story = {
  render: () => (
    <HazardBanner level="danger" title="Search cluster is down — 3 of 3 nodes unreachable since 09:12 UTC">
      Queries fall back to the cache. Indexing is paused.
    </HazardBanner>
  ),
};
