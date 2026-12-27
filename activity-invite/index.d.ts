import { type ReactNode } from 'react';
import type { User } from '../avatar/index.js';
import { type IconName } from '../icon/index.js';
export interface ActivityInviteAction {
    /** The text of the button. */
    readonly label: string;
    /** The icon before the text. */
    readonly icon?: IconName;
    /** Turns the button off. */
    readonly disabled?: boolean;
    /** Called by the button. */
    readonly onClick?: () => void;
}
export interface ActivityInviteProps {
    /** The small line at the top, such as `Game Invitation`. An app has none. */
    header?: string;
    /** The name of the game or activity. */
    title: string;
    /** The URL of the square picture beside the title. */
    iconUrl?: string;
    /** The two colors of the background, from the bottom left to the top right. Discord takes them from the icon. */
    colors: readonly [string, string];
    /** The URL of a wide picture over the top. */
    banner?: string;
    /** An activity cover is 16 by 9. A bot banner is 17 by 6. */
    bannerType?: 'activity' | 'bot';
    /** A video of the activity, or a moving picture for a bot. Shown on hover or focus with full motion. */
    animatedBanner?: string;
    /** What the people do. It picks the word after their number, such as `3 Playing`, and the icon before `elapsed`. */
    type?: 'playing' | 'listening' | 'streaming';
    /** The people who take part. Six are drawn. With more, there are five and a number. */
    users?: readonly User[];
    /** How long it has been going on, such as `12:04`. It is only shown together with `details`. */
    elapsed?: string;
    /** A line about the game, such as `Round 3 of 5`. */
    details?: string;
    /** Your own lines under the title, such as `in 1.2K servers` for an app. They replace everything else there. */
    info?: ReactNode;
    /** Says that the game is over, and hides `details`, `elapsed` and `users`. */
    ended?: boolean;
    /** The text of the button. Without it, that is Join, or Play once the game has `ended`. */
    actionLabel?: string;
    /** Why you cannot join, written under the button. It turns the button off. */
    disabledReason?: string;
    /** Turns the button off without a reason, as when it says Joined. */
    disabled?: boolean;
    /** Shows moving dots in the button. */
    loading?: boolean;
    /** More buttons, before the main one. */
    moreActions?: readonly ActivityInviteAction[];
    /** Called by the button at the bottom. */
    onAction?: () => void;
    /** Called when the picture or the title is clicked. It is not called by the button. */
    onOpen?: () => void;
    /** Classes for the card. */
    className?: string;
}
export declare function ActivityInvite({ header, title, iconUrl, colors, banner, bannerType, animatedBanner, type, users, elapsed, details, info, ended, actionLabel, disabledReason, disabled, loading, moreActions, onAction, onOpen, className }: ActivityInviteProps): import("react").JSX.Element;
