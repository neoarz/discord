import { Message } from '#components/message';
import { VideoPlayer } from '#components/video-player';

export default function VideoPlayerBasic() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="8:14 PM">
        <VideoPlayer poster="/images/media/lagoon.webp" durationSeconds={48} />
      </Message>
      <Message user={{ name: 'sam', avatar: '/avatars/1.png' }} time="8:15 PM">
        <VideoPlayer poster="/images/media/city.webp" durationSeconds={48} currentTime={12} loadedTime={30} defaultState="playing" hovered />
      </Message>
    </div>
  );
}
