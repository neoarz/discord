import { Avatar } from '#components/avatar';
import { QuestRewardCard as Card } from '#components/quest-reward';
import foxHatImage from '#assets/decorations/fox-hat-moving.webp';

const reward = { name: 'Fortnite', claimedAt: '12/20', logo: 'FORTNITE' };

export default function QuestRewardCard() {
  return (
    <div className="grid w-[696px] grid-cols-3 gap-6">
      <Card {...reward} reward="700 Orbs" />
      <Card {...reward} reward="700 Orbs" hovered />
      <Card {...reward} reward="Fox Hat" image="/images/games/fortnite-art.webp" avatar={<Avatar src="/avatars/neo.webp" size={120} decoration={foxHatImage} />} />
    </div>
  );
}
