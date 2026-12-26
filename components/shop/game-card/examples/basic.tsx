import { GameCard, GameCardSkeleton } from '#components/game-card';

export default function GameCardBasic() {
  return (
    <div className="w-[960px] py-4 flex flex-wrap gap-4 px-4">
      <GameCard name="Minecraft" image="/images/games/minecraft-poster.webp" />
      <GameCard name="Overwatch" image="/images/games/overwatch-poster.webp" hovered />
      <GameCard name="Trackmania" image="/images/games/trackmania-poster.webp" rank={1} genres={['Racing', 'Sports']} hovered />
      <GameCard name="VALORANT" image="/images/games/valorant-poster.webp" rank={2} />
      <GameCardSkeleton />
    </div>
  );
}
