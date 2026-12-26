import { useState, type ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { MutualListSummary } from '#components/mutual-list';
import { RoleList, type RoleListRole } from '#components/role-list';
import {
  USER_PROFILE_FADE, USER_PROFILE_FRIEND_BUTTONS, UserProfile, UserProfileAbout, UserProfileActionButton, UserProfileActivity, UserProfileCommands, UserProfileFriendRequest, UserProfileHeader, UserProfileHidden, UserProfileMessageField, UserProfileNames, UserProfileSection, UserProfileStatusBubble, type UserProfileCommandDetails, type UserProfileDetails, type UserProfileDetailsAction, type UserProfileHiddenProps,
} from '#components/user-profile';

export type UserProfilePopoutAction = UserProfileDetailsAction | 'mod-view' | 'edit-profile' | 'add-role' | 'emoji';

export interface UserProfilePopoutProps extends Omit<UserProfileDetails, 'onAction' | 'memberSince'> {
  /** For your own profile: the button Edit Profile takes the place of the message field, and the status and badges get a pencil. */
  editable?: boolean;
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
  user, username, status = 'online', pronouns, serverTag, colors, banner, bannerColor, badges = [], customStatus, about, activity, roles = [], mutualFriends, mutualServers, mutualServerCount, friendship, requestNote, onAccept, onIgnore, privateProfile, note, effect, editable, editableRoles, hidden, onShow, onDontShowAgain, moderator, actions, commands = [], onCommand, children, onOpenProfile, friendMenu, moreMenu, onAction, onRemoveRole, onSend, className,
}: UserProfilePopoutProps) {
  const [shownUsername, setShownUsername] = useState<string>();

  function show() {
    setShownUsername(username);
    onShow?.();
  }

  const bubble = (customStatus || editable) && <UserProfileStatusBubble interactive={!user.app} editable={editable} {...customStatus} />;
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
        <UserProfileNames user={user} username={username} pronouns={pronouns} serverTag={serverTag} badges={badges} editable={editable} notable note={note} onClick={onOpenProfile} onAction={onAction} />
        <MutualListSummary friends={mutualFriends} servers={mutualServers} serverCount={mutualServerCount} onSelect={(list) => onAction?.(`mutual-${list}`)} />
        {actions}
        {friendship === 'received' && <UserProfileFriendRequest name={user.name} note={requestNote} onAccept={onAccept} onIgnore={onIgnore} />}
        {about && <UserProfileAbout clamped onExpand={onOpenProfile}>{about}</UserProfileAbout>}
        {activity && <UserProfileActivity {...activity} />}
        {children}
        {commands.length > 0 && <UserProfileSection title="Commands"><UserProfileCommands commands={commands} onSelect={onCommand} /></UserProfileSection>}
        {hasRoles && (user.app ? <UserProfileSection title="Roles">{roleList}</UserProfileSection> : roleList)}
      </div>
      <footer className="flex shrink-0 flex-col px-4 pb-3">
        {editable ? <Button variant="primary" size="sm" icon="pencil" className="w-full" onClick={() => onAction?.('edit-profile')}>Edit Profile</Button> : <UserProfileMessageField placeholder={`Message @${user.name}`} aria-label={`Message @${user.name}`} onSend={onSend} onEmoji={() => onAction?.('emoji')} />}
      </footer>
    </UserProfile>
  );
}
