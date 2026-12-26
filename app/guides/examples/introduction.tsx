import { useState, type ReactNode } from 'react';
import { ActionRow } from '#components/action-row';
import type { User } from '#components/avatar';
import type { BadgeListBadge } from '#components/badge-list';
import { Button } from '#components/button';
import { ContextMenu, ContextMenuItem, ContextMenuSeparator } from '#components/context-menu';
import { Embed } from '#components/embed';
import { EMOJI_PICKER_SECTIONS, EmojiPicker } from '#components/emoji-picker';
import { Message } from '#components/message';
import { ModalLayer } from '#components/modal-layer';
import { MutualList, MutualListServerItem } from '#components/mutual-list';
import { Reactions } from '#components/reactions';
import { TabBar } from '#components/tab-bar';
import { UserProfile, UserProfileAbout, UserProfileConnections, UserProfileHeader, UserProfileNames, UserProfileSection } from '#components/user-profile';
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
  readonly about: string;
  readonly badges: readonly BadgeListBadge[];
  readonly serverTag?: { readonly name: string; readonly badge: 'leaf' };
  readonly colors?: readonly [`#${string}`, `#${string}`];
}

/** Stands for the real one, which you copy in Discord. */
const SAMPLE_ID = '80351110224678912';

const SERVERS = [{ name: 'Game Night', image: '/images/servers/game-night.png' }, { name: 'Book Club', image: '/images/servers/book-club.png' }];

const NEO: Profile = {
  user: { name: 'neo', avatar: '/avatars/neo.png' },
  username: 'neoarz',
  about: 'climb the mountain not so the world can see you, but so you can see the world',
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
      customStatus={{ text: '🔗 bored.rest' }}
      mutualServers={SERVERS}
      actions={<Button icon="plus-small" variant="primary" size="sm" fullWidth>Add App</Button>}
      commands={['repost', 'avatar']}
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
        <FullProfile {...profile} onClose={() => setIsOpen(false)}>
          {profile === NEO && <UserProfileSection title="Connections" variant="subtle"><UserProfileConnections className="mt-1" connections={CONNECTIONS} /></UserProfileSection>}
        </FullProfile>
      </ModalLayer>
    </div>
  );
}

function FullProfile({ user, username, about, badges, serverTag, colors, onClose, children }: Profile & { onClose: () => void; children: ReactNode }) {
  return (
    <UserProfile type="modal" colors={colors} aria-label={`${user.name}'s profile`} className="h-[min(720px,100%)] w-[940px] border border-dc-border-normal">
      <Button icon="x-large" label="Close" className="absolute top-2 right-2 z-1" onClick={onClose} />
      <div className="flex min-h-0 flex-1 gap-8 overflow-y-auto px-12 pt-12 max-md:flex-col max-md:px-4">
        <div className="shrink-0 rounded-t-[16px] shadow-dc-medium outline-1 outline-dc-border-muted md:w-[400px]">
          <UserProfileHeader type="modal" user={user} status="online" bannerColor={colors?.[0]} themed={Boolean(colors)} />
          <div className="grid gap-6 px-8 pb-8">
            <UserProfileNames user={user} username={username} serverTag={serverTag} badges={badges} size="lg" />
            <UserProfileAbout>{about}</UserProfileAbout>
            {children}
          </div>
        </div>
        <div className="min-w-0 flex-1 pt-5 pb-4">
          <TabBar aria-label="Profile" tabs={[{ value: 'servers', label: '2 Mutual Servers' }]} />
          <MutualList className="pt-2.5">{SERVERS.map((server) => <MutualListServerItem key={server.name} server={server} />)}</MutualList>
        </div>
      </div>
    </UserProfile>
  );
}
