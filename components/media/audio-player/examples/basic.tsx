import { AudioPlayer } from '#components/audio-player';
import { Message } from '#components/message';

export default function AudioPlayerBasic() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="8:14 PM">
        <AudioPlayer className="mt-2" name="night-drive.mp3" fileSize="3.42 MB" durationSeconds={194} />
      </Message>
      <Message user={{ name: 'sam', avatar: '/avatars/1.png' }} time="8:15 PM">
        <AudioPlayer className="mt-2" name="intro-take-2.wav" fileSize="12.08 MB" durationSeconds={62} currentTime={21} defaultPlaying hovered />
      </Message>
    </div>
  );
}
