import { QuickSwitcher, type QuickSwitcherItem } from '#components/quick-switcher';

const previous: readonly QuickSwitcherItem[] = [
  { id: '1', type: 'text', name: 'general', note: 'Text Channels', detail: 'Game Night' },
  { id: '2', type: 'user', name: 'neo', note: 'neo', image: '/avatars/neo.webp', status: 'online' },
  { id: '3', type: 'text', name: 'announcements', note: 'Information', detail: 'Game Night', unread: true, mentionCount: 2 },
  { id: '4', type: 'voice', name: 'Lounge', note: 'Voice Channels', detail: 'Book Club' },
  { id: '5', type: 'server', name: 'Book Club', image: '/images/servers/book-club.webp' },
  { id: '6', type: 'server', name: 'Game Night' },
];

export default function QuickSwitcherOpen() {
  return (
    <div className="w-[680px]">
      <QuickSwitcher items={previous} previous={previous} />
    </div>
  );
}
