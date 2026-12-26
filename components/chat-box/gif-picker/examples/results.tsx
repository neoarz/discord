import { ExpressionPicker } from '#components/expression-picker';
import { GifPicker } from '#components/gif-picker';

const RESULTS = [
  { src: '/images/gifs/frog.png', description: 'A frog with a slice of orange', ratio: 0.8, favorite: true },
  { src: '/images/gifs/minecraft-cat.png', description: 'A cat in Minecraft', ratio: 0.82 },
  { src: '/images/gifs/kitten.gif', description: 'A kitten that walks', ratio: 0.75 },
  { src: '/images/gifs/swing.png', description: 'Someone on a swing', ratio: 0.68 },
  { src: '/images/gifs/join-us.png', description: 'Join us', ratio: 0.54 },
  { src: '/images/gifs/asleep.png', description: 'Asleep at the desk', ratio: 0.66 },
];

export default function GifPickerResults() {
  return (
    <div className="w-[530px] py-4 grid gap-4 px-4">
      <ExpressionPicker tab="gif">
        <GifPicker title="Trending GIFs" results={RESULTS} />
      </ExpressionPicker>
      <ExpressionPicker tab="gif" className="h-[240px]">
        <GifPicker title="Favorites" favorites results={[]} />
      </ExpressionPicker>
    </div>
  );
}
