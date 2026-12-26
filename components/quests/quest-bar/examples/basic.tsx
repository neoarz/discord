import { QuestBar, QuestBarActivity } from '#components/quest-bar';

const quest = {
  name: 'Fortnite',
  logo: 'FORTNITE',
  image: '/images/games/fortnite-art.webp',
  description: 'Play Fortnite for 15 minutes with your Discord client open to unlock 700 Orbs.',
  availableUntil: '1/8/2027',
  claimBy: '2/8/2027',
};

export default function QuestBarBasic() {
  return (
    <div className="grid w-[359px] gap-4">
      <QuestBar {...quest} />
      <QuestBar {...quest} state="accepted" progress={42} />
      <QuestBar {...quest} state="completed" />
      <QuestBarActivity iconUrl="/images/games/fortnite.webp" reward="700 Orbs" orbs description={quest.description} linkLabel="Get the Game" />
    </div>
  );
}
