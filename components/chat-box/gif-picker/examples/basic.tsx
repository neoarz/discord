import { ExpressionPicker } from '#components/expression-picker';
import { GifPicker } from '#components/gif-picker';

const CATEGORIES = [
  { name: 'Favorites', image: '/images/gifs/frog.webp', type: 'favorites' },
  { name: 'Trending GIFs', image: '/images/gifs/kitten.webp', type: 'trending' },
  { name: 'good night', image: '/images/gifs/asleep.webp' },
  { name: 'join vc', image: '/images/gifs/join-vc.webp' },
  { name: 'minecraft', image: '/images/gifs/minecraft-cat.webp' },
  { name: 'hello', image: '/images/gifs/join-us.webp' },
] as const;

export default function GifPickerBasic() {
  return (
    <div className="w-[530px] py-4 px-4">
      <ExpressionPicker tab="gif">
        <GifPicker categories={CATEGORIES} />
      </ExpressionPicker>
    </div>
  );
}
