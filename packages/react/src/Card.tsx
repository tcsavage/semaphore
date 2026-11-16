import type { ElementType, ReactElement, ReactNode } from "react";
import { cx } from "./util.js";

export interface CardProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  /** Usually a Status. */
  meta?: ReactNode;
  /** Usually an icon Menu. Keep the card static if it has actions. */
  actions?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  dense?: boolean;
  selected?: boolean;
  /** Makes the whole card a button. */
  onClick?: () => void;
  /** Makes the whole card a link. */
  href?: string;
  /** Element for a static card. Default "section". */
  as?: ElementType;
  headingLevel?: "h2" | "h3" | "h4";
  id?: string;
  tabIndex?: number;
  className?: string;
}

/** A bordered tile for one thing's information. Neutral chrome: never tinted by category or status. */
export function Card({
  title,
  subtitle,
  meta,
  actions,
  children,
  footer,
  dense,
  selected,
  onClick,
  href,
  as,
  headingLevel: Heading = "h3",
  id,
  tabIndex,
  className,
}: CardProps): ReactElement {
  const interactive = !!(onClick || href);
  const Root: ElementType = href ? "a" : onClick ? "button" : (as ?? "section");
  return (
    <Root
      className={cx(
        "sm-card",
        interactive && "sm-card-interactive",
        selected && "sm-card-selected",
        dense && "sm-card-dense",
        className,
      )}
      href={href}
      onClick={onClick}
      type={Root === "button" ? "button" : undefined}
      aria-current={selected ? "true" : undefined}
      id={id}
      tabIndex={tabIndex}
    >
      {title || meta || actions ? (
        <div className="sm-card-head">
          <div className="sm-card-titles">
            {title ? <Heading className="sm-card-title">{title}</Heading> : null}
            {subtitle ? <div className="sm-card-subtitle">{subtitle}</div> : null}
          </div>
          {meta ? <div className="sm-card-meta">{meta}</div> : null}
          {actions ? <div className="sm-card-actions">{actions}</div> : null}
        </div>
      ) : null}
      {children ? <div className="sm-card-body">{children}</div> : null}
      {footer ? <div className="sm-card-foot">{footer}</div> : null}
    </Root>
  );
}
