import { Message } from '#components/message';
import { Reactions } from '#components/reactions';

const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };

export default function ReactionsStates() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={sam} time="11:37 AM" content="which day works for you?">
        <Reactions
          reactions={[
            { emoji: '🎉', count: 1204, name: 'tada', userNames: ['neo', 'alex', 'sam'] },
            { emoji: '👀', count: 1, selected: true, name: 'eyes', userNames: ['neo'] },
            { emoji: '😭', count: 38 },
            { emoji: '🔥', count: 7 },
          ]}
        />
      </Message>
      <Message user={sam} time="11:52 AM" content="you can look, but not react">
        <Reactions reactions={[{ emoji: '👍', count: 3 }, { emoji: '❤️', count: 12, selected: true }]} readOnly />
      </Message>
    </div>
  );
}
