import { AudioPlayer } from '#components/audio-player';
import { Embed } from '#components/embed';
import { Message } from '#components/message';

const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };

export default function EmbedPictures() {
  return (
    <div className="w-[600px] pb-4">
      <Message user={sam} time="11:36 AM" content="https://example.com/sam/photos">
        <Embed
          color="#3bc487"
          author={{ name: 'sam (@sam)', iconUrl: '/avatars/1.png', url: 'https://example.com/sam' }}
          description="Three days by the lake."
          images={['/images/media/lagoon.webp', '/images/media/plaza.webp', '/images/media/city.webp', '/images/media/living-room.webp']}
          footer={{ text: 'Example' }}
          timestamp="Yesterday at 6:12 PM"
        />
      </Message>
      <Message user={sam} time="11:38 AM" content="https://example.com/night-drive">
        <Embed provider={{ name: 'Example' }} title="Night Drive" url="https://example.com/night-drive" player={<AudioPlayer name="night-drive.mp3" fileSize="3.42 MB" durationSeconds={194} />} />
      </Message>
    </div>
  );
}
