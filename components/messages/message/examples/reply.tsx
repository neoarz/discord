import { Message } from '#components/message';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function MessageReply() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={neo} time="11:31 AM" content="hey, how do i get the event pings?" />
      <Message
        user={bored}
        time="11:31 AM"
        context={{ type: 'reply', user: neo, text: 'hey, how do i get the event pings?' }}
        content="Welcome, <@neo>! Grab a role in <#roles>."
      />
    </div>
  );
}
