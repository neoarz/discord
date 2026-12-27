import { type ComponentProps, type MouseEventHandler, type ReactNode } from 'react';
import { type Status, type User } from '../avatar/index.js';
import { type NameplateProps } from '../nameplate/index.js';
import { type ServerBadgeProps } from '../server-badge/index.js';
import { type ServerTagDetails } from '../server-tag/index.js';
export interface MutualListServer {
    /** The server name. Its initials are the picture when there is no `image`. */
    readonly name: string;
    /** The URL of the server icon. */
    readonly image?: string;
    /** The badge on the corner of the server icon. */
    readonly badge?: ServerBadgeProps['type'];
    /** The person's name in this server, below the server name. Set it when it is different. */
    readonly nickname?: string;
    /** Their usual name, shown beside a server picture without a nickname. */
    readonly displayName?: string;
    /** The URL of the person's picture in this server, before their name. */
    readonly avatar?: string;
}
export declare function MutualList({ className, ...props }: ComponentProps<'div'>): import("react").JSX.Element;
interface RowProps {
    /** Draws the row as if the pointer is over it. */
    hovered?: boolean;
    /** Called when the row is clicked. */
    onClick?: MouseEventHandler<HTMLButtonElement>;
}
export interface MutualListFriendProps extends RowProps {
    /** The friend, with their picture, its decoration and their name in the font of their `nameStyle`. A `movingDecoration` moves while you point at the row. */
    user: User;
    /** The dot on the picture. */
    status?: Status;
    /** The small line under the name, usually an [Activity Line](/components/activity-line). */
    subtext?: ReactNode;
    /** The [Server Tag](/components/server-tag) after the name. */
    serverTag?: ServerTagDetails;
    /** The [Nameplate](/components/nameplate) behind the row, only drawn while you point at it. */
    nameplate?: Pick<NameplateProps, 'color' | 'image' | 'movingImage'>;
}
export declare function MutualListFriend({ user, status, subtext, serverTag, nameplate, hovered, onClick }: MutualListFriendProps): import("react").JSX.Element;
export interface MutualListServerItemProps extends RowProps {
    /** The server to draw, with the person's name in it. */
    server: MutualListServer;
}
export declare function MutualListServerItem({ server: { name, image, badge, nickname, avatar, displayName }, hovered, onClick }: MutualListServerItemProps): import("react").JSX.Element;
export interface MutualListSkeletonProps {
    /** The number of rows. Discord draws one for each friend, or ten. */
    count?: number;
    /** Rows for servers, with a square in place of the circle. */
    type?: 'friend' | 'server';
}
export declare function MutualListSkeleton({ count, type }: MutualListSkeletonProps): import("react").JSX.Element[];
export interface MutualListEmptyProps {
    /** The first line, in the stronger color. */
    title: string;
    /** A smaller text below the title. */
    children?: ReactNode;
    /** Classes for the texts. */
    className?: string;
}
export declare function MutualListEmpty({ title, children, className }: MutualListEmptyProps): import("react").JSX.Element;
export interface MutualListSummaryProps {
    /** The friends in common. The first three are drawn as small pictures. */
    friends?: readonly User[];
    /** The number to write, when not everyone is in `friends`. */
    friendCount?: number;
    /** The servers in common. The first three icons are drawn, but only when there are no friends in common. */
    servers?: readonly MutualListServer[];
    /** The number to write, when not all are in `servers`. */
    serverCount?: number;
    /** Called by a click on one of the two parts. Discord opens the full profile at this list. */
    onSelect?: (list: 'friends' | 'servers') => void;
    /** Classes for the line. */
    className?: string;
}
export declare function mutualListLabel(count: number, noun: 'Friend' | 'Server'): string;
export declare function MutualListSummary({ friends, friendCount, servers, serverCount, onSelect, className }: MutualListSummaryProps): import("react").JSX.Element | null;
export {};
