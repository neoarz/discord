import { type ComponentProps, type ReactNode } from 'react';
import { type Status, type User } from '../avatar/index.js';
import { type IconName } from '../icon/index.js';
import { type NameplateProps } from '../nameplate/index.js';
export declare function MemberList({ className, ...props }: ComponentProps<'aside'>): import("react").JSX.Element;
export interface MemberListGroupProps {
    /** The name of a role, or Online or Offline. */
    name: string;
    /** How many members the group has, after the name. It is not counted from the children. */
    count: number;
    /** The URL of the role icon, before the name. */
    image?: string;
    /** The MemberListItems of the group. */
    children: ReactNode;
}
export declare function MemberListGroup({ name, count, image, children }: MemberListGroupProps): import("react").JSX.Element;
export interface MemberListItemProps {
    /** The picture and name. Its `color`, `nameStyle`, `app` and `decoration` are drawn too. */
    user: User;
    /** The dot on the picture. `offline` has no dot and fades the row until you point at it. */
    status?: Status;
    /** The line under the name: a custom status, a game or a voice channel. */
    activity?: ReactNode;
    /** A small green icon before the activity, such as `game-controller`. */
    activityIcon?: IconName;
    /** Use the name effect and owner label of a group conversation. */
    group?: boolean;
    /** Draws the crown of the owner. `lostPermission` hides it. */
    owner?: boolean;
    /** Draws the Boost gem. Its tooltip shows this date, such as `Mar 3, 2025`. */
    boostingSince?: string;
    /** Strikes through the name, for a member who cannot see the channel. This text is its tooltip. */
    lostPermission?: string;
    /** Draws three dots in the place of the status. It needs a `status` other than `offline`. */
    typing?: boolean;
    /** Draws a phone in place of the dot, for someone who is `online` there. */
    mobile?: boolean;
    /** A Nameplate behind the row. */
    nameplate?: Pick<NameplateProps, 'color' | 'image' | 'movingImage' | 'nameWidth'>;
    /** Draws the row as if the profile of the member is open. */
    selected?: boolean;
    /** Draws it as if the pointer is over it, for screenshots. */
    hovered?: boolean;
    /** Called by a click on the row, or by Enter or Space while it has the focus. */
    onClick?: () => void;
    /** Goes right after the name, such as a ServerTag. */
    children?: ReactNode;
}
export declare function MemberListItem({ user, status, activity, activityIcon, group, owner, boostingSince, lostPermission, typing, mobile, nameplate, selected, hovered, onClick, children }: MemberListItemProps): import("react").JSX.Element;
export declare function MemberListSkeleton(): import("react").JSX.Element;
