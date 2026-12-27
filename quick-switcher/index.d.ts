import { type ComponentProps } from 'react';
import { type Status, type User } from '../avatar/index.js';
import { type ChannelType } from '../channel-icon/index.js';
import { type IconName } from '../icon/index.js';
type ChannelItemType = Extract<ChannelType, 'text' | 'voice' | 'stage' | 'forum' | 'media' | 'announcements' | 'rules' | 'app' | 'thread'>;
declare const PLATFORM_ICONS: {
    readonly desktop: "screen";
    readonly mobile: "mobile-phone";
    readonly console: "game-controller";
    readonly roblox: "roblox-neutral";
};
export interface QuickSwitcherItem {
    /** Tells the items apart. Each one needs its own. */
    readonly id: string;
    /** What it is. It sets the icon, and which symbol finds it. */
    readonly type: ChannelItemType | 'server' | 'user' | 'group' | 'game' | 'page';
    /** The name of the channel, person, server or game. Typing searches in it. */
    readonly name: string;
    /** Other words that find it. */
    readonly keywords?: readonly string[];
    /** Small text after the name: the category of a channel, or the username of a person. Servers say "Server" and games "Game Profile" without it. */
    readonly note?: string;
    /** Text on the right, such as the server of a channel. */
    readonly detail?: string;
    /** The URL of an avatar, a server icon or a game icon. Without one, an icon for the `type` is drawn, or the initials of a server. */
    readonly image?: string;
    /** The icon of a `page`, such as `shop`, `quests`, `nitro-wheel` or `settings`. */
    readonly icon?: IconName;
    /** The dot on the avatar of a person, or `online` for a group with somebody online. It needs `image`. */
    readonly status?: Status;
    /** Draws a phone in place of the dot, for someone who is `online` there. */
    readonly mobile?: boolean;
    /** Only some people see this channel. Adds a lock to its icon. */
    readonly private?: boolean;
    /** Shows a warning on the channel icon. */
    readonly ageRestricted?: boolean;
    /** Shows the icon of a spoiler channel. */
    readonly spoiler?: boolean;
    /** Makes the name brighter. */
    readonly unread?: boolean;
    /** The number in a red badge after the name. */
    readonly mentionCount?: number;
    /** The people in a voice channel, as small avatars after the name. At most four are drawn. */
    readonly voiceUsers?: readonly User[];
    /** Where you can play a game, as icons on the right. With `roblox`, the others are hidden. */
    readonly platforms?: readonly (keyof typeof PLATFORM_ICONS)[];
}
export interface QuickSwitcherProps {
    /** Everything that can be found. */
    items: readonly QuickSwitcherItem[];
    /** The items shown before anything is typed, under "Previous Channels". */
    previous?: readonly QuickSwitcherItem[];
    /** Channels with drafts, most recent first. */
    drafts?: readonly QuickSwitcherItem[];
    /** Channels with mentions, most recent first. */
    mentionChannels?: readonly QuickSwitcherItem[];
    /** Other unread channels in the open server. */
    unread?: readonly QuickSwitcherItem[];
    /** Shows the first-use instructions and arrows above the switcher. */
    showTutorial?: boolean;
    /** The name of the open server, in the line above the results of an `@` search. It does not filter them. */
    serverName?: string;
    /** The text in the field at first. Start it with a symbol, such as `#`, to show one kind of result. */
    defaultQuery?: string;
    /** Puts the cursor in the field when it appears. */
    autoFocus?: boolean;
    /** Called with the item you click, or the marked one when you press Enter. */
    onSelect?: (item: QuickSwitcherItem) => void;
    /** Called by Alt+Enter instead of selecting the item. Discord opens its context menu. */
    onAltEnter?: (item: QuickSwitcherItem) => void;
    /** Called by Ctrl or Cmd with K or T, and by Escape with an empty field. */
    onDismiss?: () => void;
    /** Classes for the window. */
    className?: string;
}
/** Discord's Ctrl+K window. Put it in a ModalLayer to open it over a page. */
export declare function QuickSwitcher(props: QuickSwitcherProps): import("react").JSX.Element;
export declare function QuickSwitcherButton({ className, children, ...props }: ComponentProps<'button'>): import("react").JSX.Element;
export {};
