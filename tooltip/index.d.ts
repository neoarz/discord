import { type CSSProperties, type ReactNode } from 'react';
declare const SIDES: {
    readonly top: {
        readonly origin: "origin-bottom";
        readonly caret: "top-full left-[calc(50%+var(--dc-caret,0px))] -translate-x-1/2";
    };
    readonly bottom: {
        readonly origin: "origin-top";
        readonly caret: "bottom-full left-[calc(50%+var(--dc-caret,0px))] -translate-x-1/2 rotate-180";
    };
    readonly left: {
        readonly origin: "origin-right";
        readonly caret: "left-full top-[calc(50%+var(--dc-caret,0px))] -ml-[3px] -translate-y-1/2 -rotate-90";
    };
    readonly right: {
        readonly origin: "origin-left";
        readonly caret: "right-full top-[calc(50%+var(--dc-caret,0px))] -mr-[3px] -translate-y-1/2 rotate-90";
    };
};
export type TooltipSide = keyof typeof SIDES;
export interface TooltipBubbleProps {
    /** The text, or a `TooltipContent`. */
    children: ReactNode;
    /** The side of the element the bubble is on. The arrow points the other way. */
    side?: TooltipSide;
    /** Keys drawn under the text, such as `mod+shift+m`. See [KeyCombo](/components/key-combo). */
    shortcut?: string;
    /** The older look with a small arrow, which Discord still uses for names that are cut off. */
    compact?: boolean;
    /** Classes for the bubble. */
    className?: string;
    /** Styles for the bubble. */
    style?: CSSProperties;
}
export interface TooltipContentProps {
    /** A line above the text, which then gets quieter. */
    title?: string;
    /** The URL of a picture before the text. */
    image?: string;
    /** The width of the picture in pixels. */
    imageSize?: 16 | 20 | 24 | 32 | 48 | 80;
    /** `lg` can be 372 pixels wide in place of 272, and has more space around it. */
    size?: 'md' | 'lg';
    /** The text under the title. */
    children: ReactNode;
}
export declare function TooltipContent({ title, image, imageSize, size, children }: TooltipContentProps): import("react").JSX.Element;
export declare function TooltipBubble({ children, side, shortcut, compact, className, style }: TooltipBubbleProps): import("react").JSX.Element;
export interface TooltipProps extends Pick<TooltipBubbleProps, 'compact'> {
    /** What the bubble says. An empty string shows no tooltip. */
    label: ReactNode;
    /** Leave a decorative label out of the trigger's accessible description. */
    ariaHidden?: boolean;
    /** The element it belongs to. Use exactly one. */
    children: ReactNode;
    /** The side it opens on. It takes the opposite side when it does not fit. */
    side?: TooltipSide;
    /** Keys drawn under the label, such as `mod+shift+m`. See [KeyCombo](/components/key-combo). */
    shortcut?: string;
    /** Keeps it open, for screenshots. */
    open?: boolean;
    /** How long to wait before it opens, in milliseconds. */
    delay?: number;
    /** A larger bubble without an arrow. It stays open while the pointer is over it, as for reactions. */
    rich?: boolean;
    /** Only opens when the text of the child is cut off. It also turns on `compact`, unless you set that yourself. */
    whenTruncated?: boolean;
    /** Classes for the bubble. */
    className?: string;
}
export declare function Tooltip({ label, children, ariaHidden, side, shortcut, open, delay, rich, whenTruncated, compact, className }: TooltipProps): import("react").JSX.Element;
export {};
