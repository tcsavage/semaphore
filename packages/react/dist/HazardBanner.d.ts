import type { ReactElement, ReactNode } from "react";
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
export declare function HazardBanner({ level, title, children, action, className }: HazardBannerProps): ReactElement;
//# sourceMappingURL=HazardBanner.d.ts.map