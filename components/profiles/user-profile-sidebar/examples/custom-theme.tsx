import { UserProfileSidebar } from '#components/user-profile-sidebar';
import accountAgeImage from '#assets/badges/account-age.png';
import gameTimeImage from '#assets/badges/game-time.png';
import gameVarietyImage from '#assets/badges/game-variety.png';
import nitroGoldImage from '#assets/badges/nitro-gold.png';

export default function UserProfileSidebarCustomTheme() {
  return (
    <div className="w-[320px]">
      <UserProfileSidebar
        user={{ name: 'neo', avatar: '/avatars/neo.webp', nameStyle: { effect: 'neon', colors: ['#2ee6c0'] } }}
        username="neoarz"
        status="dnd"
        colors={['#0f5e57', '#102a43']}
        badges={[
          { label: 'Subscriber since 3/6/26', image: nitroGoldImage },
          { label: 'Game Variety', image: gameVarietyImage },
          { label: 'Game Time', image: gameTimeImage },
          { label: 'Account Age', image: accountAgeImage },
        ]}
        friendship="friend"
        about="Always up for one more round."
        memberSince={{ date: 'Mar 3, 2021' }}
        note="Brings the snacks"
        mutualServerCount={1}
      />
    </div>
  );
}
