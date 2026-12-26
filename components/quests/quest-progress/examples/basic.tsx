import { QuestProgress } from '#components/quest-progress';
import { QuestReward } from '#components/quest-reward';

export default function QuestProgressBasic() {
  return (
    <div className="flex w-[424px] items-center gap-5">
      <QuestProgress value={0}><QuestReward size="100%" /></QuestProgress>
      <QuestProgress value={42}><QuestReward size="100%" /></QuestProgress>
      <QuestProgress value={100}><QuestReward size="100%" /></QuestProgress>
      <QuestProgress value={65} size={76}><QuestReward size="100%" /></QuestProgress>
      <QuestProgress value={65} size={76} text="65%"><QuestReward size="100%" /></QuestProgress>
      <QuestProgress value={65} glow><QuestReward size="100%" /></QuestProgress>
    </div>
  );
}
