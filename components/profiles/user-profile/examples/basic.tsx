import { Button } from '#components/button';
import { UserProfileAbout, UserProfileActivity, UserProfileConnections, UserProfileMemberSince, UserProfileNote, UserProfileSection } from '#components/user-profile';
import playstationNetworkImage from '#assets/connections/playstation-network.png';
import spotifyImage from '#assets/connections/spotify.png';
import steamImage from '#assets/connections/steam.png';

export default function UserProfileBasic() {
  return (
    <div className="w-[340px] py-4 grid gap-6 px-5">
      <UserProfileAbout>{'I run **Game Night** every Friday.\nAsk me about board games.'}</UserProfileAbout>
      <UserProfileActivity label="Playing" title="Minecraft" details={['Building a castle']} party="Survival (2 of 4)" image="/images/games/minecraft-cover.webp" smallImage="/images/games/minecraft.webp" elapsed="1:23:45" stacked>
        <Button variant="secondary" size="sm">Ask to Join</Button>
      </UserProfileActivity>
      <UserProfileSection title="Member Since"><UserProfileMemberSince date="Mar 3, 2021" serverDate="Jun 12, 2024" serverName="Game Night" serverIcon="/images/servers/game-night.webp" /></UserProfileSection>
      <UserProfileSection title="Connections">
        <UserProfileConnections connections={[{ platform: 'Steam', name: 'sam_plays', href: '#', image: steamImage, memberSince: 'Mar 3, 2021', details: ['214 Games', '12 items'] }, { platform: 'Spotify', name: 'sam', href: '#', image: spotifyImage }, { platform: 'PlayStation Network', name: 'sam-ps', image: playstationNetworkImage }]} />
      </UserProfileSection>
      <UserProfileSection title="Note (only visible to you)"><UserProfileNote defaultValue="Brings the snacks" /></UserProfileSection>
    </div>
  );
}
