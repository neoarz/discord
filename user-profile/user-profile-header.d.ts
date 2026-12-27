import { type ComponentProps, type ReactNode } from 'react';
import { type Status, type User } from '../avatar/index.js';
import { type BadgeListProps } from '../badge-list/index.js';
import { type IconName } from '../icon/index.js';
import { type ServerTagDetails } from '../server-tag/index.js';
export type UserProfileType = 'popout' | 'modal' | 'sidebar';
export interface UserProfileEffectProps {
    /** The URL of the artwork. It starts at the top and fills the width. */
    image: string;
    /** Classes for the layer over the profile, such as other corners. */
    className?: string;
}
export declare function UserProfileEffect({ image, className }: UserProfileEffectProps): import("react").JSX.Element;
export interface UserProfileStatusBubbleProps extends Omit<ComponentProps<'div'>, 'children'> {
    /** The words of the status. Two lines are shown, and the rest opens while you point at it. */
    text?: string;
    /** The emoji before the text, as a Unicode emoji or an image URL. Without a text it is drawn large. */
    emoji?: string;
    /** For your own status: the small buttons edit and clear it, and an empty bubble is a button that says "Add Status". */
    editable?: boolean;
    /** Shows two small buttons while you point at the bubble. Turn it off for apps and previews. */
    interactive?: boolean;
    /** Called by the reaction button on the status of someone else. */
    onReact?: () => void;
    /** Called by the reply button on the status of someone else. */
    onReply?: () => void;
    /** Called by the pencil and by a click on an empty bubble, when it is `editable`. */
    onEdit?: () => void;
    /** Called by the trash button, when it is `editable`. */
    onClear?: () => void;
}
export declare function UserProfileStatusBubble({ text, emoji, editable, interactive, onReact, onReply, onEdit, onClear, className, 'aria-label': label, ...props }: UserProfileStatusBubbleProps): import("react").JSX.Element | null;
export interface UserProfileActionButtonProps extends ComponentProps<'button'> {
    /** The white picture in the button. */
    icon: IconName;
    /** The tooltip, also read by screen readers. */
    label: string;
    /** A ContextMenu that opens beside the button when you click it. */
    menu?: ReactNode;
}
export declare function UserProfileActionButton({ icon, label, menu, className, ...props }: UserProfileActionButtonProps): import("react").JSX.Element;
export interface UserProfileHeaderProps {
    /** The form of the profile, which decides all sizes. Use the same as on the User Profile around it. */
    type: UserProfileType;
    /** Whose picture is on the banner, with their avatar decoration. */
    user: User;
    /** The dot on the picture, with a tooltip that names it. Without one there is no dot. */
    status?: Status;
    /** The URL of the banner picture. It goes before `bannerColor`. */
    banner?: string;
    /** Any CSS color for a banner without a picture. With `colors` on the profile, Discord uses the first of them. Without this, it is the main color of the avatar, as in Discord. */
    bannerColor?: string;
    /** Set it when the User Profile around it has `colors`, so that everything lines up with the colored edge. */
    themed?: boolean;
    /** The User Profile Status Bubble beside the picture. */
    bubble?: ReactNode;
    /** The User Profile Action Buttons at the top right. */
    actions?: ReactNode;
    /** Called when the picture is clicked. */
    onAvatarClick?: () => void;
    /** Classes for the outer box. */
    className?: string;
}
export declare function UserProfileHeader({ type, user, status, banner, bannerColor, themed, bubble, actions, onAvatarClick, className }: UserProfileHeaderProps): import("react").JSX.Element;
export type UserProfileNamesAction = 'note' | 'server-tag' | 'badge' | 'edit-badges' | 'all-badges';
export interface UserProfileNamesProps extends Pick<BadgeListProps, 'badges'> {
    /** The person. Their name is the large line in their `nameStyle`, with a tag after it for an app. */
    user: User;
    /** The unique name below the large one. */
    username: string;
    /** The URL of their usual picture, drawn before the username when they have another one in this server. */
    usernameAvatar?: string;
    /** The pronouns after the username. */
    pronouns?: string;
    /** The [Server Tag](/components/server-tag) in the row of the username. */
    serverTag?: ServerTagDetails;
    /** Lets the badges be changed, as on your own profile. */
    editable?: boolean;
    /** Adds a button for a note beside the name, visible while you point at the profile. */
    notable?: boolean;
    /** Your note, as the tooltip of the note button. Without one it offers to add a note. */
    note?: string;
    /** `lg` has a larger name, for the full profile. */
    size?: 'sm' | 'lg';
    /** Called when the name or username is clicked. */
    onClick?: () => void;
    /** Called by the note button, a badge, the pencil of the badges, and the number of badges that are not drawn. */
    onAction?: (action: UserProfileNamesAction) => void;
    /** Classes for the outer box. */
    className?: string;
}
export declare function UserProfileNames({ user, username, usernameAvatar, pronouns, serverTag, badges, editable, notable, note, size, onClick, onAction, className }: UserProfileNamesProps): import("react").JSX.Element;
