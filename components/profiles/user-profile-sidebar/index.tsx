import { useState, type ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { InlineNotice } from '#components/inline-notice';
import { MutualListSummary } from '#components/mutual-list';
import {
  USER_PROFILE_FADE, USER_PROFILE_FRIEND_BUTTONS, UserProfile, UserProfileAbout, UserProfileActionButton, UserProfileActivity, UserProfileCard, UserProfileCommands, UserProfileFriendRequest, UserProfileHeader, UserProfileHidden, UserProfileHiddenNotice, UserProfileMemberSince, UserProfileNames, UserProfileSection, UserProfileStatusBubble, type UserProfileCommandDetails, type UserProfileDetails, type UserProfileHiddenProps,
} from '#components/user-profile';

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

export function UserProfileSidebar({
  user, username, status = 'online', pronouns, serverTag, colors, banner, bannerColor, badges = [], customStatus, about, widgets, activity, memberSince, mutualFriends, mutualServers, mutualServerCount, friendship, requestNote, requestApplication, gameRequests, fetchError, onAccept, onIgnore, privateProfile, note, effect, hidden, onShow, onDontShowAgain, commands = [], onCommand, children, onOpenProfile, friendMenu, moreMenu, onAction, className,
}: UserProfileSidebarProps) {
  const [shownUsername, setShownUsername] = useState<string>();

  function show() {
    setShownUsername(username);
    onShow?.();
  }

  const frame = 'flex h-full w-[320px] shrink-0 justify-center bg-dc-background-base-lower p-2';
  if (hidden && shownUsername !== username) return <aside className={cn(frame, className)}><UserProfile type="sidebar" aria-label={`${user.name}'s profile`}><UserProfileHidden user={user} reason={hidden} onShow={show} onDontShowAgain={onDontShowAgain} /></UserProfile></aside>;
  return (
    <aside className={cn(frame, className)}>
      <UserProfile type="sidebar" colors={colors} effect={effect} privateProfile={privateProfile} aria-label={`${user.name}'s profile`}>
        <div className={cn('min-h-0 flex-1 overflow-y-auto [scrollbar-width:none]', USER_PROFILE_FADE)}>
          <UserProfileHeader
            type="sidebar"
            user={user}
            status={status}
            banner={banner}
            bannerColor={bannerColor ?? colors?.[0]}
            themed={Boolean(colors)}
            bubble={customStatus && <UserProfileStatusBubble aria-label={`${user.name}'s custom status`} interactive={!user.app} {...customStatus} />}
            actions={
              <>
                {friendship && <UserProfileActionButton {...USER_PROFILE_FRIEND_BUTTONS[friendship]} menu={friendMenu} onClick={() => onAction?.('friend')} />}
                <UserProfileActionButton icon="more-horizontal" label="More" menu={moreMenu} onClick={() => onAction?.('more')} />
              </>
            }
            onAvatarClick={onOpenProfile}
          />
          <div className="mx-4 flex flex-col gap-5 pb-2">
            {fetchError && friendship !== 'game-friend' && friendship !== 'game-received' && !gameRequests?.length && <InlineNotice variant="warning" role="status">Unable to load parts of profile</InlineNotice>}
            <div className="flex flex-col gap-2">
              <UserProfileNames user={user} username={username} pronouns={pronouns} serverTag={serverTag} badges={badges} notable note={note} onClick={onOpenProfile} onAction={onAction} />
              <MutualListSummary friends={mutualFriends} servers={mutualServers} serverCount={mutualServerCount} onSelect={(list) => onAction?.(`mutual-${list}`)} />
            </div>
            {(friendship === 'received' || (friendship === 'game-received' && !gameRequests?.length)) && <UserProfileFriendRequest key={username} name={user.name} game={friendship === 'game-received'} application={requestApplication} note={requestNote} onAccept={onAccept} onIgnore={onIgnore} />}
            {gameRequests?.map((request, index) => <UserProfileFriendRequest key={`${username}:${request.application?.name ?? index}`} name={user.name} game {...request} />)}
            {hidden && !(hidden === 'ignored' && friendship === 'received') && <UserProfileHiddenNotice reason={hidden} onUnignore={() => onAction?.('unignore')} />}
            {privateProfile && <UserProfileCard className="p-3 text-[14px]/[18px] font-normal">{user.name}'s profile is private, so some info is hidden. Add them as a friend to see more.</UserProfileCard>}
            {about && <UserProfileAbout clamped onExpand={onOpenProfile}>{about}</UserProfileAbout>}
            {memberSince && <UserProfileSection title={user.app ? 'Created On' : 'Member Since'} variant="strong"><UserProfileMemberSince {...memberSince} /></UserProfileSection>}
            <div className="flex flex-col gap-2 empty:hidden">
              {widgets}
              {activity && <UserProfileActivity size="md" {...activity} />}
              {commands.length > 0 && <UserProfileSection title="Commands"><UserProfileCommands commands={commands} onSelect={onCommand} /></UserProfileSection>}
              {children}
            </div>
          </div>
        </div>
        <footer className="flex h-[72px] shrink-0 items-center p-4">
          <Button variant="secondary" size="md" className="w-full" onClick={onOpenProfile}>View Full Profile</Button>
        </footer>
      </UserProfile>
    </aside>
  );
}
