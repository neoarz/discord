import { type ReactNode } from 'react';
import { type UserProfileCommandDetails, type UserProfileDetails, type UserProfileHiddenProps } from '../user-profile/index.js';
export interface UserProfileSidebarProps extends Omit<UserProfileDetails, 'roles'> {
    /** Asks before it shows someone you blocked or ignored. The rest of the profile is drawn after a click on Yes, show profile. */
    hidden?: UserProfileHiddenProps['reason'];
    /** Called when the profile of someone in `hidden` is shown. */
    onShow?: () => void;
    /** Called by the button Don't show this again, before `onShow`. Needs `hidden` to be `ignored`. */
    onDontShowAgain?: () => void;
    /** The most used commands of an app. Each becomes a button. */
    commands?: readonly UserProfileCommandDetails[];
    /** More cards under the activity, such as a User Profile Wishlist. */
    children?: ReactNode;
    /** Called by the button View Full Profile, and by a click on the picture, the name, the username or View Full Bio. */
    onOpenProfile?: () => void;
    /** Classes for the outer box. */
    className?: string;
}
export declare function UserProfileSidebar({ user, username, status, pronouns, serverTag, colors, banner, bannerColor, badges, customStatus, about, widgets, activity, memberSince, mutualFriends, mutualServers, mutualServerCount, friendship, requestNote, requestApplication, gameRequests, fetchError, onAccept, onIgnore, privateProfile, note, effect, hidden, onShow, onDontShowAgain, commands, onCommand, children, onOpenProfile, friendMenu, moreMenu, onAction, className, }: UserProfileSidebarProps): import("react").JSX.Element;
