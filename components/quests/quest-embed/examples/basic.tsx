import { Message } from '#components/message';
import { QuestEmbed } from '#components/quest-embed';

export default function QuestEmbedBasic() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="11:36 AM">
        <QuestEmbed
          name="Fortnite"
          reward="700 Orbs"
          description="Play Fortnite for 15 minutes with your Discord client open to unlock 700 Orbs."
          promoter="Epic Games"
          endsAt="1/8"
          image="/images/games/fortnite-art.webp"
          logo="FORTNITE"
        />
      </Message>
    </div>
  );
}
