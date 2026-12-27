import { useId, useState, type ComponentProps } from 'react';
import { cn } from '#utils';
import { Skeleton } from '#components/skeleton';

export interface GameCardProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** The line under the cover. It is also written on the cover when there is no picture. */
  name: string;
  /** The URL of the cover art, three wide and four high. Another shape is stretched. */
  image?: string;
  /** The URL of the game icon, drawn on a blurred copy of itself when `image` is missing or does not load. */
  iconUrl?: string;
  /** Drawn under the name on the cover, only when neither picture is there. */
  releaseYear?: number;
  /** The place in a list of trending games. It makes the card larger, and is drawn on the cover while you point at it. */
  rank?: number;
  /** Drawn at the bottom of a cover with a `rank` while you point at it, two at most. */
  genres?: readonly string[];
  /** Draw the hover state, for screenshots. */
  hovered?: boolean;
}

function GameCardCover({ name, image, iconUrl, releaseYear, rank, placeholder }: GameCardProps & { placeholder?: boolean }) {
  const [failed, setFailed] = useState<string[]>([]);
  const [loaded, setLoaded] = useState<string>();
  const small = rank !== undefined;
  const hasCover = image && !failed.includes(image);
  const src = hasCover ? image : iconUrl;
  if (src && !failed.includes(src)) {
    const loading = placeholder && loaded !== src && <Skeleton className={cn(PLACEHOLDER, 'pointer-events-none absolute inset-0 z-1 size-full rounded-[inherit]')} />;
    const picture = (
      <img
        key={src}
        draggable={false}
        className={hasCover ? 'size-full object-fill' : 'relative aspect-square w-[85%] rounded-[8px] object-cover'}
        src={src}
        alt=""
        onLoad={() => setLoaded(src)}
        onError={() => setFailed([...failed, src])}
      />
    );
    if (hasCover) return <>{loading}{picture}</>;
    return (
      <span className="relative flex size-full items-center justify-center overflow-hidden rounded-[inherit] bg-dc-background-base-low">
        {loading}
        <img draggable={false} className="absolute inset-0 size-full scale-120 object-cover blur-[24px]" src={src} alt="" />
        {picture}
      </span>
    );
  }
  return (
    <span className="flex size-full flex-col items-center bg-[#423d80] p-3 text-center text-dc-text-overlay-light">
      <span className="flex-1" />
      <span className={cn('font-medium', small ? 'line-clamp-3 text-[12px]/[16px]' : 'line-clamp-4 text-[16px]/[20px]')}>{name}</span>
      <span className="flex-1" />
      {releaseYear !== undefined && <span className={cn('font-normal', small ? 'text-[10px]/[12px]' : 'text-[14px]/[18px]')}>({releaseYear})</span>}
    </span>
  );
}

export function GameCard({ name, image, iconUrl, releaseYear, rank, genres = [], hovered, className, ...props }: GameCardProps) {
  const isRanked = rank !== undefined;
  return (
    <button
      type="button"
      aria-label={isRanked ? `#${rank}, ${name}, view game profile` : `${name}, view game profile`}
      data-discord-hovered={hovered || undefined}
      className={cn('group/game dc-focus-ring flex shrink-0 cursor-pointer flex-col gap-2 text-left font-dc text-[16px]/[20px]', isRanked ? 'w-45 font-semibold text-dc-text-strong' : 'w-42 font-medium text-dc-text', className)}
      {...props}
    >
      <span className={cn('relative block aspect-3/4 w-full overflow-hidden shadow-dc-low', isRanked ? 'rounded-[16px]' : 'rounded-[12px] group-hover/game:shadow-dc-high group-data-discord-hovered/game:shadow-dc-high')}>
        <span className="relative block size-full rounded-[inherit] transition-transform duration-600 ease-[cubic-bezier(.16,1,.3,1)] motion-safe:group-hover/game:scale-106 motion-safe:group-data-discord-hovered/game:scale-106 motion-reduce:transition-none">
          <GameCardCover name={name} image={image} iconUrl={iconUrl} releaseYear={releaseYear} rank={rank} placeholder={!isRanked} />
        </span>
        {isRanked && (
          <span className="absolute inset-0 bg-[radial-gradient(80%_45%_at_0_0,rgb(0_0_0/0.85)_0,transparent_100%),linear-gradient(180deg,transparent_48%,rgb(0_0_0/0.45)_70%,#000_96%)] pt-2 pl-3 text-[44px]/[44px] font-bold text-white opacity-0 transition-opacity duration-200 ease-[cubic-bezier(.4,0,.2,1)] group-dc-hover/game:opacity-100" aria-hidden>
            {rank}
            {genres.length > 0 && <span className="absolute inset-x-3 bottom-3 line-clamp-2 text-[12px]/[16px] font-medium">{genres.slice(0, 2).join(' • ')}</span>}
          </span>
        )}
      </span>
      <span className="w-full truncate">{name}</span>
    </button>
  );
}

