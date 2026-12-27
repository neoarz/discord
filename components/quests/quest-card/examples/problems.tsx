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

export default function QuestCardProblems() {
  return (
    <div className="grid w-[696px] min-w-[688px] grid-cols-2 gap-4">
      <QuestCard {...quest} state="accepted" description="Play Fortnite for 15 minutes and win 700 Orbs." buttonLabel="Check For Launches" error="Fortnite not detected" />
      <QuestCard {...quest} state="accepted" linkLabel="Get the Game" hint="Use the desktop app to make progress!" />
    </div>
  );
}
