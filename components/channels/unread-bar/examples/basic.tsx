import { ChannelList, ChannelListItem } from '#components/channel-list';
import { UnreadBar } from '#components/unread-bar';

const USERS = [{ name: 'neo', avatar: '/avatars/neo.webp' }, { name: 'sam', avatar: '/avatars/1.png' }, { name: 'alex', avatar: '/avatars/2.png' }];

export default function UnreadBarBasic() {
  return (
    <div className="flex w-[680px] gap-4">
      {(['unread', 'mentions', 'voice'] as const).map((type) => (
        <ChannelList key={type} className="w-[216px] py-2">
          {['general', 'events', 'ideas', 'off-topic', 'photos', 'music'].map((name) => <ChannelListItem key={name} name={name} />)}
          <UnreadBar type={type} side={type === 'unread' ? 'top' : 'bottom'} count={3} users={USERS} />
        </ChannelList>
      ))}
    </div>
  );
}
