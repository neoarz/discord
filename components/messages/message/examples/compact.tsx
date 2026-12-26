import { Embed } from '#components/embed';
import { Message } from '#components/message';
import { Reactions } from '#components/reactions';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };
const alex = { name: 'alex', avatar: '/avatars/2.png', color: '#9fc6eb' };
const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function MessageCompact() {
  return (
    <div className="w-[560px] pb-4">
      <Message compact user={sam} time="11:31 AM" content="game night on friday?" />
      <Message compact continued user={sam} time="11:32 AM" content="I can bring the big table, and there is enough room for everybody who wants to come." edited />
      <Message compact user={alex} time="11:34 AM" context={{ type: 'reply', user: sam, text: 'game night on friday?' }} content="count me in">
        <Reactions reactions={[{ emoji: '👍', count: 2, selected: true }]} />
      </Message>
      <Message compact user={bored} time="11:36 AM" context={{ type: 'command', user: neo, command: 'remind' }}>
        <Embed color="#3ba55c" description="Reminder saved for Friday." />
      </Message>
      <Message compact compactAvatar user={neo} time="11:37 AM" content="with the picture turned on" />
    </div>
  );
}
