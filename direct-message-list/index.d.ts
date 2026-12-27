import { type ComponentProps, type ReactNode } from 'react';
import { type Status, type User } from '../avatar/index.js';
import { type IconName } from '../icon/index.js';
import { type NameplateProps } from '../nameplate/index.js';
import { type ServerTagDetails } from '../server-tag/index.js';
/** Put a QuickSwitcherButton first, then links, a separator, the heading and the conversations. */
export declare function DirectMessageList({ className, ...props }: ComponentProps<'nav'>): import("react").JSX.Element;
export declare function DirectMessageListEmpty(): import("react").JSX.Element;
export interface DirectMessageListLinkProps extends ComponentProps<'button'> {
    /** Such as `friends`, `nitro-wheel`, `shop` or `quests`. */
    icon: IconName;
    /** The text beside the icon. */
    label: string;
    /** Draws the row as the open page. */
    selected?: boolean;
    /** A red number at the right, for friend or message requests that wait for you. Zero draws nothing. */
    count?: number;
    /** Draws it as if the pointer is over it, for screenshots. */
    hovered?: boolean;
}
/** Children go to the right, such as a Badge. */
export declare function DirectMessageListLink({ icon, label, selected, count, hovered, children, className, ...props }: DirectMessageListLinkProps): import("react").JSX.Element;
export declare function DirectMessageListSeparator(): import("react").JSX.Element;
export interface DirectMessageListHeaderProps {
    /** The text of the heading. */
    children?: ReactNode;
    /** Called by the plus button, Create Message. */
    onCreate?: () => void;
    /** Called by the button with three dots, which is shown while you point at the heading. */
    onMore?: () => void;
}
export declare function DirectMessageListHeader({ children, onCreate, onMore }: DirectMessageListHeaderProps): import("react").JSX.Element;
declare const MARKS: {
    readonly pinned: {
        readonly icon: "pin";
        readonly label: "Pinned";
    };
    readonly ignored: {
        readonly icon: "eye-slash";
        readonly label: "Ignored";
    };
    readonly blocked: {
        readonly icon: "deny";
        readonly label: "Blocked";
    };
};
interface DirectMessageListRowProps {
    /** The line under the name: a custom status, an activity or the number of members. */
    subtext?: ReactNode;
    /** A small green icon before the subtext, such as `game-controller`. */
    activityIcon?: IconName;
    /** Draws the row as the open conversation. */
    selected?: boolean;
    /** Draws a small mark at the edge and makes the name bright. The name stays gray when the row is muted. */
    unread?: boolean;
    /** A red number at the right. Discord shows it in the server list instead, and only `unread` here. */
    mentionCount?: number;
    /** Dims the picture until you point at the row or select it. */
    muted?: boolean;
    /** A small icon at the right. `ignored` and `blocked` also dim the picture, as `muted` does. */
    mark?: keyof typeof MARKS;
    /** Draws three dots in the place of the status. */
    typing?: boolean;
    /** Draws it as if the pointer is over it, with the close button, for screenshots. */
    hovered?: boolean;
    /** Called by a click on the row, but not on the button at its right. */
    onClick?: () => void;
    /** Called by the cross that is shown while you point at the row. */
    onClose?: () => void;
}
export interface DirectMessageListItemProps extends DirectMessageListRowProps {
    /** The picture and name. Its `nameStyle` and `decoration` are drawn, but its `color` is not. */
    user: User;
    /** The dot on the picture. `official` hides it. */
    status?: Status;
    /** Draws a phone in place of the dot, for someone who is `online` there. */
    mobile?: boolean;
    /** For a message from Discord itself: draws the Official tag, and a subtext if you set none. */
    official?: boolean;
    /** Draws the App tag when `user` is an app. Discord leaves it out in this list. */
    showAppTag?: boolean;
    /** A ServerTag after the name. */
    serverTag?: ServerTagDetails;
    /** A Nameplate behind the row, shown while the row is selected or you point at it. */
    nameplate?: Pick<NameplateProps, 'color' | 'image' | 'movingImage' | 'nameWidth'>;
    /** Called by a Wave button, for a new friend. The button takes the place of the cross and is always shown. */
    onWave?: () => void;
}
export declare function DirectMessageListItem({ user, status, mobile, official, showAppTag, subtext, ...props }: DirectMessageListItemProps): import("react").JSX.Element;
export interface DirectMessageListGroupProps extends DirectMessageListRowProps {
    /** The name of the group, or the names of its people. */
    name: string;
    /** How many people are in the group, with you. It is the subtext if you set none. */
    memberCount: number;
    /** The URL of the picture of the group. Without one, the first two `users` are drawn, or a default group picture if there are fewer than two. */
    image?: string;
    /** The people whose pictures are drawn when there is no `image`. Only the first two are used. */
    users?: readonly User[];
    /** Draws the green dot, when somebody in the group is online. */
    status?: 'online';
}
export declare function DirectMessageListGroup({ name, memberCount, image, users, status, subtext, ...props }: DirectMessageListGroupProps): import("react").JSX.Element;
export {};
