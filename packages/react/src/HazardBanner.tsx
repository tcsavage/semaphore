import type { ReactElement, ReactNode } from "react";
import { STATUS } from "./grammar.js";
import { SymbolIcon } from "./Symbol.js";
import { cx } from "./util.js";

export interface HazardBannerProps {
  level: "warn" | "danger";
  /** What is wrong, in one line. */
  title: ReactNode;
  /** Since when, scope, impact. */
  children?: ReactNode;
  /** One button, usually a primary "Open runbook". */
  action?: ReactNode;
  className?: string;
}

/** A full-width notice for a live hazard: a strip of hazard tape over a tinted body. */
export function HazardBanner({ level, title, children, action, className }: HazardBannerProps): ReactElement {
  const lvl = level === "warn" ? STATUS.warn : STATUS.danger;
  const hue = lvl.hue!;
  return (
    <section
      className={cx("sm-banner", className)}
      role={level === "warn" ? "status" : "alert"}
      style={{ background: `var(--${hue}-soft)`, borderColor: `var(--${hue})` }}
    >
      <div className="sm-banner-tape sm-hazard" style={{ backgroundColor: `var(--${hue})` }} aria-hidden="true" />
      <div className="sm-banner-body">
        <SymbolIcon name={lvl.symbol} size={24} color={`var(--${hue})`} title={lvl.word} />
        <div className="sm-banner-text">
          <div className="subheading" style={{ color: `var(--${hue}-ink)` }}>
            {title}
          </div>
          {children ? <div className="body-dense sm-banner-detail">{children}</div> : null}
        </div>
        {action ?? null}
      </div>
    </section>
  );
}
