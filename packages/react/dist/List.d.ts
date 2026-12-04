import type { Key, ReactElement, ReactNode } from "react";
export interface ListItem {
    key?: Key;
    /** A time, Mark, Glyph or Symbol. */
    leading?: ReactNode;
    title: ReactNode;
    description?: ReactNode;
    /** A count, value or Status. */
    trailing?: ReactNode;
    selected?: boolean;
    disabled?: boolean;
}
export interface ListProps {
    items: ListItem[];
    /** Makes rows buttons. */
    onSelect?: (item: ListItem, index: number) => void;
    /** 32px rows; default 44px. */
    dense?: boolean;
    /** Default true. */
    dividers?: boolean;
    /** Accessible name. */
    label?: string;
    className?: string;
}
/** Rows with a leading slot, a title and description, and a trailing slot. */
export declare function List({ items, onSelect, dense, dividers, label, className }: ListProps): ReactElement;
//# sourceMappingURL=List.d.ts.map