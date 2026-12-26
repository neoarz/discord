import { useState, type ReactNode } from 'react';
import { ActionRow } from '#components/action-row';
import type { Status, User } from '#components/avatar';
import type { BadgeListBadge } from '#components/badge-list';
import { Button } from '#components/button';
import { ContextMenu, ContextMenuItem, ContextMenuSeparator } from '#components/context-menu';
import { Embed } from '#components/embed';
import { EMOJI_PICKER_SECTIONS, EmojiPicker } from '#components/emoji-picker';
import { MarkdownInline } from '#components/markdown';
import { Message } from '#components/message';
import { ModalLayer } from '#components/modal-layer';
import { MutualList, MutualListEmpty, MutualListFriend, MutualListServerItem, mutualListLabel } from '#components/mutual-list';
import { Reactions } from '#components/reactions';
import { TabBar } from '#components/tab-bar';
import {
  UserProfile, UserProfileAbout, UserProfileCommand, UserProfileConnections, UserProfileHeader, UserProfileMemberSince, UserProfileNames, UserProfileNote, UserProfilePanel, UserProfilePermission, UserProfileSection, UserProfileStatusBubble,
} from '#components/user-profile';
import { UserProfilePopout } from '#components/user-profile-popout';
import accountAgeImage from '#assets/badges/account-age.png';
import appCommandsImage from '#assets/badges/app-commands.png';
import automodImage from '#assets/badges/automod.png';
import gameTimeImage from '#assets/badges/game-time.png';
import gameVarietyImage from '#assets/badges/game-variety.png';
import nitroGoldImage from '#assets/badges/nitro-gold.png';
import domainImage from '#assets/connections/domain.png';
import githubImage from '#assets/connections/github.png';
import twitterImage from '#assets/connections/twitter.png';

interface Profile {
  readonly user: User;
  readonly username: string;
  readonly status: Status;
  readonly about: string;
  readonly badges: readonly BadgeListBadge[];
  readonly serverTag?: { readonly name: string; readonly badge: 'leaf' };
  readonly colors?: readonly [`#${string}`, `#${string}`];
}

/** Stands for the real one, which you copy in Discord. */
const SAMPLE_ID = '80351110224678912';

const SERVERS = [{ name: 'Game Night', image: '/images/servers/game-night.png' }, { name: 'Book Club', image: '/images/servers/book-club.png' }];

const FRIENDS: readonly User[] = [{ name: 'Sam', avatar: '/avatars/1.png' }, { name: 'Robin', avatar: '/avatars/3.png' }];

const COMMANDS = [
  { name: 'repost', description: 'Share a public post, photo or video in this chat' },
  { name: 'avatar', description: "Get a user's avatar or server avatar" },
];

const BORED_STATUS = { text: '🔗 bored.rest' };

const NEO: Profile = {
  user: { name: 'neo', avatar: '/avatars/neo.png' },
  username: 'neoarz',
  status: 'dnd',
  about: 'climb the mountain not so the world can see you, but so you can see the world <:owl|/images/emoji/owl.webp:>',
  badges: [
    { label: 'Subscriber since 3/6/26', image: nitroGoldImage },
    { label: 'Game Variety', image: gameVarietyImage },
    { label: 'Game Time', image: gameTimeImage },
    { label: 'Account Age', image: accountAgeImage },
  ],
  serverTag: { name: 'levi', badge: 'leaf' },
  colors: ['#ffffff', '#5787ca'],
};

const BORED: Profile = {
  user: { name: 'bored', avatar: '/avatars/bored.png', app: 'verified' },
  username: 'bored#1335',
  status: 'online',
  about: '**Website:** https://bored.rest/\n**Purchase**: https://discord.gg/boredbot\n**Invite:** https://bored.rest/invite\n**Commands:** https://bored.rest/commands',
  badges: [{ label: 'Supports Commands', image: appCommandsImage }, { label: 'Uses AutoMod', image: automodImage }],
};

const CONNECTIONS = [
  { platform: 'Domain', name: 'neoarz.com', href: 'https://neoarz.com', image: domainImage },
  { platform: 'Domain', name: 'neoarz.dev', href: 'https://neoarz.dev', image: domainImage },
  { platform: 'GitHub', name: 'neoarz', href: 'https://github.com/neoarz', image: githubImage },
  { platform: 'Twitter', name: 'neoarz', href: 'https://twitter.com/neoarz', image: twitterImage, memberSince: 'Sep 12, 2024' },
];

