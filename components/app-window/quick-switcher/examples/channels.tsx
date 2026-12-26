import { QuickSwitcher, type QuickSwitcherItem } from '#components/quick-switcher';

const items: readonly QuickSwitcherItem[] = [
  { id: '1', type: 'announcements', name: 'news', note: 'Information', detail: 'Game Night', unread: true },
  { id: '2', type: 'rules', name: 'rules', note: 'Information', detail: 'Game Night' },
  { id: '3', type: 'forum', name: 'ideas', note: 'Text Channels', detail: 'Game Night' },
  { id: '4', type: 'text', private: true, name: 'staff', note: 'Text Channels', detail: 'Game Night' },
  { id: '5', type: 'thread', name: 'Snacks for Friday', note: 'general', detail: 'Game Night' },
];

export default function QuickSwitcherChannels() {
  return (
    <div className="w-[680px]">
      <QuickSwitcher items={items} defaultQuery="#" />
    </div>
  );
}
