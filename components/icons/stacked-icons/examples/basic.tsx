import { StackedIcons } from '#components/stacked-icons';

export default function StackedIconsBasic() {
  return (
    <div className="w-fit py-4 flex gap-6 px-4">
      <StackedIcons images={['/images/servers/game-night.png', '/images/servers/book-club.png']} />
      <StackedIcons shape="squircle" images={['/images/servers/chess-club.png', '/images/servers/art-club.png']} />
      <StackedIcons shape={['rounded', 'squircle']} images={['/images/servers/game-night.png', '/images/servers/art-club.png']} />
      <StackedIcons images={['/images/servers/game-night.png']} />
    </div>
  );
}
