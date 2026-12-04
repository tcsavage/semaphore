import type { ReactElement } from "react";
import type { CategorySymbol, Hue, Pattern, StatusLevel } from "./grammar.js";
export interface StatProps {
    label: string;
    /** Pre-formatted: thousands separators, fixed decimals. */
    value: string;
    unit?: string;
    /** Shown in neutral ink with an arrow: direction is not judgement. */
    delta?: number;
    deltaUnit?: string;
    deltaLabel?: string;
    /** Whether the number is good or bad. */
    status?: StatusLevel;
    /** When the number belongs to a category shown elsewhere. */
    hue?: Hue;
    pattern?: Pattern;
    symbol?: CategorySymbol;
    className?: string;
}
/** A KPI tile: label, one big number in mono, an optional unit, delta and status. */
export declare function Stat({ label, value, unit, delta, deltaUnit, deltaLabel, status, hue, pattern, symbol, className, }: StatProps): ReactElement;
//# sourceMappingURL=Stat.d.ts.map