import type { ComponentProps } from 'react';
import { type IconName } from '../icon/index.js';
declare const SIZES: {
    readonly xs: {
        readonly box: "min-h-6 gap-1 rounded-[4px] px-2 text-[12px]/[16px]";
        readonly removable: "pr-1";
        readonly icon: 12;
        readonly image: "size-3";
        readonly remove: "h-full";
    };
    readonly sm: {
        readonly box: "min-h-[30px] gap-1 py-1 rounded-[4px] px-2 text-[14px]/[18px]";
        readonly removable: "pr-1";
        readonly icon: 16;
        readonly image: "size-3";
        readonly remove: "h-full";
    };
    readonly md: {
        readonly box: "min-h-10 gap-2 py-1 rounded-[8px] px-3 text-[16px]/[20px]";
        readonly removable: "pr-2";
        readonly icon: 18;
        readonly image: "size-4";
        readonly remove: "h-[calc(100%-8px)]";
    };
};
export interface TagProps {
    /** Its height: 24, 30 or 40 pixels. */
    size?: keyof typeof SIZES;
    /** `filter` has round ends. */
    variant?: 'filter';
    /** An icon before the text. */
    icon?: IconName;
    /** An emoji before the text, or the URL of a custom one. */
    emoji?: string;
    /** The URL of a round picture before the text. */
    avatar?: string;
    /** The URL of a picture before the text that is not cut round. */
    image?: string;
    /** Any CSS color for a dot before the text, as on the tag of a role. */
    color?: string;
    /** Draws it in the color of a chosen tag. */
    selected?: boolean;
    /** Dims it. Its buttons cannot be clicked. */
    disabled?: boolean;
    /** Cuts off a long text at the width of the row, as in a [Select](/components/select). */
    truncated?: boolean;
    /** In a [Tag Group](/components/tag-group), the tag itself is a focusable grid row. */
    role?: 'row';
    /** The tab order of the tag or its button. With `onRemove` alone, that is the remove button. */
    tabIndex?: number;
    /** Makes the tag a button and is called by a click on it. */
    onClick?: ComponentProps<'button'>['onClick'];
    /** Called by the remove button, shown only when this is set. */
    onRemove?: () => void;
    /** Classes for the outer element. */
    className?: string;
    /** The text of the tag. */
    children: string;
}
export declare function Tag({ size, variant, icon, emoji, avatar, image, color, selected, disabled, truncated, role, tabIndex, onClick, onRemove, className, children }: TagProps): import("react").JSX.Element;
export {};
