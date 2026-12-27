import { type ComponentProps, type ReactNode } from 'react';
declare const SIDES: {
    readonly top: {
        readonly caret: "top-[calc(100%-1px)]";
        readonly isVertical: true;
    };
    readonly bottom: {
        readonly caret: "bottom-[calc(100%-1px)] rotate-180";
        readonly isVertical: true;
    };
    readonly left: {
        readonly caret: "-right-[18px] -rotate-90";
        readonly isVertical: false;
    };
    readonly right: {
        readonly caret: "-left-[18px] rotate-90";
        readonly isVertical: false;
    };
};
declare const ALIGN_X: {
    readonly start: "left-5 -ml-[11px]";
    readonly center: "left-1/2 -ml-[11px]";
    readonly end: "right-5 -mr-[11px]";
};
export declare const EXPRESSIVE_GRADIENTS: {
    readonly purple: "[--start:var(--dc-expressive-gradient-purple-start)] [--end:var(--dc-expressive-gradient-purple-end)]";
    readonly blue: "[--start:var(--dc-expressive-gradient-blue-start)] [--end:var(--dc-expressive-gradient-blue-end)]";
    readonly green: "[--start:var(--dc-expressive-gradient-green-start)] [--end:var(--dc-expressive-gradient-green-end)]";
    readonly pink: "[--start:var(--dc-expressive-gradient-pink-start)] [--end:var(--dc-expressive-gradient-pink-end)]";
    readonly 'nitro-pink': "[--start:var(--dc-expressive-gradient-nitro-pink-start)] [--end:var(--dc-expressive-gradient-nitro-pink-end)]";
    readonly 'nitro-green': "[--start:var(--dc-expressive-gradient-nitro-green-start)] [--end:var(--dc-expressive-gradient-nitro-green-end)]";
};
export interface PopoverProps extends Omit<ComponentProps<'div'>, 'title'> {
    /** The large line. Screen readers use it as the name of the box. */
    title: string;
    /** A short word in a [Badge](/components/badge) above the title, such as `New`. */
    badge?: string;
    /** The URL of a picture at the top. */
    image?: string;
    /** The size of the space for the picture: 144 by 72, 144 by 81 or 160 by 90 pixels. */
    imageSize?: 'sm' | 'md' | 'lg';
    /** A color that fades in from the top. */
    gradient?: keyof typeof EXPRESSIVE_GRADIENTS;
    /** Which side of the button the box is on. The arrow points the other way, toward the button. */
    side?: keyof typeof SIDES;
    /** Where the arrow is along its edge of the box. */
    align?: keyof typeof ALIGN_X;
    /** A link on a line of its own under the text. With `href` it opens in a new tab. */
    link?: PopoverLink;
    /** The buttons at the bottom, below each other. */
    actions?: ReactNode;
    /** Called by the close button, which is always there. */
    onClose?: () => void;
}
export interface PopoverLink {
    /** The words of the link, such as `Learn more`. */
    text: string;
    /** Where it goes. */
    href?: string;
    /** Called when it is clicked. */
    onClick?: () => void;
}
export declare function Popover({ title, badge, image, imageSize, gradient, side, align, link, actions, onClose, className, children, ...props }: PopoverProps): import("react").JSX.Element;
export {};
