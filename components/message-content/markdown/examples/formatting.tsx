import { Message } from '#components/message';

const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };

const TEXT = `# Heading 1
## Heading 2
### Heading 3
**bold**, *italic*, __underline__, ~~strike~~ and \`code\`
A [link](https://example.com), a ||spoiler|| and an emoji 🔥
- a list item
  - a nested item
> a quote
1. a numbered item
-# small text
\`\`\`
a code block
\`\`\``;

export default function MarkdownFormatting() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={sam} time="11:32 AM" content={TEXT} />
    </div>
  );
}
