import { ContextMenu, ContextMenuItem, ContextMenuSeparator } from '#components/context-menu';
import { UserProfilePopout } from '#components/user-profile-popout';
import accountAgeImage from '#assets/badges/account-age.png';
import gameTimeImage from '#assets/badges/game-time.png';
import gameVarietyImage from '#assets/badges/game-variety.png';
import nitroGoldImage from '#assets/badges/nitro-gold.png';

const alex = { name: 'alex', avatar: '/avatars/2.png' };
const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const sam = { name: 'sam', avatar: '/avatars/1.png' };

export default function UserProfilePopoutBasic() {
  return (
    <div className="w-[332px] py-4 px-4">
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
        friendship="friend"
        mutualFriends={[alex, sam]}
        mutualServerCount={3}
        about="climb the mountain not so the world can see you, but so you can see the world"
        roles={[{ name: 'Host', color: '#e74c3c' }, { name: 'Moderator', color: '#3498db' }, { name: 'Early Bird' }]}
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
    </div>
  );
}
