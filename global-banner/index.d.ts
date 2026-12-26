import { type ComponentProps, type ReactNode } from 'react';
import { type IconName } from '../icon/index.js';
declare const VARIANTS: {
    readonly info: {
        readonly icon: "circle-information";
        readonly boxClass: "bg-dc-background-feedback-info text-dc-text-overlay-light";
    };
    readonly warning: {
        readonly icon: "warning";
        readonly boxClass: "bg-dc-background-feedback-warning text-dc-text-overlay-dark";
    };
    readonly danger: {
        readonly icon: "circle-error";
        readonly boxClass: "bg-dc-background-feedback-critical text-dc-text-overlay-light";
    };
    readonly success: {
        readonly icon: "voice-normal";
        readonly boxClass: "bg-dc-control-connected-background text-dc-text-overlay-light";
    };
    readonly promotion: {
        readonly icon: undefined;
        readonly boxClass: "bg-[linear-gradient(#0003,#0003),linear-gradient(to_right,var(--dc-brand-gradient-blurple),var(--dc-brand-gradient-blurple-dark))] text-dc-text-overlay-light";
    };
    readonly nitro: {
        readonly icon: undefined;
        readonly boxClass: "bg-[linear-gradient(to_right,var(--dc-global-banner-nitro-start),var(--dc-global-banner-nitro-middle)_var(--dc-nitro-middle,50%),var(--dc-global-banner-nitro-end))] dc-light:[--dc-nitro-middle:51.9%] text-dc-global-banner-nitro-text";
    };
};
export interface GlobalBannerProps extends Omit<ComponentProps<'div'>, 'title'> {
    /** The color and the icon, chosen by what the banner is about. */
    variant?: keyof typeof VARIANTS;
    /** A bold text before the message. */
    title?: string;
    /** A link after the message. */
    link?: ReactNode;
    /** Time left on an offer, such as `02:30`. Only drawn with the variants `promotion` and `nitro`. */
    countdown?: string;
    /** Takes the place of the icon of the variant. `promotion` and `nitro` have none of their own. */
    icon?: IconName;
    /** A picture in place of the icon, at most 96 by 32 pixels. */
    image?: string;
    /** Small Buttons after the text: `overlay-primary` first, then `overlay-secondary`. */
    actions?: ReactNode;
    /** Called after the banner has slid away. The close button is shown only when this is set. */
    onClose?: () => void;
}
export declare function GlobalBanner({ variant, title, link, countdown, icon, image, actions, onClose, className, children, ...props }: GlobalBannerProps): import("react").JSX.Element;
export {};
