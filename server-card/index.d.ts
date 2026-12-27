import type { ComponentProps } from 'react';
import { type ServerBadgeProps } from '../server-badge/index.js';
import { Skeleton } from '../skeleton/index.js';
declare const SIZES: {
    readonly sm: {
        readonly card: "h-[258px] w-50 cursor-default border-0 bg-dc-background-surface-high shadow-[var(--dc-shadow-border),var(--dc-shadow-high)] dc-light:shadow-[0_0_0_1px_color-mix(in_srgb,var(--dc-primary-300)_30%,transparent),0_4px_4px_0_#00000014] disabled:opacity-40";
        readonly mask: "bg-dc-background-mod-normal dc-light:bg-dc-background-surface-high";
        readonly image: "h-28";
        readonly icon: "-bottom-[18px]";
        readonly details: "px-3 pt-7 pb-3";
        readonly description: "my-2 line-clamp-3 wrap-break-word";
    };
    readonly md: {
        readonly card: "min-h-62 border-0 bg-dc-background-mod-normal disabled:*:opacity-50";
        readonly mask: "bg-dc-background-mod-normal";
        readonly image: "h-27";
        readonly icon: "-bottom-[29px]";
        readonly details: "px-4 pt-[33px] pb-4";
        readonly description: "mt-1 mb-4 line-clamp-2";
    };
    readonly lg: {
        readonly card: "h-[322px] disabled:opacity-50 enabled:group-dc-hover/preview:border-dc-border-strong enabled:group-dc-hover/preview:bg-dc-background-surface-high enabled:group-dc-hover/preview:shadow-dc-low";
        readonly mask: "bg-dc-background-base-low group-enabled/card:group-dc-hover/preview:bg-dc-background-surface-high";
        readonly image: "h-[146px]";
        readonly icon: "-bottom-[23px]";
        readonly details: "px-4 pt-7 pb-4";
        readonly description: "mt-1 mb-4 line-clamp-3 text-ellipsis";
    };
};
export interface ServerCardProps extends Omit<ComponentProps<'button'>, 'children'> {
    /** The bold line. It is cut off when it does not fit. */
    name: string;
    /** The text under the name, cut off after two lines in `md` and three in the other sizes. */
    description?: string;
    /** The URL of the server icon. Without it, `sm` and `md` draw the initials of the name, and `lg` the empty frame that Discord leaves there. */
    iconUrl?: string;
    /** The URL of the wide picture at the top. Without it, Discord's own pattern is drawn. */
    image?: string;
    /** The number after the green dot. */
    onlineCount?: number;
    /** The number after the gray dot, or after a person in `md`. */
    memberCount?: number;
    /** The sign before the name of a server Discord has checked, or of a Student Hub. */
    badge?: ServerBadgeProps['type'];
    /** `lg` is for the Discover page, `md` for a place beside an app, and `sm` for a row of 200 pixel cards. */
    size?: keyof typeof SIZES;
    /** Draws moving dots over the card while the server is being opened. `sm` becomes a placeholder. It cannot be clicked. */
    loading?: boolean;
    /** Draw the hover state, for screenshots. */
    hovered?: boolean;
    /** Open the server profile from the top corner of a large card. */
    onPreview?: () => void;
}
export declare function ServerCard({ name, description, iconUrl, image, onlineCount, memberCount, badge, size, loading, hovered, onPreview, className, disabled, ...props }: ServerCardProps): import("react").JSX.Element;
export declare function ServerCardSkeleton({ className, ...props }: Omit<ComponentProps<typeof Skeleton>, 'type'>): import("react").JSX.Element;
export interface ServerCardJoinHubProps extends Omit<ComponentProps<'div'>, 'children'> {
    /** Offers another hub, for someone who is already in one. */
    joined?: boolean;
    /** Called by the button at the bottom. */
    onJoin?: () => void;
}
export declare function ServerCardJoinHub({ joined, onJoin, className, ...props }: ServerCardJoinHubProps): import("react").JSX.Element;
export {};
