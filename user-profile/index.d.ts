import type { ComponentProps, ReactNode } from 'react';
import type { Status, User } from '../avatar/index.js';
import type { BadgeListBadge } from '../badge-list/index.js';
import type { MutualListServer } from '../mutual-list/index.js';
import type { RoleListRole } from '../role-list/index.js';
import type { UserProfileNamesAction, UserProfileNamesProps, UserProfileStatusBubbleProps, UserProfileType } from './user-profile-header.js';
import type { UserProfileActivityProps, UserProfileMemberSinceProps, UserProfileFriendRequestProps, UserProfileRequestApplication } from './user-profile-sections.js';
import type { USER_PROFILE_FRIEND_BUTTONS } from './user-profile-friend-button.js';
import { type UserProfileColors } from './user-profile-theme.js';
export { UserProfileEffect, UserProfileStatusBubble, UserProfileActionButton, UserProfileHeader, UserProfileNames } from './user-profile-header.js';
export type { UserProfileNamesAction, UserProfileType, UserProfileStatusBubbleProps, UserProfileActionButtonProps, UserProfileHeaderProps, UserProfileNamesProps } from './user-profile-header.js';
export { UserProfileFriendRequest, UserProfileSection, UserProfileCard, UserProfileProvisional, UserProfileAbout, UserProfileActivity, UserProfileVoiceActivity, UserProfileStreamActivity, UserProfileCommands, UserProfileCommand, UserProfilePermission, UserProfileHidden, UserProfileHiddenNotice, UserProfileGameCollection, UserProfileWishlist, UserProfileMemberSince, UserProfileConnections, UserProfileNote, UserProfileMessageField } from './user-profile-sections.js';
export type { UserProfileRequestApplication, UserProfileActivityAction, UserProfileMessageFieldProps, UserProfileProvisionalProps, UserProfileFriendRequestProps, UserProfileSectionProps, UserProfileAboutProps, UserProfileActivityProps, UserProfileVoiceActivityProps, UserProfileStreamActivityProps, UserProfileCommandDetails, UserProfileCommandsProps, UserProfileCommandProps, UserProfilePermissionProps, UserProfileHiddenProps, UserProfileGameCollectionProps, UserProfileWishlistProps, UserProfileMemberSinceProps, UserProfileConnection, UserProfileConnectionDetail, UserProfileConnectionsProps } from './user-profile-sections.js';
export { USER_PROFILE_FRIEND_BUTTONS } from './user-profile-friend-button.js';
export type { UserProfileColors } from './user-profile-theme.js';
export type UserProfileDetailsAction = UserProfileNamesAction | 'friend' | 'more' | 'unignore' | 'mutual-friends' | 'mutual-servers';
export interface UserProfileDetails extends Pick<UserProfileNamesProps, 'pronouns' | 'serverTag'> {
    /** The person. Their picture is on the banner, and their name is the large line. */
    user: User;
    /** The unique name below the large one. */
    username: string;
    /** The dot on the picture, with a tooltip that names it. */
    status?: Status;
    /** The two colors of a Nitro profile, both as `#rrggbb`. They run from top to bottom. */
    colors?: UserProfileColors;
    /** The URL of the banner picture. It goes before `bannerColor`. */
    banner?: string;
    /** Any CSS color for a banner without a picture. Without it, the banner has the first of `colors`, or else the main color of the avatar, as in Discord. */
    bannerColor?: string;
    /** The badges after the username. Six are drawn, then a number for the rest. An app shows all of them. */
    badges?: readonly BadgeListBadge[];
    /** The status in the bubble beside the picture. */
    customStatus?: Pick<UserProfileStatusBubbleProps, 'text' | 'emoji' | 'onReact' | 'onReply' | 'onEdit' | 'onClear'>;
    /** The About Me text, in Discord Markdown. It is cut after three lines. */
    about?: string;
    /** Cards above the activity, such as a User Profile Game Collection. */
    widgets?: ReactNode;
    /** What the person is doing right now, as a card. */
    activity?: UserProfileActivityProps;
    /** The roles in the server, on up to two lines. */
    roles?: readonly RoleListRole[];
    /** When they joined. */
    memberSince?: UserProfileMemberSinceProps;
    /** The friends in common: up to three pictures and the number. */
    mutualFriends?: readonly User[];
    /** The servers in common. Their icons are only drawn when there are no `mutualFriends`. */
    mutualServers?: readonly MutualListServer[];
    /** The number of servers to write, when not all are in `mutualServers`. */
    mutualServerCount?: number;
    /** Your note about them, in the tooltip of the button that appears beside the name while you point at the profile. */
    note?: string;
    /** The URL of a picture over the whole profile. It fades while you point at the profile. */
    effect?: string;
    /** Adds the friend button on the banner that fits. `received` also adds a box to accept the request. */
    friendship?: keyof typeof USER_PROFILE_FRIEND_BUTTONS;
    /** The app where the request started. */
    requestApplication?: UserProfileRequestApplication;
    /** Incoming requests from games, each with its own Accept and Ignore actions. */
    gameRequests?: readonly Omit<UserProfileFriendRequestProps, 'type' | 'name' | 'game' | 'className'>[];
    /** Show the warning above the name if only part of the profile loaded. */
    fetchError?: boolean;
    /** The message with an incoming request, hidden until you click View Request. */
    requestNote?: string;
    /** A ContextMenu that the friend button on the banner opens. */
    friendMenu?: ReactNode;
    /** A ContextMenu that the button More on the banner opens. */
    moreMenu?: ReactNode;
    /** Called by the buttons without a field of their own, with the name of what was clicked. */
    onAction?: (action: UserProfileDetailsAction) => void;
    /** Called with the name of the command you click, without the slash. */
    onCommand?: (command: string) => void;
    /** Called by the Accept button of a friend request. */
    onAccept?: () => void;
    /** Called by the Ignore button of a friend request. */
    onIgnore?: () => void;
    /** Adds a bar at the top with a lock and the words Private Profile. */
    privateProfile?: boolean;
}
export interface UserProfileProps extends ComponentProps<'article'> {
    /** The form: `popout` is 300 pixels wide, `sidebar` 304 and `modal` up to 962. */
    type: UserProfileType;
    /** Adds a bar at the top with a lock and the words Private Profile. */
    privateProfile?: boolean;
    /** The two colors of a Nitro profile, both as `#rrggbb`. The first decides if the text is light or dark. */
    colors?: UserProfileColors;
    /** The URL of a picture over the whole profile. Not drawn when `type` is `modal`. */
    effect?: string;
    /** The parts of the profile, starting with the User Profile Header. */
    children: ReactNode;
}
/** For the part of a popout or sidebar that scrolls: its foot fades out until the end. */
export declare const USER_PROFILE_FADE = "mask-[linear-gradient(#000,#000),linear-gradient(#000_50%,transparent)] mask-no-repeat [mask-position:top,bottom] [mask-size:100%_100%,100%_0] [animation:dc-profile-fade_linear_both] [animation-range:max(0px,calc(100%-32px))_100%] [animation-timeline:scroll(self)]";
export declare function UserProfile({ type, colors, privateProfile, effect, className, style, children, ...props }: UserProfileProps): import("react").JSX.Element;
export interface UserProfilePanelProps extends ComponentProps<'div'> {
    /** The User Profile Header. It stays in place while the rest scrolls. */
    header: ReactNode;
    /** The names, buttons and sections. */
    children: ReactNode;
}
export declare function UserProfilePanel({ header, className, children, ...props }: UserProfilePanelProps): import("react").JSX.Element;
