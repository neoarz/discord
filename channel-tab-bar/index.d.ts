import { type ComponentProps } from 'react';
import { type ChannelType } from '../channel-icon/index.js';
import { type IconName } from '../icon/index.js';
export interface ChannelTabBarProps extends ComponentProps<'div'> {
    /** Called by the plus button after the last tab. */
    onAdd?: () => void;
    /** How many tabs can be open. With that many, the plus button is off and its tooltip says why. */
    limit?: number;
}
/** Children are ChannelTabBarTabs. It goes into the `tabs` of a TitleBar with `size="lg"`. */
export declare function ChannelTabBar({ onAdd, limit, className, children, ...props }: ChannelTabBarProps): import("react").JSX.Element;
export interface ChannelTabBarTabProps {
    /** The name of the channel, person or page. */
    name: string;
    /** The server of a channel. Its icon stands first, and its name is in the tooltip. */
    serverName?: string;
    /** The picture of the server. Without one, the initials of `serverName` are drawn. */
    iconUrl?: string;
    /** The kind of channel, drawn as a small icon before the name. */
    type?: ChannelType;
    /** Adds a lock to a private channel's icon. */
    private?: boolean;
    /** Shows a warning on the channel icon. */
    ageRestricted?: boolean;
    /** Shows the icon of a spoiler channel. */
    spoiler?: boolean;
    /** The round picture of a person or group. */
    avatar?: string;
    /** An icon for a page, such as `friends`. */
    icon?: IconName;
    /** The tab you look at. It gets a background, and hides what is unread. */
    selected?: boolean;
    /** Draws a pin in place of the picture. The button at the end becomes "Tab actions" in place of "Close Tab". */
    pinned?: boolean;
    /** Draws a white dot, unless there are mentions or someone is typing. */
    unread?: boolean;
    /** The number in the red badge. It hides the dots. */
    mentionCount?: number;
    /** Draws three moving dots, unless there are mentions. */
    typing?: boolean;
    /** How long you have been in the voice channel, such as "12:04". Needs `connected`, and is hidden in a narrow tab. */
    duration?: string;
    /** You are in this voice channel. Its icon turns green. */
    connected?: boolean;
    /** Someone shares their screen in it. A screen takes the place of the channel icon. */
    live?: boolean;
    /** Draws it as if the pointer is over it, for screenshots. */
    hovered?: boolean;
    /** Called when you click the tab. */
    onClick?: () => void;
    /** Called by "Close Tab" or by a middle click on the tab. */
    onClose?: () => void;
    /** Called by "Tab actions", the button at the end of a pinned tab. Discord opens a menu there. */
    onMore?: () => void;
}
export declare function ChannelTabBarTab({ name, serverName, iconUrl, type, private: isPrivate, ageRestricted, spoiler, avatar, icon, selected, pinned, unread, mentionCount, typing, duration, connected, live, hovered, onClick, onClose, onMore }: ChannelTabBarTabProps): import("react").JSX.Element;