export default function GuideIntroduction() {
  const [profile, setProfile] = useState<Profile>(NEO);
  const [isOpen, setIsOpen] = useState(false);

  function open(next: Profile) {
    setProfile(next);
    setIsOpen(true);
  }

  const neoPopout = (
    <UserProfilePopout
      {...NEO}
      friendship="friend"
      mutualFriends={FRIENDS}
      mutualServers={SERVERS}
      roles={[{ name: 'Host', color: '#e74c3c' }]}
      onOpenProfile={() => open(NEO)}
      moreMenu={
        <ContextMenu>
          <ContextMenuItem onClick={() => open(NEO)}>View Full Profile</ContextMenuItem>
          <ContextMenuItem submenu={SERVERS.map(({ name }) => <ContextMenuItem key={name}>{name}</ContextMenuItem>)}>Invite to Server</ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem>Ignore</ContextMenuItem>
          <ContextMenuItem>Block</ContextMenuItem>
          <ContextMenuItem variant="danger">Report User Profile</ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem
            submenu={
              <>
                <ContextMenuItem copies={SAMPLE_ID}>Copy User ID</ContextMenuItem>
                <ContextMenuItem copies={`https://discord.com/users/${SAMPLE_ID}`}>Copy Profile Link</ContextMenuItem>
                <ContextMenuItem copies="https://github.com/neoarz.png">Copy Avatar Image Link</ContextMenuItem>
              </>
            }
          >
            Copy User Info
          </ContextMenuItem>
        </ContextMenu>
      }
    />
  );
  const boredPopout = (
    <UserProfilePopout
      {...BORED}
      customStatus={BORED_STATUS}
      mutualServers={SERVERS}
      actions={<Button icon="plus-small" variant="primary" size="sm" fullWidth>Add App</Button>}
      commands={COMMANDS.map(({ name }) => name)}
      onOpenProfile={() => open(BORED)}
      moreMenu={
        <ContextMenu>
          <ContextMenuItem onClick={() => open(BORED)}>View Full Profile</ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem>Ignore</ContextMenuItem>
          <ContextMenuItem>Block</ContextMenuItem>
          <ContextMenuItem variant="danger">Report App</ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem icon="link" copies="https://bored.rest/invite">Copy Link</ContextMenuItem>
          <ContextMenuItem icon="id" copies={SAMPLE_ID}>Copy App ID</ContextMenuItem>
        </ContextMenu>
      }
    />
  );

  return (
    <div className="w-[520px] pb-4">
      <Message user={NEO.user} profile={neoPopout} time="11:31 AM" content="when is game night?" />
      <Message
        user={BORED.user}
        profile={boredPopout}
        time="11:32 AM"
        content="Tonight at 8! **Don't be late.**"
        context={{ type: 'reply', user: NEO.user, profile: neoPopout, text: 'when is game night?' }}
      >
        <Embed
          color="#5865f2"
          title="Game Night"
          description="Bring a friend and something to eat."
          fields={[
            { name: 'Where', value: '<#Lounge:voice>', inline: true },
            { name: 'Going', value: '12 people', inline: true },
          ]}
        />
        <ActionRow>
          <Button variant="success" size="sm">Join</Button>
          <Button variant="secondary" size="sm">Maybe</Button>
        </ActionRow>
        <Reactions
          reactions={[{ emoji: '🎉', count: 4, selected: true }, { emoji: '🍕', count: 2 }, { emoji: '🎮', count: 7 }, { emoji: '🔥', count: 3 }, { emoji: '👀', count: 1 }]}
          picker={(add) => <EmojiPicker type="reaction" sections={EMOJI_PICKER_SECTIONS} onSelect={(_, value) => add(value)} />}
        />
      </Message>
      <ModalLayer open={isOpen} onClose={() => setIsOpen(false)}>
        {profile === NEO ? <NeoFullProfile onClose={() => setIsOpen(false)} /> : <BoredFullProfile onClose={() => setIsOpen(false)} />}
      </ModalLayer>
    </div>
  );
}

