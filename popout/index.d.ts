import { type ReactNode } from 'react';
declare const ENTER_FROM: {
    readonly top: "0 -10px";
    readonly bottom: "0 10px";
    readonly left: "-10px 0";
    readonly right: "10px 0";
};
type Side = keyof typeof ENTER_FROM;
type Align = 'start' | 'center' | 'end';
export declare const POPOUT_CLASS = "rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-high font-dc text-dc-text shadow-dc-high";
export declare function usePopoutClose(): (() => void) | undefined;
export interface PopoutProps {
    /** The button that opens it. The popout is placed beside the first element in here. */
    children: ReactNode;
    /** What it shows, or a function that gets `close` and returns it. Give its box the classes in `POPOUT_CLASS` for Discord's usual look. */
    content: ReactNode | ((close: () => void) => ReactNode);
    /** The side of the button it opens on. It takes the opposite side when there is too little room. */
    side?: Side;
    /** Which edges line up: `start` is the left or top edge of the button, `end` the right or bottom one. */
    align?: Align;
    /** The space between the button and the popout, in pixels. */
    spacing?: number;
    /** Slides in from the button, or fades in like an app overflow menu. */
    animation?: 'slide' | 'fade';
    /** Keeps it open or closed, for screenshots or while your own state says so. Without it, a click on the button opens and closes the popout. */
    open?: boolean;
    /** Called with `true` when it opens and with `false` when it closes, or when it would if `open` did not decide it. */
    onOpenChange?: (open: boolean) => void;
    /** Classes for the layer around the content. */
    className?: string;
}
export declare function Popout({ children, content, side, align, spacing, animation, open, onOpenChange, className }: PopoutProps): import("react").JSX.Element;
export {};
