import type { ReactElement, ReactNode } from "react";
import type { Hue } from "./grammar.js";
export interface DiffLine {
    /** Omit for a context line. */
    change?: "add" | "remove";
    old?: number;
    new?: number;
    text: string;
}
export interface DiffHunkProps {
    lines: DiffLine[];
    /** The `@@ … @@` line. */
    header?: ReactNode;
    /** The category of the file the hunk belongs to. */
    hue?: Hue;
    className?: string;
}
/** Diff lines with gutter glyphs. Change kind is glyph and tone, never red/green. */
export declare function DiffHunk({ lines, header, hue, className }: DiffHunkProps): ReactElement;
//# sourceMappingURL=DiffHunk.d.ts.map