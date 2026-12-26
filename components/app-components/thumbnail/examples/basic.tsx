import { Message } from '#components/message';
import { Section } from '#components/section';
import { Thumbnail } from '#components/thumbnail';

const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function ThumbnailBasic() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={bored} time="11:19 AM">
        <Section accessory={<Thumbnail src="/avatars/neo.webp" description="neo’s avatar" showAlt />}>{'### neo\nLevel **3**\n-# 765 total XP'}</Section>
      </Message>
      <Message user={bored} time="11:20 AM">
        <Section leading={<Thumbnail size="sm" src="/avatars/1.png" />}>{'**sam**\n-# 12 wins'}</Section>
        <Section accessory={<Thumbnail size="lg" spoiler src="/avatars/2.png" />}>{['### Next game', 'Friday at 8 PM', '-# In Lounge']}</Section>
      </Message>
    </div>
  );
}
