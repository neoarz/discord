import { UserProfileGameCollection, UserProfileWishlist } from '#components/user-profile';
import { UserProfileSidebar } from '#components/user-profile-sidebar';
import questImage from '#assets/badges/quest.png';
import catEarsImage from '#assets/decorations/cat-ears.png';
import foxHatImage from '#assets/decorations/fox-hat.png';
import ghostsImage from '#assets/decorations/ghosts.png';
import headsetImage from '#assets/decorations/headset.png';

const alex = { name: 'alex', avatar: '/avatars/2.png' };
const neo = { name: 'neo', avatar: '/avatars/neo.png' };
const games = [{ name: 'Minecraft', image: '/images/games/minecraft-cover.png' }, { name: 'Rocket League', image: '/images/games/rocket-league-cover.png' }, { name: 'VALORANT', image: '/images/games/valorant-cover.png' }, { name: 'League of Legends', image: '/images/games/league-of-legends-cover.png' }, { name: 'Roblox', image: '/images/games/roblox-cover.png' }];

export default function UserProfileSidebarBasic() {
  return (
    <div className="w-[320px]">
      <UserProfileSidebar
        user={{ name: 'sam', avatar: '/avatars/1.png' }}
        username="sam.plays"
        pronouns="they/them"
        friendship="friend"
        customStatus={{ emoji: '🍜', text: 'Lunch, back at two' }}
        badges={[{ label: 'Completed a Quest', image: questImage }]}
        activity={{ label: 'Playing', title: 'Minecraft', details: ['Survival'], image: '/images/games/minecraft.png', elapsed: '1:23:45' }}
        about={'I run **Game Night** every Friday.\nAsk me about board games.'}
        memberSince={{ date: 'Mar 3, 2021' }}
        mutualFriends={[alex, neo]}
        mutualServerCount={3}
      >
        <UserProfileGameCollection size="md" games={games} />
        <UserProfileWishlist items={[{ name: 'Cat Ears', image: catEarsImage }, { name: 'Fox Hat', image: foxHatImage }, { name: 'Headset', image: headsetImage }, { name: 'Ghosts', image: ghostsImage }]} />
      </UserProfileSidebar>
    </div>
  );
}
