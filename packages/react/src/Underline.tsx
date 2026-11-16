import type { ReactElement, ReactNode } from "react";
import { encodeUnderline, type Hue, type UnderlineStyle } from "./grammar.js";
import { cx } from "./util.js";

export interface UnderlineProps {
  children?: ReactNode;
  /** Position in a fixed, canonical registry of identities; encoded with `encodeUnderline`. */
  index?: number;
  /** Or an explicit hue (+ style). */
  hue?: Hue;
  style?: UnderlineStyle;
  hues?: 6 | 8;
  title?: string;
  className?: string;
}

/** A word or name carrying a colour identity through a thick coloured underline. Never on links. */
export function Underline({ children, index, hue, style, hues, title, className }: UnderlineProps): ReactElement {
  const enc = hue ? { hue, style: style ?? "solid" } : index != null ? encodeUnderline(index, { hues }) : null;
  if (!enc) return <span className={className}>{children}</span>;
  return (
    <span
      className={cx("sm-u", `sm-hue-${enc.hue}`, enc.style !== "solid" && `sm-u-${enc.style}`, className)}
      title={title}
    >
      {children}
    </span>
  );
}
