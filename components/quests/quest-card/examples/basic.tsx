import { Badge } from '#components/badge';
import { QuestCard } from '#components/quest-card';

const quest = {
  name: 'Fortnite',
  promoter: 'Epic Games',
  description: 'Play Fortnite for 15 minutes with your Discord client open and win 700 Orbs.',
  endsAt: '1/8',
  image: '/images/games/fortnite-art.webp',
  logo: 'FORTNITE',
};

export default function QuestCardBasic() {
  return (
    <div className="grid w-[696px] min-w-[688px] grid-cols-2 gap-4">
      <QuestCard {...quest} reward="700 Orbs" badges={<Badge variant="expressive">Featured</Badge>} linkLabel="Get the Game" />
      <QuestCard {...quest} reward="700 Orbs" state="accepted" progress={60} linkLabel="Get the Game" hovered />
      <QuestCard {...quest} reward="700 Orbs" description="Watch the video to win 700 Orbs!" linkLabel="Get the Game" buttonLabel="Watch 30s" onPlay={() => {}} />
      <QuestCard {...quest} reward="700 Orbs" state="completed" />
      <QuestCard {...quest} reward="700 Orbs" description="You claimed this reward on 12/20/26" state="claimed" />
    </div>
  );
}
