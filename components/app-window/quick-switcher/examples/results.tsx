import { QuickSwitcher, type QuickSwitcherItem } from '#components/quick-switcher';

const items: readonly QuickSwitcherItem[] = [
  { id: '1', type: 'user', name: 'neo', note: 'neo', image: '/avatars/neo.webp', status: 'online', mobile: true },
  { id: '2', type: 'page', name: 'Nitro', icon: 'nitro-wheel' },
  { id: '3', type: 'group', name: 'Snack planning', image: '/images/servers/movie-club.webp', status: 'online', mentionCount: 1 },
  { id: '4', type: 'server', name: 'Game Night', image: '/images/servers/game-night.webp' },
  { id: '5', type: 'game', name: 'Minecraft', image: '/images/games/minecraft.webp' },
  { id: '6', type: 'page', name: 'Settings', icon: 'settings' },
];

export default function QuickSwitcherResults() {
  return (
    <div className="w-[680px]">
      <QuickSwitcher items={items} defaultQuery="n" />
    </div>
  );
}
