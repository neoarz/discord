import { QuestBar, QuestBarLaunchCheck, QuestBarNotice, QuestBarPlatforms, QuestBarSteps } from '#components/quest-bar';

const quest = {
  name: 'Fortnite',
  logo: 'FORTNITE',
  image: '/images/games/fortnite-art.webp',
  description: 'Play Fortnite for 15 minutes and win 700 Orbs.',
  availableUntil: '1/8/27',
  state: 'accepted',
  defaultExpanded: true,
} as const;

const STEPS = [
  { label: 'Connect your console to your Discord account', done: true, linkLabel: 'Show Connections' },
  { label: 'Launch Fortnite on your connected console' },
  { label: 'Play for 15 minutes' },
];

export default function QuestBarConsole() {
  return (
    <div className="grid w-[359px] gap-4">
      <QuestBar {...quest} step="select-platform"><QuestBarPlatforms /></QuestBar>
      <QuestBar {...quest} step="console" buttonLabel="Get the Game" onBack={() => {}}>
        <QuestBarSteps steps={STEPS}><QuestBarLaunchCheck gameName="Fortnite" /></QuestBarSteps>
      </QuestBar>
      <QuestBar {...quest} buttonLabel="Get the Game">
        <QuestBarNotice title="Switch to Desktop">Quest progress can only be made on the Discord desktop app</QuestBarNotice>
      </QuestBar>
    </div>
  );
}
