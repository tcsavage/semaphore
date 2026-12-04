import { type ReactElement } from "react";
import type { CategorySymbol, Hue, Pattern } from "./grammar.js";
export interface MenuAction {
    label: string;
    onSelect?: (item: MenuAction) => void;
    /** Makes it a checkbox item with a reserved check column. */
    checked?: boolean;
    shortcut?: string;
    hue?: Hue;
    pattern?: Pattern;
    symbol?: CategorySymbol;
    glyph?: string;
    disabled?: boolean;
    /** Destructive: red-ink text and the octagon. Put it last, after a separator. */
    danger?: boolean;
    keepOpen?: boolean;
}
export type MenuItem = MenuAction | {
    separator: true;
} | {
    heading: string;
};
export interface MenuProps {
    /** The trigger's text, or its accessible name when trigger is "icon". */
    label: string;
    items: MenuItem[];
    /** "button" (default, with a chevron) or "icon" (a quiet 28px ⋯ button). */
    trigger?: "button" | "icon";
    align?: "start" | "end";
    defaultOpen?: boolean;
    className?: string;
    triggerClassName?: string;
}
/** A button that opens a list of commands. The one floating surface. */
export declare function Menu({ label, items, trigger, align, defaultOpen, className, triggerClassName, }: MenuProps): ReactElement;
//# sourceMappingURL=Menu.d.ts.map