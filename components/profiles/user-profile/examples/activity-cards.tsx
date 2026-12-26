import { Button } from '#components/button';
import { UserProfileActivity, UserProfileStreamActivity, UserProfileVoiceActivity } from '#components/user-profile';

const alex = { name: 'alex', avatar: '/avatars/2.png' };
const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const sam = { name: 'sam', avatar: '/avatars/1.png' };

export default function UserProfileActivityCards() {
  return (
    <div className="w-[680px] py-4 grid grid-cols-[268px_1fr] items-start gap-6 px-5">
      <div className="grid gap-4">
        <UserProfileActivity label="Listening to Spotify" platformIcon="spotify-neutral" title="Slow Morning" details={['The Paper Boats']} image="/images/media/stars.webp" progress={{ elapsed: '01:05', duration: '03:20', percent: 32 }}>
          <Button variant="secondary" size="sm" icon="spotify-neutral">Play on Spotify</Button>
          <Button icon="user-play" label="Listen Along" variant="secondary" size="sm" />
        </UserProfileActivity>
        <UserProfileVoiceActivity status="Planning **game night**" channel="Lounge" serverName="Game Night" users={[sam, alex, neo]}><Button variant="secondary" size="sm">Join Voice</Button></UserProfileVoiceActivity>
        <UserProfileStreamActivity game="Minecraft" preview="/images/media/city.webp" channel="Lounge" serverName="Game Night" serverIcon="/images/servers/game-night.webp" users={[sam, alex]}><Button variant="secondary" size="sm">Join Voice</Button></UserProfileStreamActivity>
      </div>
      <div className="grid gap-4">
        <UserProfileActivity size="lg" label="Playing" title="Minecraft" details={['Building a castle']} party="Survival (2 of 4)" image="/images/games/minecraft-cover.webp" smallImage="/images/games/minecraft.webp" elapsed="1:23:45" streak={3} tags={[{ icon: 'fire', label: 'Trending' }]}><Button variant="secondary" size="sm" icon="game-controller">Ask to Join</Button></UserProfileActivity>
        <UserProfileVoiceActivity size="lg" own channel="Lounge" serverName="Game Night" users={[sam, alex, neo, { name: 'bored', avatar: '/avatars/bored.webp' }, { name: 'kim', avatar: '/avatars/4.png' }]}><Button variant="secondary" size="sm">Open</Button></UserProfileVoiceActivity>
        <UserProfileStreamActivity size="lg" game="Minecraft" preview="/images/media/city.webp" channel="Lounge" serverName="Game Night" users={[sam, alex]}><Button variant="secondary" size="sm">Join</Button></UserProfileStreamActivity>
      </div>
    </div>
  );
}
