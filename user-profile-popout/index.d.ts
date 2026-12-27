import { type ReactNode } from 'react';
import { type RoleListRole } from '../role-list/index.js';
import { type UserProfileCommandDetails, type UserProfileDetails, type UserProfileDetailsAction, type UserProfileHiddenProps, type UserProfileNamesProps } from '../user-profile/index.js';
export type UserProfilePopoutAction = UserProfileDetailsAction | 'mod-view' | 'edit-profile' | 'add-role' | 'emoji';
export interface UserProfilePopoutProps extends Omit<UserProfileDetails, 'onAction' | 'memberSince'>, Pick<UserProfileNamesProps, 'usernameAvatar'> {
    /** For your own profile: the button Edit Profile takes the place of the message field, and the status gets a pencil. */
    editable?: boolean;
    /** Whether you can message this person. Set false to omit the field. */
    canMessage?: boolean;
    /** Adds a button for a new role, and a cross on each role. */
    editableRoles?: boolean;
    /** Asks before it shows someone you blocked or ignored. The rest of the profile is drawn after a click on Yes, show profile. */
    hidden?: UserProfileHiddenProps['reason'];
    /** Called when the profile of someone in `hidden` is shown. */
    onShow?: () => void;
    /** Called by the button Don't show this again, before `onShow`. Needs `hidden` to be `ignored`. */
    onDontShowAgain?: () => void;
    /** Adds the button Open in Mod View on the banner. */
    moderator?: boolean;
    /** Content under the names, such as the button Add App. */
    actions?: ReactNode;
    /** The most used commands of an app. Each becomes a button. */
    commands?: readonly UserProfileCommandDetails[];
    /** Content under the activity, such as a User Profile Voice Activity. */
    children?: ReactNode;
    /** Called by the buttons without a field of their own, with the name of what was clicked. */
    onAction?: (action: UserProfilePopoutAction) => void;
    /** Called with the role whose cross was clicked. Needs `editableRoles`. */
    onRemoveRole?: (role: RoleListRole) => void;
    /** Called with the text when you press Enter in the message field. */
    onSend?: (message: string) => void;
    /** Called by a click on the picture, the name, the username or View Full Bio. */
    onOpenProfile?: () => void;
    /** Classes for the profile. */
    className?: string;
}
export declare function UserProfilePopout({ user, username, usernameAvatar, status, pronouns, serverTag, colors, banner, bannerColor, badges, customStatus, about, widgets, activity, roles, mutualFriends, mutualServers, mutualServerCount, friendship, requestNote, requestApplication, gameRequests, fetchError, onAccept, onIgnore, privateProfile, note, effect, editable, canMessage, editableRoles, hidden, onShow, onDontShowAgain, moderator, actions, commands, onCommand, children, onOpenProfile, friendMenu, moreMenu, onAction, onRemoveRole, onSend, className, }: UserProfilePopoutProps): import("react").JSX.Element;
