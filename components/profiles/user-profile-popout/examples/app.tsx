import { Button } from '#components/button';
import { ContextMenu, ContextMenuItem, ContextMenuSeparator } from '#components/context-menu';
import { UserProfilePopout } from '#components/user-profile-popout';
import appCommandsImage from '#assets/badges/app-commands.png';
import automodImage from '#assets/badges/automod.png';

export default function UserProfilePopoutApp() {
  return (
    <div className="w-[332px] py-4 px-4">
      <UserProfilePopout
        user={{ name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' }}
        username="bored#1335"
        customStatus={{ text: '🔗 bored.rest' }}
        badges={[{ label: 'Supports Commands', image: appCommandsImage }, { label: 'Uses AutoMod', image: automodImage }]}
        mutualServers={[{ name: 'Game Night', image: '/images/servers/game-night.webp' }, { name: 'Book Club', image: '/images/servers/book-club.webp' }]}
        actions={<Button icon="plus-small" variant="primary" size="sm" fullWidth>Add App</Button>}
        about={'**Website:** https://bored.rest/\n**Purchase**: https://discord.gg/boredbot\n**Invite:** https://bored.rest/invite\n**Commands:** https://bored.rest/commands'}
        commands={[{ name: 'repost', description: 'Share a public post, photo or video in this chat' }, { name: 'avatar', description: "Get a user's avatar or server avatar" }]}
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
    </div>
  );
}
