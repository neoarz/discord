import { Message } from '#components/message';
import { ServerTag } from '#components/server-tag';

const neo = { name: 'neo', avatar: '/avatars/neo.webp', color: '#5296d6' };

export default function MessageBasic() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={neo} userTag={<ServerTag name="levi" badge="leaf" onClick={() => {}} />} time="11:31 AM" content="hey, how do i get the event pings?" />
      <Message content="asking for a friend" />
    </div>
  );
}
