import { Carousel } from '#components/carousel';

const SLIDES = [
  { title: 'Game nights', image: '/images/media/lounge.webp' },
  { title: 'Movie nights', image: '/images/media/city.webp' },
  { title: 'Tournaments', image: '/images/games/rocket-league-art.webp' },
].map(({ title, image }) => (
  <div key={title} className="flex h-full items-center justify-center text-[24px]/[30px] font-semibold text-white" style={{ background: `url(${image}) center / cover` }}>{title}</div>
));

export default function CarouselBasic() {
  return <Carousel className="w-[352px]" aria-label="Events" slides={SLIDES} />;
}
