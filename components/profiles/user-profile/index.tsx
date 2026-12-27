import type { ComponentProps, ReactNode } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';
import type { Status, User } from '#components/avatar';
import type { BadgeListBadge } from '#components/badge-list';
import type { MutualListServer } from '#components/mutual-list';
import type { RoleListRole } from '#components/role-list';
import type { UserProfileNamesAction, UserProfileNamesProps, UserProfileStatusBubbleProps, UserProfileType } from './user-profile-header';
import type { UserProfileActivityProps, UserProfileMemberSinceProps, UserProfileFriendRequestProps, UserProfileRequestApplication } from './user-profile-sections';
import type { USER_PROFILE_FRIEND_BUTTONS } from './user-profile-friend-button';
import { UserProfileEffect } from './user-profile-header';
import { userProfileTheme, type UserProfileColors } from './user-profile-theme';

export { UserProfileEffect, UserProfileStatusBubble, UserProfileActionButton, UserProfileHeader, UserProfileNames } from './user-profile-header';
export type { UserProfileNamesAction, UserProfileType, UserProfileStatusBubbleProps, UserProfileActionButtonProps, UserProfileHeaderProps, UserProfileNamesProps } from './user-profile-header';
export { UserProfileFriendRequest, UserProfileSection, UserProfileCard, UserProfileProvisional, UserProfileAbout, UserProfileActivity, UserProfileVoiceActivity, UserProfileStreamActivity, UserProfileCommands, UserProfileCommand, UserProfilePermission, UserProfileHidden, UserProfileHiddenNotice, UserProfileGameCollection, UserProfileWishlist, UserProfileMemberSince, UserProfileConnections, UserProfileNote, UserProfileMessageField } from './user-profile-sections';
export type { UserProfileRequestApplication, UserProfileActivityAction, UserProfileMessageFieldProps, UserProfileProvisionalProps, UserProfileFriendRequestProps, UserProfileSectionProps, UserProfileAboutProps, UserProfileActivityProps, UserProfileVoiceActivityProps, UserProfileStreamActivityProps, UserProfileCommandDetails, UserProfileCommandsProps, UserProfileCommandProps, UserProfilePermissionProps, UserProfileHiddenProps, UserProfileGameCollectionProps, UserProfileWishlistProps, UserProfileMemberSinceProps, UserProfileConnection, UserProfileConnectionDetail, UserProfileConnectionsProps } from './user-profile-sections';
export { USER_PROFILE_FRIEND_BUTTONS } from './user-profile-friend-button';
export type { UserProfileColors } from './user-profile-theme';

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

/** The colored edge is around the 300 pixels of the profile. */
const SURFACES = {
  popout: { outer: 'max-h-[calc(100vh-20px)] w-[300px] rounded-[8px] bg-dc-background-surface-high shadow-[0_0_0_1px_var(--dc-border-subtle),var(--dc-shadow-high)] data-themed:shadow-[0_0_0_1px_var(--dc-user-profile-border),var(--dc-shadow-high)]', inner: 'gap-2 pb-1', themed: 'w-[304px] p-0.5' },
  sidebar: { outer: 'w-[304px] rounded-[8px] bg-dc-chat-background p-0.5 shadow-[0_0_0_1px_var(--dc-border-subtle)] data-themed:shadow-[0_0_0_1px_var(--dc-user-profile-border)]', inner: 'h-full', themed: '' },
  modal: { outer: 'w-[962px] max-w-full rounded-[16px] bg-dc-background-base-lower', inner: 'overflow-visible rounded-[inherit]', themed: 'bg-(--dc-profile-modal)' },
} as const satisfies Record<UserProfileType, object>;

/** For the part of a popout or sidebar that scrolls: its foot fades out until the end. */
export const USER_PROFILE_FADE = 'mask-[linear-gradient(#000,#000),linear-gradient(#000_50%,transparent)] mask-no-repeat [mask-position:top,bottom] [mask-size:100%_100%,100%_0] [animation:dc-profile-fade_linear_both] [animation-range:max(0px,calc(100%-32px))_100%] [animation-timeline:scroll(self)]';

