import type { ReactElement, ReactNode } from "react";
import type { Hue, Pattern } from "./grammar.js";
export interface MeterProps {
    value: number;
    /** Default 100. */
    max?: number;
    /** The category of the thing measured, never its health. No hue → ink. */
    hue?: Hue;
    pattern?: Pattern;
    label?: string;
    /** Accessible name when there is no visible label. */
    ariaLabel?: string;
    /** Pre-formatted value. Default a percentage. */
    display?: ReactNode;
    /** Draws an ink tick. */
    target?: number;
    /** "sm" is 4px, default 8px. */
    size?: "sm" | "md";
    hideValue?: boolean;
    className?: string;
}
/** A value against a known maximum, as a thin square-ended bar with the value in mono. */
export declare function Meter({ value, max, hue, pattern, label, ariaLabel, display, target, size, hideValue, className, }: MeterProps): ReactElement;
//# sourceMappingURL=Meter.d.ts.map