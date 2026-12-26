import { GameCardRecent, GameCardSkeleton } from '#components/game-card';

export default function GameCardJumpBackIn() {
  return (
    <div className="w-[890px] py-4 flex flex-wrap gap-4 px-4">
      <GameCardRecent name="Minecraft" image="/images/games/minecraft-poster.webp" subtext="Playing now" news={{ text: 'Patch 2.1 is out: new islands, and boats that no longer sink.', image: '/images/media/lagoon.webp' }} />
      <GameCardRecent name="VALORANT" image="/images/games/valorant-poster.webp" subtext="Last played 2 days ago" hovered />
      <GameCardSkeleton type="recent" />
    </div>
  );
}