const GRADIENTS = {
  popout: 'bg-[linear-gradient(var(--dc-profile-primary)_105px,var(--dc-profile-secondary))]',
  sidebar: 'bg-[linear-gradient(var(--dc-profile-primary)_105px,var(--dc-profile-secondary)_calc(100%-72px))]',
} as const;
const MODAL_GRADIENT = 'bg-[linear-gradient(color-mix(in_oklab,var(--dc-profile-overlay)_80%,var(--dc-profile-modal)),color-mix(in_oklab,var(--dc-profile-overlay)_20%,var(--dc-profile-modal))_300px)]';

export function UserProfile({ type, colors, privateProfile, effect, className, style, children, ...props }: UserProfileProps) {
  const { outer, inner, themed } = SURFACES[type];
  const look = colors && userProfileTheme(colors);
  return (
    <article
      data-profile-type={type}
      data-discord-theme={look?.theme}
      data-themed={look && ''}
      className={cn('group/profile relative flex flex-col font-dc text-dc-text', outer, look && [themed, type !== 'modal' && GRADIENTS[type]], className)}
      style={{ ...look?.style, ...style }}
      {...props}
    >
      <div className={cn('isolate flex min-h-0 flex-1 flex-col overflow-hidden rounded-[8px]', (look || type === 'sidebar') && 'rounded-[6px]', inner, look && (type === 'modal' ? MODAL_GRADIENT : 'bg-(--dc-profile-overlay)'))}>
        {privateProfile && (
          <div className={cn(
            'relative z-3 flex shrink-0 items-center justify-center gap-1 bg-dc-background-surface-higher p-2',
            type === 'popout' && '-mb-2',
            type === 'modal' && 'h-12 rounded-t-[inherit]',
            look && type === 'popout' && 'bg-[linear-gradient(var(--dc-profile-primary),var(--dc-profile-secondary))] bg-size-[100%_600px]',
            look && type === 'modal' && 'bg-[linear-gradient(color-mix(in_oklab,var(--dc-profile-overlay)_65%,var(--dc-profile-primary)),color-mix(in_oklab,var(--dc-profile-overlay)_60%,var(--dc-profile-primary)))]',
          )}>
            <Icon name="lock" size={16} /><span className="text-[14px]/[2px] font-semibold">Private Profile</span>
          </div>
        )}
        {children}
      </div>
      {effect && type !== 'modal' && <UserProfileEffect image={effect} className={cn('rounded-[inherit]', look && 'inset-0.5 rounded-none')} />}
    </article>
  );
}

export interface UserProfilePanelProps extends ComponentProps<'div'> {
  /** The User Profile Header. It stays in place while the rest scrolls. */
  header: ReactNode;
  /** The names, buttons and sections. */
  children: ReactNode;
}

const PANEL_GRADIENT = 'group-data-themed/profile:bg-[linear-gradient(var(--dc-profile-primary),var(--dc-profile-primary)_140px,var(--dc-profile-secondary))]';

export function UserProfilePanel({ header, className, children, ...props }: UserProfilePanelProps) {
  return (
    <div className={cn('relative isolate flex min-h-0 w-[min(max(300px,45.5vw-43.68px),400px)] max-[928px]:w-[min(max(300px,45.5vw),400px)] shrink-0 flex-col rounded-t-[16px] bg-dc-background-surface-high shadow-dc-medium outline-1 outline-dc-border-muted before:absolute before:inset-0 before:-z-1 before:rounded-[inherit] group-data-themed/profile:before:bg-(--dc-profile-overlay)', PANEL_GRADIENT, className)} {...props}>
      {header}
      <div className="dc-scrollbar-thin dc-scrollbar-fade -mt-1 flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto pt-1 pr-6 pb-8 pl-8 [scrollbar-gutter:stable]">{children}</div>
    </div>
  );
}
