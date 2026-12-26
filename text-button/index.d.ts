import type { ComponentProps } from 'react';
declare const VARIANTS: {
    readonly primary: "text-dc-text-brand";
    readonly secondary: "text-dc-text-strong";
    readonly danger: "text-dc-text-feedback-critical";
    readonly 'always-white': "text-white";
};
declare const SIZES: {
    readonly xs: "text-[12px]/[16px]";
    readonly sm: "text-[14px]/[18px]";
    readonly md: "text-[16px]/[20px]";
};
export interface TextButtonProps extends ComponentProps<'button'> {
    /** The text color. `always-white` stays white in every theme, for text on a color or picture. */
    variant?: keyof typeof VARIANTS;
    /** The text size: 12, 14 or 16 pixels. */
    size?: keyof typeof SIZES;
    /** How many lines the text can have before it is cut off. */
    lines?: number;
    /** Draws the line under the text as if the pointer is over it. A disabled button never has it. */
    hovered?: boolean;
}
/** A button that is only text. It is underlined under the pointer, and always inside an element with the class `decorate-links`, Discord's setting for that. */
export declare function TextButton({ variant, size, lines, hovered, className, children, onFocus, ...props }: TextButtonProps): import("react").JSX.Element;
export {};
