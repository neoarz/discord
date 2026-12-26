import { Message } from '#components/message';
import { Reactions } from '#components/reactions';

const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };

export default function ReactionsSuper() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={sam} time="11:37 AM" content="we won!">
        <Reactions
          reactions={[
            { emoji: '🎉', superColor: '#ea596e', count: 5, name: 'tada', userNames: ['neo', 'alex', 'kim'] },
            { emoji: '🎉', count: 2, name: 'tada', userNames: ['sam'] },
            { emoji: '👍', superColor: '#ffcc4d', count: 3, selected: true, name: 'thumbsup', userNames: ['neo'] },
            { emoji: '💙', superColor: '#5dadec', count: 12, name: 'blue_heart' },
            { emoji: '💀', superColor: '#ccd6dd', count: 1, name: 'skull', userNames: ['alex'] },
          ]}
        />
      </Message>
    </div>
  );
}
