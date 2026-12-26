import { Button } from '#components/button';
import { UserProfilePopout } from '#components/user-profile-popout';
import appCommandsImage from '#assets/badges/app-commands.png';

export default function UserProfilePopoutApp() {
  return (
    <div className="w-[332px] py-4 px-4">
      <UserProfilePopout
        user={{ name: 'bored', avatar: '/avatars/bored.png', app: 'verified' }}
        username="bored#1335"
        customStatus={{ text: '🔗 bored.rest' }}
        badges={[{ label: 'Supports Commands', image: appCommandsImage }]}
        mutualServers={[{ name: 'Game Night', image: '/images/servers/game-night.png' }, { name: 'Book Club', image: '/images/servers/book-club.png' }]}
        actions={<Button icon="plus-small" variant="primary" size="sm" fullWidth>Add App</Button>}
        about={'**Website:** https://bored.rest/\n**Purchase**: https://discord.gg/boredbot\n**Invite:** https://bored.rest/invite\n**Commands:** https://bored.rest/commands'}
        commands={['repost', 'avatar']}
      />
    </div>
  );
}
