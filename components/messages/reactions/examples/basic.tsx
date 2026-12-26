import { Message } from '#components/message';
import { Reactions } from '#components/reactions';

const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };

export default function ReactionsBasic() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={sam} time="11:37 AM" content="pizza tonight?">
        <Reactions reactions={[{ emoji: '👍', count: 16, selected: true, name: 'thumbsup', userNames: ['neo', 'sam'] }, { emoji: '🍕', count: 4 }]} />
      </Message>
    </div>
  );
}
