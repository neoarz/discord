import { Message } from '#components/message';

const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };

export default function CodeBlockMarkdown() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={sam} time="11:34 AM" content={'changed the prefix\n```diff\n- prefix: "!"\n+ prefix: "?"\n```\n```json\n{ "prefix": "?", "cooldown": 5 }\n```'} />
    </div>
  );
}
