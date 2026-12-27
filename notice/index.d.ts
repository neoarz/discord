import type { ComponentProps, ReactNode } from 'react';
import { type IconName } from '../icon/index.js';
declare const VARIANTS: {
    readonly success: "bg-dc-notice-background-positive text-dc-notice-text-positive";
    readonly neutral: "bg-dc-background-surface-high text-dc-text-strong";
    readonly info: "bg-dc-notice-background-info text-dc-notice-text-info";
    readonly warning: "bg-dc-notice-background-warning text-dc-notice-text-warning [&>button]:border-dc-status-warning-text";
    readonly danger: "bg-dc-notice-background-critical text-dc-notice-text-critical";
    readonly brand: "bg-dc-brand-500 text-white";
    readonly 'streamer-mode': "bg-dc-platform-twitch text-white";
    readonly spotify: "flex items-center justify-center bg-dc-platform-spotify text-white [&>button]:top-0 [&>button]:ml-5 [&>svg]:top-0 [&>svg]:-mt-1 [&>svg]:mr-2.5 [&>svg]:size-7";
    readonly 'nitro-basic': "bg-linear-to-l/srgb from-dc-premium-tier-0-purple to-dc-premium-tier-0-blue text-white";
    readonly 'nitro-classic': "bg-linear-to-l/srgb from-dc-premium-tier-1-blue-for-gradients to-dc-premium-tier-1-dark-blue-for-gradients text-white";
    readonly nitro: "bg-linear-to-r/srgb via-[50.24%] from-dc-premium-tier-2-purple-for-gradients via-dc-premium-tier-2-purple-for-gradients-2 to-dc-premium-tier-2-pink-for-gradients text-white";
};
export interface NoticeProps extends ComponentProps<'div'> {
    /** The color, chosen by what the notice is about. */
    variant?: keyof typeof VARIANTS;
    /** An icon before the text. */
    icon?: IconName;
    /** NoticeButtons, after the text. */
    actions?: ReactNode;
    /** Called by the close button, shown only when this is set. */
    onClose?: () => void;
}
/** A thin bar across the top of the window. Discord now uses it for offers, and a GlobalBanner for warnings. */
export declare function Notice({ variant, icon, actions, onClose, className, children, ...props }: NoticeProps): import("react").JSX.Element;
export interface NoticeButtonProps extends ComponentProps<'button'> {
    /** Draws underlined text without a border, for the less important of two. */
    variant?: 'link';
    /** Draws it as if the pointer is over it, for screenshots. */
    hovered?: boolean;
}
export declare function NoticeButton({ variant, hovered, className, ...props }: NoticeButtonProps): import("react").JSX.Element;
export {};
