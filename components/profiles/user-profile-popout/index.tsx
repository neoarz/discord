import { useState, type ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { InlineNotice } from '#components/inline-notice';
import { MutualListSummary } from '#components/mutual-list';
import { RoleList, type RoleListRole } from '#components/role-list';
import {
  USER_PROFILE_FADE, USER_PROFILE_FRIEND_BUTTONS, UserProfile, UserProfileAbout, UserProfileActionButton, UserProfileActivity, UserProfileCard, UserProfileCommands, UserProfileFriendRequest, UserProfileHeader, UserProfileHidden, UserProfileHiddenNotice, UserProfileMessageField, UserProfileNames, UserProfileSection, UserProfileStatusBubble, type UserProfileCommandDetails, type UserProfileDetails, type UserProfileDetailsAction, type UserProfileHiddenProps, type UserProfileNamesProps,
} from '#components/user-profile';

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

export function UserProfilePopout({
  user, username, usernameAvatar, status = 'online', pronouns, serverTag, colors, banner, bannerColor, badges = [], customStatus, about, widgets, activity, roles = [], mutualFriends, mutualServers, mutualServerCount, friendship, requestNote, requestApplication, gameRequests, fetchError, onAccept, onIgnore, privateProfile, note, effect, editable, canMessage = true, editableRoles, hidden, onShow, onDontShowAgain, moderator, actions, commands = [], onCommand, children, onOpenProfile, friendMenu, moreMenu, onAction, onRemoveRole, onSend, className,
}: UserProfilePopoutProps) {
  const [shownUsername, setShownUsername] = useState<string>();

  function show() {
    setShownUsername(username);
    onShow?.();
  }

  const bubble = (customStatus || editable) && <UserProfileStatusBubble aria-label={editable ? undefined : `${user.name}'s custom status`} interactive={!user.app} editable={editable} {...customStatus} />;
  if (hidden && shownUsername !== username) return <UserProfile type="popout" aria-label={user.name} className={className}><UserProfileHidden user={user} reason={hidden} onShow={show} onDontShowAgain={onDontShowAgain} /></UserProfile>;
  const hasRoles = roles.length > 0 || editableRoles;
  const roleList = <RoleList roles={roles} maxLines={2} editable={editableRoles} onAdd={() => onAction?.('add-role')} onRemove={onRemoveRole} />;
  return (
    <UserProfile type="popout" colors={colors} effect={effect} privateProfile={privateProfile} aria-label={`${user.name}'s profile`} className={className}>
      <UserProfileHeader
        type="popout"
        user={user}
        status={status}
        banner={banner}
        bannerColor={bannerColor ?? colors?.[0]}
        themed={Boolean(colors)}
        bubble={bubble}
        actions={
          <>
            {moderator && <UserProfileActionButton icon="moderation" label="Open in Mod View" onClick={() => onAction?.('mod-view')} />}
            {friendship && <UserProfileActionButton {...USER_PROFILE_FRIEND_BUTTONS[friendship]} menu={friendMenu} onClick={() => onAction?.('friend')} />}
            <UserProfileActionButton icon="more-horizontal" label="More" menu={moreMenu} onClick={() => onAction?.('more')} />
          </>
        }
        onAvatarClick={onOpenProfile}
      />
      <div className={cn('dc-scrollbar-thin dc-scrollbar-fade flex min-h-0 flex-col gap-3 overflow-y-auto px-4 pt-1 pb-2', USER_PROFILE_FADE)}>
        {fetchError && friendship !== 'game-friend' && friendship !== 'game-received' && !gameRequests?.length && <InlineNotice variant="warning" role="status">Unable to load parts of profile</InlineNotice>}
        <UserProfileNames user={user} username={username} usernameAvatar={usernameAvatar} pronouns={pronouns} serverTag={serverTag} badges={badges} notable note={note} onClick={onOpenProfile} onAction={onAction} />
        {(friendship === 'received' || (friendship === 'game-received' && !gameRequests?.length)) && <UserProfileFriendRequest key={username} name={user.name} game={friendship === 'game-received'} application={requestApplication} note={requestNote} onAccept={onAccept} onIgnore={onIgnore} />}
        {gameRequests?.map((request, index) => <UserProfileFriendRequest key={`${username}:${request.application?.name ?? index}`} name={user.name} game {...request} />)}
        {hidden && !(hidden === 'ignored' && friendship === 'received') && <UserProfileHiddenNotice reason={hidden} onUnignore={() => onAction?.('unignore')} />}
        <MutualListSummary friends={mutualFriends} servers={mutualServers} serverCount={mutualServerCount} onSelect={(list) => onAction?.(`mutual-${list}`)} />
        {actions}
        {privateProfile && <UserProfileCard className="p-3 text-[14px]/[18px] font-normal">{user.name}'s profile is private, so some info is hidden. Add them as a friend to see more.</UserProfileCard>}
        {about && <UserProfileAbout clamped onExpand={onOpenProfile}>{about}</UserProfileAbout>}
        {widgets}
        {activity && <UserProfileActivity {...activity} />}
        {children}
        {commands.length > 0 && <UserProfileSection title="Commands"><UserProfileCommands commands={commands} onSelect={onCommand} /></UserProfileSection>}
        {hasRoles && (user.app ? <UserProfileSection title="Roles">{roleList}</UserProfileSection> : roleList)}
      </div>
      <footer className="flex shrink-0 flex-col px-4 pb-3 empty:hidden">
        {editable ? <Button variant="primary" size="sm" icon="pencil" className="w-full" onClick={() => onAction?.('edit-profile')}>Edit Profile</Button> : canMessage && <UserProfileMessageField key={username} placeholder={`Message @${user.name}`} aria-label={`Message @${user.name}`} onSend={onSend} onEmoji={() => onAction?.('emoji')} />}
      </footer>
    </UserProfile>
  );
}
