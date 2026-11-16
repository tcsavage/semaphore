import { forwardRef, type ButtonHTMLAttributes } from "react";
import type { CategorySymbol } from "./grammar.js";
import { SymbolIcon } from "./Symbol.js";
import { cx } from "./util.js";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Default "quiet". At most one "primary" per view. */
  variant?: "primary" | "quiet" | "danger";
  icon?: CategorySymbol;
}

/** A command. Neutral by default, because colour is reserved for signals. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "quiet", icon, className, children, type = "button", ...rest },
  ref,
) {
  return (
    <button ref={ref} type={type} {...rest} className={cx("sm-btn", `sm-btn-${variant}`, className)}>
      {variant === "danger" ? (
        <SymbolIcon name="danger" size={16} color="var(--red)" />
      ) : icon ? (
        <SymbolIcon name={icon} size={16} />
      ) : null}
      <span>{children}</span>
    </button>
  );
});
