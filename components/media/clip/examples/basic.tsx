import { Clip } from '#components/clip';
import { Message } from '#components/message';

export default function ClipBasic() {
  return (
    <div className="w-[700px] pb-4">
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="8:14 PM">
        <Clip
          title="Last second save"
          gameName="Rocket League"
          gameIcon="/images/games/rocket-league.webp"
          date="Yesterday at 8:02 PM"
          users={[
            { name: 'neo', avatar: '/avatars/neo.webp' },
            { name: 'sam', avatar: '/avatars/1.png' },
            { name: 'alex', avatar: '/avatars/2.png' },
          ]}
          poster="/images/media/city.webp"
          durationSeconds={30}
        />
      </Message>
      <Message user={{ name: 'sam', avatar: '/avatars/1.png' }} time="8:20 PM">
        <Clip
          title=""
          gameName="Minecraft"
          gameIcon="/images/games/minecraft.webp"
          users={[
            { name: 'neo', avatar: '/avatars/neo.webp' },
            { name: 'sam', avatar: '/avatars/1.png' },
            { name: 'alex', avatar: '/avatars/2.png' },
            { name: 'kim', avatar: '/avatars/4.png' },
            { name: 'bored', avatar: '/avatars/bored.webp' },
          ]}
          poster="/images/media/lagoon.webp"
          durationSeconds={12}
        />
      </Message>
    </div>
  );
}
