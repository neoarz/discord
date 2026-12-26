import { Message } from '#components/message';
import { AppSelect } from '#components/app-select';

const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

const OPTIONS = [
  { label: 'Announcements', description: 'Server news and updates', emoji: '📣' },
  { label: 'Events', description: 'Game nights', emoji: '🎉' },
];

export default function AppSelectOpen() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={bored} time="11:22 AM">
        <AppSelect options={OPTIONS} defaultValue="Events" multiple open />
      </Message>
    </div>
  );
}
