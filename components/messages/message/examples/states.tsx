import { Message } from '#components/message';
import { ServerTag } from '#components/server-tag';

const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };
const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const alex = { name: 'alex', avatar: '/avatars/2.png' };

export default function MessageStates() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={sam} userTag={<ServerTag name="GAME" badge="leaf" onClick={() => {}} />} time="11:31 AM" content="see the [rules](https://example.com/rules)" edited="Friday, December 25, 2026 at 11:32 AM" />
      <Message time="11:32 AM" content="on my way" hovered />
      <Message content="almost there" state="sending" />
      <Message content="is anyone else offline?" state="failed" />
      <Message user={neo} time="11:35 AM" content="sent quietly" muted />
      <Message user={alex} time="11:36 AM" content="i will be back in ten minutes" timedOut />
      <Message user={neo} time="11:37 AM" content="you replied to this one" highlight="reply" />
      <Message user={neo} time="11:38 AM" content="you jumped to this one" highlight="jump" />
      <Message user={alex} time="11:39 AM" state="unsupported" />
      <Message user={sam} time="11:40 AM" content="@Mods @Events can you read this?" rolesNotAdded />
    </div>
  );
}
