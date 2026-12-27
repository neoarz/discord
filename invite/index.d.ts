import type { User } from '../avatar/index.js';
import { type RolePillProps } from '../role-pill/index.js';
import { type EventCardStatusProps } from '../event-card/index.js';
import { type ServerTagDetails } from '../server-tag/index.js';
import { type InviteGame, type InviteServer } from './invite-server.js';
export { InviteChannel, InviteStream, type InviteChannelProps, type InviteStreamProps, type InviteVoiceDetails } from './invite-channel.js';
export { InviteExpired, InviteResolving, type InviteExpiredProps } from './invite-expired.js';
export type { InviteGame, InviteServer } from './invite-server.js';
export { InviteTemplate, type InviteTemplateProps } from './invite-template.js';
export interface InviteProps extends InviteServer {
    /** The name of the server. */
    serverName: string;
    /** The URL of its picture. Without it, the initials are drawn. */
    iconUrl?: string;
    /** The tag of the server, after its name. */
    tag?: ServerTagDetails;
    /** The URL of a picture over the top of the card. */
    banner?: string;
    /** The color of the top when there is no `banner`, as any CSS color. */
    accentColor?: string;
    /** How many members are online. */
    onlineCount: number;
    /** How many members it has. */
    memberCount: number;
    /** When the server was made, such as `Dec 2024`. It is written after Est. */
    established: string;
    /** A few lines about the server, as plain text. */
    description?: string;
    /** The games people play there, the most played one first. Five are drawn, the rest are behind a number. */
    games?: readonly InviteGame[];
    /** Short words about the server, on up to two lines. The rest are behind a number. */
    traits?: readonly InviteTrait[];
    /** The roles you get when you accept the invite. */
    roles?: readonly InviteRole[];
    /** You are a member already. The button then goes to the server. */
    joined?: boolean;
    /** You are a member, but do not have all of its `roles`. The button then says Accept. It needs `joined` and `roles`. */
    missingRoles?: boolean;
    /** New members apply first. The button then says Apply to Join. */
    application?: boolean;
    /** You applied already. The button then says View Application Status. */
    applied?: boolean;
    /** Shows moving dots in the button, while you join. */
    loading?: boolean;
    /** Starts with all of a long card shown. */
    defaultExpanded?: boolean;
    /** Called by the server name on a long card if you have joined. */
    onOpenServer?: () => void;
    /** Called by the button at the bottom, whatever it says. */
    onAction?: () => void;
    /** Classes for the card. */
    className?: string;
}
export interface InviteRole {
    /** The name of the role. */
    readonly name: string;
    /** The color of its dot, or the two or three colors of a gradient. Without it, the dot is gray. */
    readonly color?: RolePillProps['color'];
}
export interface InviteTrait {
    /** The word or two in the pill. */
    readonly label: string;
    /** An emoji before the label, or the URL of a custom one. */
    readonly emoji?: string;
}
export declare function Invite({ serverName, iconUrl, badge, boosts, tag, banner, accentColor, onlineCount, memberCount, established, description, games, traits, roles, joined, missingRoles, application, applied, loading, defaultExpanded, onOpenServer, onAction, className }: InviteProps): import("react").JSX.Element;
export interface InviteCountsProps {
    /** The number after the green dot. */
    onlineCount: number;
    /** The number after the gray dot. */
    memberCount: number;
    /** Classes for the row. */
    className?: string;
}
export declare function InviteCounts({ onlineCount, memberCount, className }: InviteCountsProps): import("react").JSX.Element;
export interface InviteGroupProps {
    /** The name of the group. If it has none, write the names of its people. */
    name: string;
    /** The URL of its picture. Without it, there is none. */
    iconUrl?: string;
    /** Everyone in the group. Their number is written under the name. Three are drawn. With more, there are two and a number. */
    users: readonly User[];
    /** You are in the group already. It turns the button off. */
    joined?: boolean;
    /** You sent the invite. It changes the line at the top. */
    own?: boolean;
    /** Called by Join Group DM, or by the name and picture when already joined. */
    onJoin?: () => void;
    /** Shows moving dots in the button, while you join. */
    loading?: boolean;
    /** Called by the number of members under the name. Discord then lists them. */
    onViewAll?: () => void;
    /** Classes for the card. */
    className?: string;
}
export declare function InviteGroup({ name, iconUrl, users, joined, own, loading, onJoin, onViewAll, className }: InviteGroupProps): import("react").JSX.Element;
export interface InviteFriendProps {
    /** The person whose picture appears beside the username. */
    user: User;
    /** The username shown on both lines, such as `neo`. */
    username: string;
    /** You are friends already. The button then says Send a Message. */
    added?: boolean;
    /** You sent the link. It changes the line at the top and turns the button off. */
    own?: boolean;
    /** Shows moving dots while accepting the friend link. */
    loading?: boolean;
    /** Called by the button, which says Add Friend or Send a Message. */
    onAction?: () => void;
    /** Classes for the card. */
    className?: string;
}
export declare function InviteFriend({ user, username, added, own, loading, onAction, className }: InviteFriendProps): import("react").JSX.Element;
export interface InviteEventProps extends Pick<EventCardStatusProps, 'time' | 'startTime' | 'endTime' | 'recurrence'> {
    /** The name of the event. */
    title: string;
    /** Text about the event, in Discord Markdown. It is cut off after four lines. */
    description?: string;
    /** The color of the time and the icon before it. For members it also picks the button. */
    state?: Exclude<EventCardStatusProps['state'], 'new'>;
    /** The URL of a wide picture over the top. */
    image?: string;
    /** The person who made the event, as a small picture beside the time. */
    user?: User;
    /** How many people are interested. */
    interestedCount: number;
    /** The name of the server. */
    serverName: string;
    /** The URL of the picture of the server. Without it, the initials are drawn. */
    serverIcon?: string;
    /** The name of the channel, or an address. */
    location: string;
    /** The icon before `location`. A live event at an `external` place has a button for its details in place of Join. */
    locationType?: 'voice' | 'stage' | 'external';
    /** You are a member of the server. Without it, the button always says Join. */
    joined?: boolean;
    /** The server badge before the name. */
    badge?: InviteServer['badge'];
    /** You are in the live voice channel or stage. Join becomes Go To Channel. */
    connected?: boolean;
    /** Called when a member opens the details from the card. */
    onOpen?: () => void;
    /** Called when a member clicks the server name or icon. */
    onOpenServer?: () => void;
    /** Called when a member clicks the channel or stage. */
    onOpenChannel?: () => void;
    /** Draws the Interested button in green with a check. It needs `joined`. */
    interested?: boolean;
    /** Called by the button. For Interested, change `interested` then. */
    onAction?: () => void;
    /** Classes for the card. */
    className?: string;
}
export declare function InviteEvent({ title, description, time, startTime, endTime, recurrence, state, image, user, interestedCount, serverName, serverIcon, location, locationType, joined, interested, badge, connected, onOpen, onOpenServer, onOpenChannel, onAction, className }: InviteEventProps): import("react").JSX.Element;
