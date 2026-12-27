import { Message } from '#components/message';
import { QuestEmbed } from '#components/quest-embed';

const quest = {
  name: 'Fortnite',
  reward: '700 Orbs',
  description: 'Play Fortnite for 15 minutes with your Discord client open and win 700 Orbs.',
  promoter: 'Epic Games',
  image: '/images/games/fortnite-art.webp',
  logo: 'FORTNITE',
};

export default function QuestEmbedEnded() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="11:36 AM">
        <QuestEmbed {...quest} endedAt="1/8" linkLabel="Get the Game" />
        <QuestEmbed {...quest} endsAt="1/8" blocked />
      </Message>
    </div>
  );
}
