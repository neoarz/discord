import type { ComponentProps, ReactNode } from 'react';
import { type Status, type User } from '../avatar/index.js';
import { type DisplayNameStyle } from '../display-name/index.js';
import { type IconName } from '../icon/index.js';
import { type TooltipSide } from '../tooltip/index.js';
export interface ChannelHeaderProps extends ComponentProps<'header'> {
    /** The name of the channel, page, person or group. It stays on one line and gets no dots when it does not fit. */
    name: string;
    /** The icon before the name, such as `thread`, `forum`, `voice-normal`, `friends` or `text-lock`. */
    icon?: IconName;
    /** For a page such as Friends: the icon stands further in, and content that does not fit scrolls sideways. */
    page?: boolean;
    /** The URL of a small round picture, for a person or group. It replaces the icon. */
    avatar?: string;
    /** Members of a group conversation. The name and picture open Edit Group. The first two pictures stand in for a missing `avatar`. */
    group?: readonly User[];
    /** A person's status or activity next to their name. */
    activity?: ReactNode;
    /** The dot on the avatar. */
    status?: Status;
    /** Draws a phone in place of the dot, for someone who is `online` there. */
    mobile?: boolean;
    /** Only the font of a person's Nitro name is used here. */
    nameStyle?: DisplayNameStyle;
    /** The channel a thread or post belongs to, before the name. `icon` is then the icon of that channel. */
    parentName?: string;
    /** Adds a lock to the thread icon after `parentName`. */
    privateThread?: boolean;
    /** Shows the Follow button of an announcement channel and handles its click. */
    onFollow?: () => void;
    /** The gray text after the name, in Discord Markdown. It stays on one line and is cut off. */
    topic?: string;
    /** Goes after the name and topic, such as the tabs of the Friends page. */
    controls?: ReactNode;
    /** Called with `parent`, `name` or `topic` by a click on that text. With it, the name gets a hand too. */
    onAction?: (action: ChannelHeaderAction) => void;
}
export type ChannelHeaderAction = 'parent' | 'name' | 'topic';
/** Children go in the toolbar on the right. */
export declare function ChannelHeader({ name, icon, page, avatar, group, activity, status, mobile, nameStyle, parentName, privateThread, onFollow, topic, controls, onAction, className, children, ...props }: ChannelHeaderProps): import("react").JSX.Element;
export interface ChannelHeaderButtonProps extends ComponentProps<'button'> {
    /** The icon of the button. */
    icon: IconName;
    /** The tooltip and accessible name. */
    label: string;
    /** The side of the button the tooltip is on. */
    side?: TooltipSide;
    /** Makes the icon bright, such as for a member list that is open. */
    selected?: boolean;
    /** Draws a blue dot on the corner, for something new. */
    unread?: boolean;
    /** A small red number on the corner, such as on the inbox. Zero draws nothing. */
    count?: number;
    /** Draws it as if the pointer is over it, for screenshots. */
    hovered?: boolean;
}
export declare function ChannelHeaderButton({ icon, label, side, selected, unread, count, hovered, className, ...props }: ChannelHeaderButtonProps): import("react").JSX.Element;
export declare function ChannelHeaderSeparator(): import("react").JSX.Element;
