import { QuestReward, QuestRewardBonus } from '#components/quest-reward';

export default function QuestRewardBasic() {
  return (
    <div className="flex w-[440px] items-center gap-4">
      <QuestReward />
      <QuestReward size={48} />
      <QuestReward image="nitro" />
      <QuestReward learnMore="text" hovered />
      <QuestReward size={48} learnMore="icon" hovered />
      <QuestRewardBonus value={1.2} nitro />
    </div>
  );
}
