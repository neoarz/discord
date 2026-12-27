import { QuestCard } from '#components/quest-card';

const quest = {
  name: 'Fortnite',
  reward: '700 Orbs',
  promoter: 'Epic Games',
  description: 'Play Fortnite for 15 minutes with your Discord client open and win 700 Orbs.',
  endsAt: '1/8',
  image: '/images/games/fortnite-art.webp',
  logo: 'FORTNITE',
};

export default function QuestCardBonus() {
  return (
    <div className="grid w-[696px] min-w-[688px] grid-cols-2 gap-4">
      <QuestCard {...quest} linkLabel="Get the Game" bonus={1.2} nitro />
      <QuestCard {...quest} description="Watch the video to win 700 Orbs!" linkLabel="Get the Game" buttonLabel="Watch 30s" onPlay={() => {}} bonus={1.2} />
    </div>
  );
}
