import type { ReactElement } from "react";
import type { ChangeKind, Hue } from "./grammar.js";
export interface ChangeItem {
    path: string;
    change: ChangeKind;
    /** The item's category (module, area), from `encode`. */
    hue?: Hue;
    /** A second glyph for what the item is (λ function, Σ type…). */
    kind?: string;
    /** Spoken name of `kind`. */
    kindLabel?: string;
    added?: number;
    removed?: number;
}
export interface ChangeListProps {
    items: ChangeItem[];
    className?: string;
}
/** Changed items with a change glyph, coloured by category, never by change kind. */
export declare function ChangeList({ items, className }: ChangeListProps): ReactElement;
//# sourceMappingURL=ChangeList.d.ts.map