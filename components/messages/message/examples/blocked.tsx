import { Message, MessageGroup } from '#components/message';

const alex = { name: 'alex', avatar: '/avatars/2.png' };

export default function MessageBlocked() {
  return (
    <div className="w-[560px] pb-4">
      <MessageGroup type="blocked" messageCount={2}>
        <Message user={alex} time="11:39 AM" content="anyone up for a game?" />
        <Message content="hello?" />
      </MessageGroup>
      <MessageGroup type="ignored" messageCount={1} defaultCollapsed={false}>
        <Message user={alex} time="11:40 AM" content="last try" />
      </MessageGroup>
      <MessageGroup type="spam" messageCount={3} />
      <MessageGroup type="suspended" messageCount={1} />
      <MessageGroup type="unlinked" messageCount={4} userNames={['kim']} />
    </div>
  );
}
