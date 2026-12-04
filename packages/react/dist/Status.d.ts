import type { ReactElement, ReactNode } from "react";
import { type StatusLevel, type Weight } from "./grammar.js";
export interface StatusProps {
    level: StatusLevel;
    /** Default "outline". Underline becomes outline; warn/danger never go below outline. */
    weight?: Weight;
    /** Defaults to OK, Info, Unknown, Warning, Danger. Prefer a specific word. */
    children?: ReactNode;
    className?: string;
}
/** A status badge: symbol and word, the only home of status semantics. */
export declare function Status({ level, weight, children, className }: StatusProps): ReactElement;
//# sourceMappingURL=Status.d.ts.map