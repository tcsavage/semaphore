import type { ReactElement } from "react";
import { type SymbolName } from "./symbols.js";
export interface SymbolProps {
    name: SymbolName;
    /** 12, 16, 20 or 24. Default 16. */
    size?: number;
    /** Shape colour. Default currentColor. */
    color?: string;
    /** Status glyph colour. Default on-fill. */
    glyphColor?: string;
    /** Announce the symbol; omit when a text label sits beside it. */
    title?: string;
    className?: string;
}
/** A 16-unit shape that carries a category or a status without relying on colour. */
export declare function SymbolIcon({ name, size, color, glyphColor, title, className }: SymbolProps): ReactElement | null;
//# sourceMappingURL=Symbol.d.ts.map