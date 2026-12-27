import { type ComponentProps, type ReactNode } from 'react';
import type { User } from '../avatar/index.js';
import { type IconName } from '../icon/index.js';
export { ChannelListNotice, type ChannelListNoticeProps } from './channel-list-notice.js';
export { ChannelListAudience, ChannelListUserLimit, ChannelListVoiceUser, type ChannelListUserLimitProps, type ChannelListVoiceUserProps } from './channel-list-voice.js';
export interface ChannelListProps extends ComponentProps<'nav'> {
    /** The name in the bar above the channels. Without it there is no bar, and `badge`, `editable` and `open` do nothing. */
    serverName?: string;
    /** The URL of a wide picture behind the name. */
    banner?: string;
    /** Goes before the name, such as a ServerBadge for a verified server. */
    badge?: ReactNode;
    /** Shows the invite button beside the name. */
    editable?: boolean;
    /** Turns the arrow beside the name up, as while the menu of the server is open. */
    open?: boolean;
    /** Called by the name. Discord opens the menu of the server there. */
    onNameClick?: () => void;
    /** Called by the invite button of `editable`. */
    onInvite?: () => void;
}
export declare function ChannelList({ serverName, banner, badge, editable, open, onNameClick, onInvite, className, children, ...props }: ChannelListProps): import("react").JSX.Element;
export interface ChannelListCategoryProps {
    /** The line above the channels. It folds the category when you click it. */
    name: string;
    /** Shows the plus button that creates a channel. */
    editable?: boolean;
    /** Dims the name. */
    muted?: boolean;
    /** Starts folded. Channels that are selected, connected or have something new stay visible. */
    defaultCollapsed?: boolean;
    /** People in the hidden voice channels, shown below the folded category. Leave out the selected and connected channels. */
    voiceUsers?: readonly User[];
    /** Draws it as if the pointer is over it, for screenshots. */
    hovered?: boolean;
    /** Called when a click folds or unfolds it. */
    onToggle?: (collapsed: boolean) => void;
    /** Called by the plus button of `editable`. */
    onCreate?: () => void;
    /** ChannelListItems, with the voice users and threads that belong to them. */
    children?: ReactNode;
}
export declare function ChannelListCategory({ name, editable, muted, defaultCollapsed, voiceUsers, hovered, onToggle, onCreate, children }: ChannelListCategoryProps): import("react").JSX.Element;
declare const CHANNEL_LABELS: {
    readonly text: "Text";
    readonly voice: "Voice";
    readonly stage: "Stage";
    readonly forum: "Forum";
    readonly media: "Media Channel";
    readonly announcements: "Announcements";
    readonly rules: "Rules";
    readonly app: "App";
    readonly store: "Store";
    readonly linked: "Text (Linked to Game)";
};
export type ChannelListAction = 'chat' | 'invite' | 'edit' | 'status';
export interface ChannelListItemProps {
    /** The name of the channel, without the `#`. It is cut off when it does not fit. */
    name: string;
    /** The kind of channel. It sets the icon and its tooltip. */
    type?: keyof typeof CHANNEL_LABELS;
    /** Adds a lock to the icon, for a channel only some people can see. */
    private?: boolean;
    /** Adds a warning sign to the icon. It takes the place of the lock of `private`. */
    ageRestricted?: boolean;
    /** Draws the icon of a spoiler channel, in place of the lock of `private`. */
    spoiler?: boolean;
    /** Draws only a lock, for a voice channel or stage you see but cannot join. It has no buttons. */
    locked?: boolean;
    /** Draws the row as the open channel. */
    selected?: boolean;
    /** Makes the name and icon bright, for the voice channel you are in. */
    connected?: boolean;
    /** Draws a small mark at the edge and makes the name bright. `muted` hides both, and a voice channel or stage only has them while you are connected. */
    unread?: boolean;
    /** For a server that only notifies about mentions: the mark of `unread` is gray and the name stays gray. */
    onlyMentions?: boolean;
    /** The red number at the right. */
    mentionCount?: number;
    /** Dims the channel, unless it is selected or connected. */
    muted?: boolean;
    /** How long people have been in the voice channel, such as `5:23`. It is green at the right. */
    duration?: string;
    /** Marks an event in green on the icon and, for a voice channel, on the name. */
    live?: boolean;
    /** A second line: the status of a voice channel, in Discord Markdown, or the topic of a stage, as plain text. */
    subtext?: string;
    /** The people in a voice channel. It is drawn only together with `userLimit`. */
    userCount?: number;
    /** How many people fit in a voice channel, drawn in a box beside `userCount`. A selected or locked channel leaves it out. */
    userLimit?: number;
    /** Adds a camera to the limit, when it is there because someone has their camera on. */
    videoLimit?: boolean;
    /** New posts in a forum or media channel, as `3 New`. With `onlyMentions` it is only a gray number. */
    newCount?: number;
    /** A badge at the right: `New` for a channel you have not opened, `Live` when someone shares their screen. */
    badge?: 'New' | 'Live';
    /** Shows the invite and settings buttons while you point at the row. They stay on a selected or connected channel that has nothing else at the right. A connected voice channel without `subtext` gets the line "Set a channel status". */
    editable?: boolean;
    /** Draws it as if the pointer is over it, for screenshots. */
    hovered?: boolean;
    /** Called by a click on the channel, or by Enter or Space while it has the focus. */
    onClick?: () => void;
    /** Called by the buttons of `editable`, with `chat`, `invite` or `edit`, and with `status` by the status of the voice channel you are in. */
    onAction?: (action: ChannelListAction) => void;
}
export declare function ChannelListItem(props: ChannelListItemProps): import("react").JSX.Element;
export interface ChannelListLinkProps extends ComponentProps<'button'> {
    /** Such as `calendar` for Events, `channel-list-magnifying-glass` for Channels & Roles or `sign-post` for Server Guide. */
    icon: IconName;
    /** The text beside the icon. */
    label: string;
    /** Draws the row as the open page. */
    selected?: boolean;
    /** A mark at the left edge, for example when a new event is posted. */
    unread?: boolean;
    /** A gray number at the right, such as how many events there are. Zero draws nothing. */
    count?: number;
    /** Draws it as if the pointer is over it, for screenshots. */
    hovered?: boolean;
}
/** A page of the server above its channels. Children go to the right, such as a Badge. */
export declare function ChannelListLink({ icon, label, selected, unread, count, hovered, children, className, ...props }: ChannelListLinkProps): import("react").JSX.Element;
export declare function ChannelListSeparator(): import("react").JSX.Element;
/** The threads under a channel, joined by a line. Children are ChannelListThreads. */
export declare function ChannelListThreads({ children }: {
    /** A ChannelListThread for each thread of one channel, right after its ChannelListItem. */
    children: ReactNode;
}): import("react").JSX.Element;
export interface ChannelListThreadProps {
    /** The name of the thread. It is cut off when it does not fit. */
    name: string;
    /** Draws the row as the open thread. */
    selected?: boolean;
    /** Draws a small mark at the edge and makes the name bright. `muted` hides both. */
    unread?: boolean;
    /** The red number at the right. */
    mentionCount?: number;
    /** Dims the name, unless the thread is selected. */
    muted?: boolean;
    /** Draws it as if the pointer is over it, for screenshots. */
    hovered?: boolean;
    /** Called by a click on the thread, or by Enter or Space while it has the focus. */
    onClick?: () => void;
}
export declare function ChannelListThread({ name, selected, unread, mentionCount, muted, hovered, onClick }: ChannelListThreadProps): import("react").JSX.Element;
export interface ChannelListSkeletonProps {
    /** Adds a little space at the top, for a list with a banner. */
    banner?: boolean;
}
export declare function ChannelListSkeleton({ banner }: ChannelListSkeletonProps): import("react").JSX.Element;
