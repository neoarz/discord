import { Button } from '#components/button';
import { UserProfilePopout } from '#components/user-profile-popout';
import nitroImage from '#assets/badges/nitro.png';
import catEarsImage from '#assets/decorations/cat-ears-moving.webp';
import springBloomImage from '#assets/profile-effects/spring-bloom.png';

const sam = { name: 'sam', avatar: '/avatars/1.png', decoration: catEarsImage, nameStyle: { effect: 'gradient', colors: ['#ff9ed8', '#a8b3ff'] } } as const;
const alex = { name: 'alex', avatar: '/avatars/2.png' };

export default function UserProfilePopoutCustomTheme() {
  return (
    <div className="w-[672px] py-4 flex flex-wrap justify-center items-start gap-8 px-4">
      <UserProfilePopout
        user={sam}
        username="sam.plays"
        colors={['#7a2f8f', '#1d3a8a']}
        customStatus={{ text: 'Up way too late' }}
        badges={[{ label: 'Subscriber since Mar 3, 2024', image: nitroImage }]}
        friendship="friend"
        effect={springBloomImage}
        activity={{ label: 'Playing', title: 'Minecraft', details: ['Survival'], image: '/images/games/minecraft.webp', elapsed: '1:23:45', stacked: true, children: <Button variant="secondary" size="sm">Ask to Join</Button> }}
        roles={[{ name: 'Moderator', color: '#3498db' }, { name: 'Early Bird' }]}
      />
      <UserProfilePopout
        user={alex}
        username="alex"
        status="idle"
        pronouns="she/her"
        colors={['#ffd1e3', '#c7e5ff']}
        friendship="sent"
        about="Painting small things, badly."
        roles={[{ name: 'Host', color: '#e74c3c' }]}
      />
    </div>
  );
}
