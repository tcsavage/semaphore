import type { ElementType, ReactElement, ReactNode } from "react";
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
export declare function Card({ title, subtitle, meta, actions, children, footer, dense, selected, onClick, href, as, headingLevel: Heading, id, tabIndex, className, }: CardProps): ReactElement;
//# sourceMappingURL=Card.d.ts.map