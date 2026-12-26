import type { ComponentProps } from 'react';
declare const TYPES: {
    readonly app: {
        readonly label: "App";
    };
    readonly official: {
        readonly label: "Official";
    };
    readonly server: {
        readonly label: "Server";
    };
    readonly 'original-poster': {
        readonly label: "OP";
        readonly className: "mt-[2.5px] bg-dc-brand-260 text-dc-brand-560";
    };
    readonly staff: {
        readonly label: "Discord Staff";
    };
    readonly 'not-staff': {
        readonly label: "Not Staff";
        readonly className: "bg-dc-notice-background-warning text-dc-notice-text-warning";
    };
};
/** Children stand before the word of the tag. */
export interface AppTagProps extends ComponentProps<'span'> {
    /** The word in the tag, and its color. */
    type?: keyof typeof TYPES;
    /** Draws a check with the tooltip "Verified App". `official` has one with its own tooltip, unless you set `false`. */
    verified?: boolean;
    /** Draws a white tag with blurple text, for a colored background. `original-poster` and `not-staff` keep their own colors. The check stays white, so it cannot be seen on a white tag. */
    inverted?: boolean;
    /** `md` is the tag in messages, `sm` the one in the member list and in direct messages. */
    size?: 'md' | 'sm';
}
export declare function AppTag({ type, verified, inverted, size, className, children, ...props }: AppTagProps): import("react").JSX.Element;
export {};
