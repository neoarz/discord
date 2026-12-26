import { StackedIcons } from '#components/stacked-icons';

export default function StackedIconsBasic() {
  return (
    <div className="w-fit py-4 flex gap-6 px-4">
      <StackedIcons images={['/images/servers/game-night.webp', '/images/servers/book-club.webp']} />
      <StackedIcons shape="squircle" images={['/images/servers/chess-club.webp', '/images/servers/art-club.webp']} />
      <StackedIcons shape={['rounded', 'squircle']} images={['/images/servers/game-night.webp', '/images/servers/art-club.webp']} />
      <StackedIcons images={['/images/servers/game-night.webp']} />
    </div>
  );
}
