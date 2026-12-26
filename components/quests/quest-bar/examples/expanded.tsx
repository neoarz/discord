import { QuestBar } from '#components/quest-bar';

const quest = {
  name: 'Fortnite',
  logo: 'FORTNITE',
  image: '/images/games/fortnite-art.webp',
  description: 'Play Fortnite for 15 minutes with your Discord client open to unlock 700 Orbs.',
  availableUntil: '1/8/2027',
};

export default function QuestBarExpanded() {
  return (
    <div className="grid w-[359px] gap-4">
      <QuestBar
        name="Rocket League"
        logo={<span className="text-[11px]">ROCKET LEAGUE</span>}
        image="/images/games/rocket-league-art.webp"
        description="Play Rocket League for 15 minutes with your Discord client open to unlock 700 Orbs."
        bonus={1.2}
        nitro
        defaultExpanded
      />
      <QuestBar {...quest} state="accepted" progress={42} buttonLabel="Get the Game" defaultExpanded />
      <QuestBar {...quest} state="accepted" description="Watch the video to win 700 Orbs!" progress={42} buttonLabel="Watch 30s" videoPreview={quest.image} defaultExpanded />
    </div>
  );
}
