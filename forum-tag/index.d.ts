import { type ComponentProps } from 'react';
declare const SIZES: {
    readonly sm: {
        readonly pill: "h-6 px-2 text-[12px]/[16px]";
        readonly emoji: "size-3";
    };
    readonly md: {
        readonly pill: "h-8 px-3 text-[14px]/[18px]";
        readonly emoji: "size-3.5";
    };
};
declare const VARIANTS: {
    readonly danger: "border-dc-border-feedback-critical bg-dc-background-feedback-mod-critical text-dc-text-feedback-critical";
    readonly success: "bg-dc-background-feedback-mod-positive text-dc-text-feedback-positive";
    readonly warning: "bg-dc-background-feedback-mod-warning text-dc-text-feedback-warning";
};
export interface ForumTagData {
    /** The text of the tag. */
    readonly name: string;
    /** An emoji before the name, or the URL of a custom one. */
    readonly emoji?: string;
}
export interface ForumTagProps extends Omit<ComponentProps<'button'>, 'name' | 'children' | 'ref'>, ForumTagData {
    /** Its height: 24 or 32 pixels. */
    size?: keyof typeof SIZES;
    /** A color for a tag that is not a button. A button ignores it. */
    variant?: keyof typeof VARIANTS;
    /** Draws it in blue: the forum is filtered by it, or the new post has it. */
    selected?: boolean;
    /** Makes it a button that shows a cross in place of the emoji while you point at it. Remove the tag in `onClick`. */
    removable?: boolean;
}
/** A tag of a forum. With `onClick` or `removable` it is a button. */
export declare function ForumTag({ name, emoji, size, variant, selected, disabled, removable, className, onClick, ...props }: ForumTagProps): import("react").JSX.Element;
export interface ForumTagOverflowProps {
    /** The tags that did not fit. The pill shows how many there are, and its tooltip shows the tags. */
    tags: readonly ForumTagData[];
    /** Its height: 24 or 32 pixels. Use the size of the tags beside it. */
    size?: keyof typeof SIZES;
    /** Classes for the pill. */
    className?: string;
}
export declare function ForumTagOverflow({ tags, size, className }: ForumTagOverflowProps): import("react").JSX.Element;
export {};
