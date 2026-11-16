import { useId, useState, type ReactElement, type ReactNode } from "react";
import { SymbolIcon } from "./Symbol.js";
import { cx } from "./util.js";

export interface DisclosureProps {
  /** Name what's inside and how much: "Done this month · 11". */
  summary: ReactNode;
  children?: ReactNode;
  /** E.g. a count, set in mono. */
  meta?: ReactNode;
  defaultOpen?: boolean;
  /** Controlled open state; pair with onToggle. */
  open?: boolean;
  onToggle?: (open: boolean) => void;
  /** "section" for full-width group headers with a top divider. */
  variant?: "inline" | "section";
  className?: string;
}

/** A button that shows and hides a region. */
export function Disclosure({
  summary,
  children,
  meta,
  defaultOpen,
  open: controlled,
  onToggle,
  variant,
  className,
}: DisclosureProps): ReactElement {
  const [inner, setInner] = useState(!!defaultOpen);
  const open = controlled ?? inner;
  const id = useId();
  const toggle = () => {
    const next = !open;
    if (controlled == null) setInner(next);
    onToggle?.(next);
  };
  return (
    <div className={cx("sm-disc", open && "sm-disc-open", variant === "section" && "sm-disc-section", className)}>
      <button type="button" className="sm-disc-trigger" aria-expanded={open} aria-controls={id} onClick={toggle}>
        <SymbolIcon name="chevron-right" size={16} color="var(--ink-muted)" className="sm-disc-chev" />
        <span className="sm-disc-summary">{summary}</span>
        {meta != null ? <span className="sm-disc-meta">{meta}</span> : null}
      </button>
      <div id={id} className="sm-disc-panel" hidden={!open}>
        {children}
      </div>
    </div>
  );
}
