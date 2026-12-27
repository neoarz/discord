import { type ReactNode } from 'react';
import { type IconName } from '../icon/index.js';
import { EXPRESSIVE_GRADIENTS } from '../popover/index.js';
declare const SIZES: {
    readonly sm: "max-h-[min(720px,100%)] max-w-[400px]";
    readonly md: "max-h-[min(800px,100%)] max-w-[480px]";
    readonly lg: "max-h-full max-w-[680px]";
    readonly xl: "max-h-full max-w-[960px]";
    readonly xxl: "max-h-full max-w-[1280px] @min-[1080px]/modal:w-[80vw]";
};
export interface ModalProps {
    /** The large line at the top. Screen readers use it as the name of the window. */
    title: string;
    /** A quieter line under the title. */
    subtitle?: ReactNode;
    /** An icon before `subtitle`. It needs `subtitle`. */
    subtitleIcon?: IconName;
    /** The URL of a small round picture before the title, for the app that opened a form. It makes the title larger. */
    iconUrl?: string;
    /** A short word in a [Badge](/components/badge), such as `New`. */
    badge?: string;
    /** `top` gives the badge a line of its own: under the title, or above it when there is an `image`. `end` puts it after the title. */
    badgePosition?: 'top' | 'end';
    /** Draws the close button. Set it to `false` for a choice someone has to make. A [ModalLayer](/components/modal-layer) still calls its `onClose` for Escape and a click outside. */
    dismissable?: boolean;
    /** Drawn above the title, 120 pixels wide: usually a [ProgressBar](/components/progress-bar) for a form with several steps. */
    progress?: ReactNode;
    /** The URL of a picture above the title, up to 352 pixels wide for GIF, WebP, PNG and APNG, or 288 for other formats. */
    image?: string;
    /** Centers the header and adds more space at the sides. With an `image` it is on, unless you set it to `false`. */
    centered?: boolean;
    /** Adds a color fade behind the header. Use true for the default purple. */
    gradient?: boolean | keyof typeof EXPRESSIVE_GRADIENTS;
    /** How wide it can get: 400, 480, 680, 960 or 1280 pixels. A simple prompt starts at 400, a form at 480. */
    size?: keyof typeof SIZES;
    /** Drawn between the header and the content: usually an [InlineNotice](/components/inline-notice). */
    notice?: ReactNode;
    /** Stays above the content while it scrolls, such as a [SearchBar](/components/search-bar). */
    controls?: ReactNode;
    /** For a long list. The content takes all the height it can get, and always has a line above and below. */
    list?: boolean;
    /** The buttons at the bottom, in place of Cancel and Submit. `null` removes the whole row. */
    actions?: ReactNode;
    /** Drawn to the left of the buttons, such as a checkbox. The buttons then keep their own width. */
    footerStart?: ReactNode;
    /** The text of the submit button. It has no effect with your own `actions`. */
    submitLabel?: string;
    /** Turns off the submit button and its keyboard shortcut. */
    submitDisabled?: boolean;
    /** Shows moving dots on the submit button, and turns off its keyboard shortcut. */
    loading?: boolean;
    /** Classes for the window, such as a height. */
    className?: string;
    /** Called by the close button and by Cancel. */
    onClose?: () => void;
    /** Called by the submit button, and by Cmd or Ctrl with Enter. */
    onSubmit?: () => void;
    /** The content. A plain string becomes a paragraph, and elements stand below each other with space between them. It scrolls when it does not fit. */
    children?: ReactNode;
}
/** The window of every modal. Without `actions` it is a form. */
export declare function Modal({ title, subtitle, subtitleIcon, iconUrl, badge, badgePosition, dismissable, progress, image, centered, gradient, size, notice, controls, list, actions, footerStart, submitLabel, submitDisabled, loading, className, onClose, onSubmit, children, }: ModalProps): import("react").JSX.Element;
export interface ModalClassicProps {
    /** The large line at the top. Screen readers use it as the name of the window, also with your own `header`. */
    title: string;
    /** The text under the title. */
    subtitle?: ReactNode;
    /** Replaces the title, the subtitle and the close button. Add a `ModalClassicClose` to it to keep the button. */
    header?: ReactNode;
    /** The buttons, on a band at the bottom. */
    footer?: ReactNode;
    /** Classes for the window. */
    className?: string;
    /** Classes for the content. */
    bodyClassName?: string;
    /** Classes for the band at the bottom. */
    footerClassName?: string;
    /** Called by the close button. */
    onClose?: () => void;
    /** The content between the header and the buttons. It scrolls when it does not fit. */
    children?: ReactNode;
}
/** Discord's older window with a band behind the buttons. Creating a server and following a channel still use it. */
export declare function ModalClassic({ title, subtitle, header, footer, className, bodyClassName, footerClassName, onClose, children }: ModalClassicProps): import("react").JSX.Element;
export declare function ModalClassicClose({ onClick }: {
    /** Called when it is clicked. */
    onClick?: () => void;
}): import("react").JSX.Element;
export {};