export interface GameCardRecentProps extends Omit<GameCardProps, 'rank' | 'genres'> {
  /** The line under the name, such as `Last played 2 days ago` or `Playing now`. */
  subtext: string;
  /** The latest news of the game, under the subtext. */
  news?: {
    /** One or two lines. The rest is cut off. */
    readonly text: string;
    /** The URL of a small square picture before the text. It is hidden when it does not load. */
    readonly image?: string;
    /** Describes the news picture to screen readers. */
    readonly imageAlt?: string;
  };
}

export function GameCardRecent({ name, image, iconUrl, releaseYear, subtext, news, hovered, className, ...props }: GameCardRecentProps) {
  const statusId = useId();
  const newsId = useId();
  const imageId = useId();
  const [failed, setFailed] = useState<string>();
  const imageSrc = news?.image !== failed ? news?.image : undefined;
  const descriptions = [statusId, news && newsId, imageSrc && news?.imageAlt && imageId].filter(Boolean);
  return (
    <button
      type="button"
      aria-label={`${name}, view game profile`}
      aria-describedby={descriptions.join(' ')}
      data-discord-hovered={hovered || undefined}
      className={cn('dc-focus-ring flex min-h-44 w-105 max-w-full shrink-0 cursor-pointer items-end gap-4 rounded-[12px] bg-dc-background-surface-high p-4 text-left font-dc text-[14px]/[18px] text-dc-text hover:bg-dc-background-surface-higher data-discord-hovered:bg-dc-background-surface-higher', className)}
      {...props}
    >
      <span className="aspect-3/4 w-27 shrink-0 overflow-hidden rounded-[8px]">
        <GameCardCover name={name} image={image} iconUrl={iconUrl} releaseYear={releaseYear} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="truncate text-[16px]/[20px] font-semibold">{name}</span>
        <span id={statusId} className="text-dc-text-subtle">{subtext}</span>
        {news && (
          <span className="flex items-center gap-2">
            {imageSrc && <img id={news.imageAlt ? imageId : undefined} className="size-12 shrink-0 rounded-[4px] object-cover" key={imageSrc} src={imageSrc} alt={news.imageAlt ?? ''} onError={() => setFailed(imageSrc)} />}
            <span id={newsId} className="line-clamp-2 min-w-0">{news.text.trim() || 'Latest update'}</span>
          </span>
        )}
      </span>
    </button>
  );
}

const PLACEHOLDER = 'bg-dc-icon-muted/10 opacity-100 motion-safe:animate-pulse motion-safe:[animation-delay:-1.4s] motion-safe:[animation-duration:2.8s] motion-safe:[animation-timing-function:ease-in-out]';
const SKELETONS = { cover: 'w-42', ranked: 'w-45', recent: 'relative min-h-44 w-105 max-w-full items-end rounded-[12px] bg-dc-background-surface-high p-4' } as const;

export interface GameCardSkeletonProps extends ComponentProps<'div'> {
  /** The card it stands in for: a GameCard, one with a `rank`, or a GameCardRecent. */
  type?: keyof typeof SKELETONS;
}

export function GameCardSkeleton({ type = 'cover', className, ...props }: GameCardSkeletonProps) {
  const isRecent = type === 'recent';
  return (
    <div aria-hidden className={cn('flex shrink-0', isRecent ? 'gap-4' : 'flex-col gap-2', SKELETONS[type], className)} {...props}>
      {isRecent && <Skeleton className={cn(PLACEHOLDER, 'absolute inset-0 rounded-[inherit]')} />}
      <Skeleton className={cn(PLACEHOLDER, 'aspect-3/4', isRecent ? 'relative w-27 shrink-0 rounded-[8px]' : ['w-full shadow-dc-low', type === 'ranked' ? 'rounded-[16px]' : 'rounded-[12px]'])} />
      {isRecent ? (
        <span className="relative flex min-w-0 flex-1 flex-col gap-2">
          <Skeleton className={cn(PLACEHOLDER, 'h-6 w-3/5 rounded-[4px]')} />
          <Skeleton className={cn(PLACEHOLDER, 'h-4 w-2/5 rounded-[4px]')} />
          <Skeleton className={cn(PLACEHOLDER, 'h-8 w-9/10 rounded-[4px]')} />
        </span>
      ) : (
        <Skeleton className={cn(PLACEHOLDER, 'h-5 w-7/10 rounded-[4px]')} />
      )}
    </div>
  );
}
