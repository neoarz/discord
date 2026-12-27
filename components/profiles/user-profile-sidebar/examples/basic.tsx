import { UserProfileGameCollection, UserProfileWishlist } from '#components/user-profile';
import { UserProfileSidebar } from '#components/user-profile-sidebar';
import questImage from '#assets/badges/quest.png';
import catEarsImage from '#assets/decorations/cat-ears.png';
import foxHatImage from '#assets/decorations/fox-hat.png';
import ghostsImage from '#assets/decorations/ghosts.png';
import headsetImage from '#assets/decorations/headset.png';

const alex = { name: 'alex', avatar: '/avatars/2.png' };
const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const games = [{ name: 'Minecraft', image: '/images/games/minecraft-cover.webp' }, { name: 'Rocket League', image: '/images/games/rocket-league-cover.webp' }, { name: 'VALORANT', image: '/images/games/valorant-cover.webp' }, { name: 'League of Legends', image: '/images/games/league-of-legends-cover.webp' }, { name: 'Roblox', image: '/images/games/roblox-cover.webp' }];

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
        widgets={<UserProfileGameCollection size="md" games={games} />}
        activity={{ label: 'Playing', title: 'Minecraft', details: ['Survival'], image: '/images/games/minecraft.webp', elapsed: '1:23:45' }}
        about={'I run **Game Night** every Friday.\nAsk me about board games.'}
        memberSince={{ date: 'Mar 3, 2021' }}
        mutualFriends={[alex, neo]}
        mutualServerCount={3}
      >
        <UserProfileWishlist items={[{ name: 'Cat Ears', image: catEarsImage }, { name: 'Fox Hat', image: foxHatImage }, { name: 'Headset', image: headsetImage }, { name: 'Ghosts', image: ghostsImage }]} />
      </UserProfileSidebar>
    </div>
  );
}
