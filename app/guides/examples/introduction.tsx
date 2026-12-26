import { ActionRow } from '#components/action-row';
import { Button } from '#components/button';
import { ContextMenu, ContextMenuItem, ContextMenuSeparator } from '#components/context-menu';
import { Embed } from '#components/embed';
import { EMOJI_PICKER_SECTIONS, EmojiPicker } from '#components/emoji-picker';
import { Message } from '#components/message';
import { Reactions } from '#components/reactions';
import { UserProfilePopout } from '#components/user-profile-popout';
import accountAgeImage from '#assets/badges/account-age.png';
import appCommandsImage from '#assets/badges/app-commands.png';
import automodImage from '#assets/badges/automod.png';
import gameTimeImage from '#assets/badges/game-time.png';
import gameVarietyImage from '#assets/badges/game-variety.png';
import nitroGoldImage from '#assets/badges/nitro-gold.png';

const neo = { name: 'neo', avatar: '/avatars/neo.png' };
const bored = { name: 'bored', avatar: '/avatars/bored.png', app: 'verified' } as const;

const neoProfile = (
  <UserProfilePopout
    user={neo}
    username="neoarz"
    serverTag={{ name: 'levi', badge: 'leaf' }}
    colors={['#ffffff', '#5787ca']}
    badges={[
      { label: 'Subscriber since 3/6/26', image: nitroGoldImage },
      { label: 'Game Variety', image: gameVarietyImage },
      { label: 'Game Time', image: gameTimeImage },
      { label: 'Account Age', image: accountAgeImage },
    ]}
    about="climb the mountain not so the world can see you, but so you can see the world"
    roles={[{ name: 'Host', color: '#e74c3c' }]}
    moreMenu={
      <ContextMenu>
        <ContextMenuItem>View Full Profile</ContextMenuItem>
        <ContextMenuItem submenu={<><ContextMenuItem>Game Night</ContextMenuItem><ContextMenuItem>Book Club</ContextMenuItem></>}>Invite to Server</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem>Ignore</ContextMenuItem>
        <ContextMenuItem>Block</ContextMenuItem>
        <ContextMenuItem variant="danger">Report User Profile</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem submenu={<><ContextMenuItem>Copy User ID</ContextMenuItem><ContextMenuItem>Copy Profile Link</ContextMenuItem><ContextMenuItem>Copy Avatar Image Link</ContextMenuItem></>}>Copy User Info</ContextMenuItem>
      </ContextMenu>
    }
  />
);
const boredProfile = (
  <UserProfilePopout
    user={bored}
    username="bored#1335"
    customStatus={{ text: '🔗 bored.rest' }}
    badges={[{ label: 'Supports Commands', image: appCommandsImage }, { label: 'Uses AutoMod', image: automodImage }]}
    mutualServers={[{ name: 'Game Night', image: '/images/servers/game-night.png' }, { name: 'Book Club', image: '/images/servers/book-club.png' }]}
    actions={<Button icon="plus-small" variant="primary" size="sm" fullWidth>Add App</Button>}
    about={'**Website:** https://bored.rest/\n**Purchase**: https://discord.gg/boredbot\n**Invite:** https://bored.rest/invite\n**Commands:** https://bored.rest/commands'}
    commands={['repost', 'avatar']}
    moreMenu={
      <ContextMenu>
        <ContextMenuItem>View Full Profile</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem>Ignore</ContextMenuItem>
        <ContextMenuItem>Block</ContextMenuItem>
        <ContextMenuItem variant="danger">Report App</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem icon="link">Copy Link</ContextMenuItem>
        <ContextMenuItem icon="id">Copy App ID</ContextMenuItem>
      </ContextMenu>
    }
  />
);

export default function GuideIntroduction() {
  return (
    <div className="w-[520px] pb-4">
      <Message user={neo} profile={neoProfile} time="11:31 AM" content="when is game night?" />
      <Message
        user={bored}
        profile={boredProfile}
        time="11:32 AM"
        content="Tonight at 8! **Don't be late.**"
        context={{ type: 'reply', user: neo, profile: neoProfile, text: 'when is game night?' }}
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
    </div>
  );
}
