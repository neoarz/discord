import { useState, type ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { MutualListSummary } from '#components/mutual-list';
import {
  USER_PROFILE_FADE, USER_PROFILE_FRIEND_BUTTONS, UserProfile, UserProfileAbout, UserProfileActionButton, UserProfileActivity, UserProfileCommands, UserProfileFriendRequest, UserProfileHeader, UserProfileHidden, UserProfileMemberSince, UserProfileNames, UserProfileSection, UserProfileStatusBubble, type UserProfileCommandDetails, type UserProfileDetails, type UserProfileHiddenProps,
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
  /** More cards under the activity, such as a User Profile Game Collection. */
  children?: ReactNode;
  /** Called by the button View Full Profile, and by a click on the picture, the name, the username or View Full Bio. */
  onOpenProfile?: () => void;
  /** Classes for the outer box. */
  className?: string;
}

export function UserProfileSidebar({
  user, username, status = 'online', pronouns, serverTag, colors, banner, bannerColor, badges = [], customStatus, about, activity, memberSince, mutualFriends, mutualServers, mutualServerCount, friendship, requestNote, onAccept, onIgnore, privateProfile, note, effect, hidden, onShow, onDontShowAgain, commands = [], onCommand, children, onOpenProfile, friendMenu, moreMenu, onAction, className,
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
            bubble={customStatus && <UserProfileStatusBubble interactive={!user.app} {...customStatus} />}
            actions={
              <>
                {friendship && <UserProfileActionButton {...USER_PROFILE_FRIEND_BUTTONS[friendship]} menu={friendMenu} onClick={() => onAction?.('friend')} />}
                <UserProfileActionButton icon="more-horizontal" label="More" menu={moreMenu} onClick={() => onAction?.('more')} />
              </>
            }
            onAvatarClick={onOpenProfile}
          />
          <div className="mx-4 flex flex-col gap-5 pb-2">
            <div className="flex flex-col gap-2">
              <UserProfileNames user={user} username={username} pronouns={pronouns} serverTag={serverTag} badges={badges} notable note={note} onClick={onOpenProfile} onAction={onAction} />
              <MutualListSummary friends={mutualFriends} servers={mutualServers} serverCount={mutualServerCount} onSelect={(list) => onAction?.(`mutual-${list}`)} />
            </div>
            {friendship === 'received' && <UserProfileFriendRequest name={user.name} note={requestNote} onAccept={onAccept} onIgnore={onIgnore} />}
            {about && <UserProfileAbout clamped onExpand={onOpenProfile}>{about}</UserProfileAbout>}
            {memberSince && <UserProfileSection title={user.app ? 'Created On' : 'Member Since'} variant="strong"><UserProfileMemberSince {...memberSince} /></UserProfileSection>}
            <div className="flex flex-col gap-2 empty:hidden">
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
