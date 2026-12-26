import { InviteTemplate } from '#components/invite';
import { Message } from '#components/message';

export default function InviteServerTemplate() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="8:14 PM" content="https://discord.new/gamenight">
        <InviteTemplate name="Game Night" usageCount={128} />
        <InviteTemplate name="Game Night" usageCount={0} state="expired" />
      </Message>
    </div>
  );
}
