import { type ReactElement, type ReactNode } from "react";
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
export declare function Disclosure({ summary, children, meta, defaultOpen, open: controlled, onToggle, variant, className, }: DisclosureProps): ReactElement;
//# sourceMappingURL=Disclosure.d.ts.map