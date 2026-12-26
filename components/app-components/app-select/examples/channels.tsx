import { AppSelectSearch } from '#components/app-select';
import { Message } from '#components/message';

const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

const CHANNELS = [
  { label: 'game-night', channelType: 'text' },
  { label: 'announcements', channelType: 'announcements' },
  { label: 'Lounge', channelType: 'voice' },
  { label: 'Events', channelType: 'category' },
] as const;

export default function AppSelectChannels() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={bored} time="11:22 AM">
        <AppSelectSearch options={CHANNELS} placeholder="Choose a channel" />
        <AppSelectSearch options={CHANNELS} defaultValue="game-night" open />
      </Message>
    </div>
  );
}
