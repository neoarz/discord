import { UserProfilePopout } from '#components/user-profile-popout';
import accountAgeImage from '#assets/badges/account-age.png';
import gameTimeImage from '#assets/badges/game-time.png';
import gameVarietyImage from '#assets/badges/game-variety.png';
import nitroGoldImage from '#assets/badges/nitro-gold.png';

export default function UserProfilePopoutOwn() {
  return (
    <div className="w-[332px] py-4 px-4">
      <UserProfilePopout
        user={{ name: 'neo', avatar: '/avatars/neo.webp' }}
        username="neoarz"
        serverTag={{ name: 'levi', badge: 'leaf' }}
        colors={['#ffffff', '#5787ca']}
        badges={[
          { label: 'Subscriber since 3/6/26', image: nitroGoldImage },
          { label: 'Game Variety', image: gameVarietyImage },
          { label: 'Game Time', image: gameTimeImage },
          { label: 'Account Age', image: accountAgeImage },
        ]}
        editable
        editableRoles
        about="climb the mountain not so the world can see you, but so you can see the world"
        roles={[{ name: 'Moderator', color: '#3498db' }]}
      />
    </div>
  );
}
