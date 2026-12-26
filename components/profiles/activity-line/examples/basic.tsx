import { ActivityLine } from '#components/activity-line';

export default function ActivityLineBasic() {
  return (
    <div className="w-[260px] py-4 grid gap-3 px-4">
      <ActivityLine activity="Minecraft" activityTooltip="Playing Minecraft" />
      <ActivityLine emoji="🍜" text="Lunch, back at two" />
      <ActivityLine activity="Minecraft" activityCount={3} text="Building a castle" quest />
      <ActivityLine activity="In voice" activityIcon="voice-normal" />
      <ActivityLine size="sm" activity="Minecraft" activityCount={2} />
      <ActivityLine size="sm" emoji="🎧" text="Do not disturb, recording a very long episode today" />
    </div>
  );
}
