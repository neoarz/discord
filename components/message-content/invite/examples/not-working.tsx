import { InviteExpired, InviteResolving } from '#components/invite';
import { Message } from '#components/message';

export default function InviteNotWorking() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="8:14 PM">
        <InviteExpired />
        <InviteExpired own />
        <InviteExpired error={{ title: 'This server is currently full.', description: 'Please try again later.' }} />
        <InviteResolving />
      </Message>
    </div>
  );
}
