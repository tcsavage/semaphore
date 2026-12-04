import { type ButtonHTMLAttributes } from "react";
import type { CategorySymbol } from "./grammar.js";
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /** Default "quiet". At most one "primary" per view. */
    variant?: "primary" | "quiet" | "danger";
    icon?: CategorySymbol;
}
/** A command. Neutral by default, because colour is reserved for signals. */
export declare const Button: import("react").ForwardRefExoticComponent<ButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
//# sourceMappingURL=Button.d.ts.map