import { UserProfileStatusBubble as Bubble } from '#components/user-profile';

export default function UserProfileStatusBubble() {
  return (
    <div className="w-[300px] py-4 grid gap-9 px-6 pt-8 pb-6">
      <Bubble emoji="🍜" text="Lunch, back at two" />
      <Bubble text="Building a very large castle with a moat, a bridge and four towers" />
      <Bubble emoji="🎧" />
      <Bubble editable />
    </div>
  );
}