function NeoFullProfile({ onClose }: { onClose: () => void }) {
  return (
    <FullProfile
      profile={NEO}
      onClose={onClose}
      tabs={{
        Activity: (
          <div className="flex flex-1 flex-col items-center justify-center gap-6">
            <MutualListEmpty title="neo doesn't have any activity to share here" className="m-0 py-0">No activity shared yet - drop them a friendly hello to start chatting</MutualListEmpty>
            <Button icon="chat" variant="secondary" size="sm">Message</Button>
          </div>
        ),
        [mutualListLabel(FRIENDS.length, 'Friend')]: <MutualList>{FRIENDS.map((user) => <MutualListFriend key={user.name} user={user} />)}</MutualList>,
        [mutualListLabel(SERVERS.length, 'Server')]: <MutualServers />,
      }}
    >
      <div className="flex gap-2">
        <Button icon="chat" variant="primary" size="sm">Message</Button>
        <Button icon="user-check" label="Friend" variant="secondary" size="sm" />
        <Button icon="more-horizontal" label="More" variant="secondary" size="sm" />
      </div>
      <UserProfileAbout>{NEO.about}</UserProfileAbout>
      <UserProfileSection title="Member Since" variant="subtle"><UserProfileMemberSince date="Aug 26, 2016" /></UserProfileSection>
      <UserProfileSection title="Friends Since" variant="subtle"><UserProfileMemberSince date="Aug 18, 2026" /></UserProfileSection>
      <UserProfileSection title="Connections" variant="subtle"><UserProfileConnections className="mt-1" connections={CONNECTIONS} /></UserProfileSection>
    </FullProfile>
  );
}

function BoredFullProfile({ onClose }: { onClose: () => void }) {
  return (
    <FullProfile
      profile={BORED}
      bubble={<UserProfileStatusBubble interactive={false} {...BORED_STATUS} />}
      onClose={onClose}
      tabs={{
        Commands: (
          <div className="grid gap-2">
            {COMMANDS.map((command) => <UserProfileCommand key={command.name} {...command} />)}
            <Button variant="secondary" size="sm" className="mt-2 justify-self-center">View All Commands</Button>
          </div>
        ),
        [mutualListLabel(SERVERS.length, 'Server')]: <MutualServers />,
        'Data Access': (
          <div className="grid gap-6">
            <UserProfilePermission icon="chat" title="Read Messages">Can access messages in this server and read their contents.</UserProfilePermission>
            <UserProfilePermission icon="group" title="Members">{"Can see who's in the server and their roles, nicknames, and permission changes."}</UserProfilePermission>
            <p className="text-[12px]/[16px] text-dc-text">All apps can access a set of baseline data. Please visit the <MarkdownInline>[Help Center](https://support.discord.com)</MarkdownInline> to learn more.</p>
          </div>
        ),
      }}
    >
      <div className="flex gap-2">
        <Button icon="plus-small" variant="primary" size="sm">Add App</Button>
        <Button icon="chat" label="Message" variant="secondary" size="sm" />
        <Button icon="more-horizontal" label="More" variant="secondary" size="sm" />
      </div>
      <UserProfileAbout>{BORED.about}</UserProfileAbout>
      <UserProfileSection title="Created On" variant="subtle"><UserProfileMemberSince date="Jan 2, 2026" /></UserProfileSection>
    </FullProfile>
  );
}

function MutualServers() {
  return <MutualList>{SERVERS.map((server) => <MutualListServerItem key={server.name} server={server} />)}</MutualList>;
}

interface FullProfileProps {
  profile: Profile;
  bubble?: ReactNode;
  tabs: Readonly<Record<string, ReactNode>>;
  onClose: () => void;
  children: ReactNode;
}

function FullProfile({ profile: { user, username, status, badges, serverTag, colors }, bubble, tabs, onClose, children }: FullProfileProps) {
  const names = Object.keys(tabs);
  const [tab, setTab] = useState(names[0]);
  return (
    <UserProfile type="modal" colors={colors} aria-label={`${user.name}'s profile`} className="h-[min(800px,100%)] border border-dc-border-normal">
      <Button icon="x-small" label="Close" variant="secondary" size="sm" className="absolute top-[7px] right-[7px] z-2" onClick={onClose} />
      <div className="flex min-h-0 flex-1 gap-8 pt-12 pr-8 pl-12 max-md:flex-col max-md:overflow-y-auto max-md:px-4">
        <UserProfilePanel className="max-md:w-full" header={<UserProfileHeader type="modal" user={user} status={status} bubble={bubble} bannerColor={colors?.[0]} themed={Boolean(colors)} />}>
          <UserProfileNames user={user} username={username} serverTag={serverTag} badges={badges} size="lg" />
          {children}
          <UserProfileSection title="Note (only visible to you)" variant="subtle" className="gap-1"><UserProfileNote /></UserProfileSection>
        </UserProfilePanel>
        <div className="flex min-w-0 flex-1 flex-col pt-5">
          <TabBar aria-label="Profile" color="brand" className="mr-4" value={tab} onSelect={setTab} tabs={names.map((name) => ({ value: name, label: name }))} />
          <div className="dc-scrollbar-thin flex min-h-0 flex-1 flex-col overflow-y-auto pt-[18px] pr-2 pb-4 [scrollbar-gutter:stable]">{tab && tabs[tab]}</div>
        </div>
      </div>
    </UserProfile>
  );
}
