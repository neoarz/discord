import { useEffect, useState } from 'react';
import { cn } from '#utils';
import { AttachmentImageError, AttachmentLoading } from '#components/attachment';
import { Icon } from '#components/icon';
import { Tooltip } from '#components/tooltip';

export interface GifProps {
  /** The URL of the GIF. */
  src: string;
  /** What the picture shows, for screen readers. */
  description?: string;
  /** The width in pixels, at most 550. Without `height`, a smaller picture keeps its own width. */
  width?: number;
  /** The height in pixels, at most 350. Set it to keep the space free while the picture loads. */
  height?: number;
  /** Set it to `false` to draw the GIF mark that Discord puts on a GIF that stands still. It does not stop the picture itself. */
  playing?: boolean;
  /** Starts with the star filled. */
  defaultFavorite?: boolean;
  /** Shows the star as if the pointer is over the GIF, for screenshots. */
  hovered?: boolean;
  /** Called when the picture is clicked. */
  onOpen?: () => void;
  /** Called by the star, with whether it is a favorite now. */
  onFavoriteChange?: (favorite: boolean) => void;
  /** Classes for the box. */
  className?: string;
}

export function Gif({ src, description, width = 400, height, playing = true, defaultFavorite, hovered, onOpen, onFavoriteChange, className }: GifProps) {
  const [loadedSrc, setLoadedSrc] = useState<string>();
  const [failedSrc, setFailedSrc] = useState<string>();
  if (failedSrc === src) return <AttachmentImageError width={width} height={height} alt={description ?? 'Image'} className={className} />;
  return (
    <div data-discord-hovered={hovered || undefined} className={cn('group/gif relative w-fit overflow-hidden rounded-[8px]', loadedSrc !== src && 'bg-black/4', className)} style={{ maxWidth: `min(100%, ${Math.min(550, width)}px)` }}>
      <img
        className="block max-h-[350px] max-w-full cursor-pointer object-cover"
        src={src}
        width={height ? Math.min(width, 350 * width / height) : undefined}
        style={{ aspectRatio: height ? width / height : undefined }}
        alt={description ?? 'Image'}
        onLoad={() => setLoadedSrc(src)}
        onError={() => setFailedSrc(src)}
      />
      {onOpen && <button type="button" aria-label={description || 'Image'} className="dc-focus-ring absolute inset-0 cursor-pointer rounded-[8px] outline-offset-[-3px]" onClick={onOpen} />}
      {loadedSrc !== src && <AttachmentLoading key={src} />}
      {!playing && <GifTag className="absolute top-1.5 left-1.5 group-focus-within/gif:opacity-0 group-dc-hover/gif:opacity-0" />}
      <span className="absolute top-1.5 left-1.5 -translate-y-4 opacity-0 group-focus-within/gif:translate-y-0 group-focus-within/gif:opacity-100 group-dc-hover/gif:translate-y-0 group-dc-hover/gif:opacity-100 motion-safe:transition-[translate,opacity] motion-safe:duration-[200ms,100ms]"><GifFavoriteButton key={src} defaultFavorite={defaultFavorite} onChange={onFavoriteChange} /></span>
    </div>
  );
}

const PULSE_MS = 500;

export interface GifFavoriteButtonProps {
  /** Starts with the star filled. A click fills or empties it. */
  defaultFavorite?: boolean;
  /** Called with whether it is a favorite now. */
  onChange?: (favorite: boolean) => void;
}

export function GifFavoriteButton({ defaultFavorite = false, onChange }: GifFavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(defaultFavorite);
  const [isPulsing, setIsPulsing] = useState(false);
  useEffect(() => {
    if (!isPulsing) return;
    const timer = setTimeout(() => setIsPulsing(false), PULSE_MS);
    return () => clearTimeout(timer);
  }, [isPulsing]);
  const isRippling = isFavorite && isPulsing;
  const label = isFavorite ? 'Remove from Favorites' : 'Add to Favorites';
  return (
    <Tooltip label={label}>
      <button
        type="button"
        aria-label={label}
        className={cn('dc-focus-ring relative block cursor-pointer rounded-[5px] bg-dc-background-base-low p-1.5 text-dc-icon-strong hover:text-dc-yellow-300 focus-visible:text-dc-yellow-300', isFavorite && 'text-dc-yellow-300')}
        onClick={() => { setIsFavorite(!isFavorite); setIsPulsing(true); onChange?.(!isFavorite); }}
      >
        <Icon name={isFavorite ? 'star' : 'star-outline'} size={20} className={isRippling ? 'motion-safe:animate-[dc-gif-bounce_.4s_linear]' : undefined} />
        {isRippling && <span className="pointer-events-none absolute inset-0 z-5 rounded-full border-2 border-dc-yellow-300 opacity-0 motion-safe:animate-[dc-gif-ripple_.45s_ease]" />}
      </button>
    </Tooltip>
  );
}

export function GifTag({ className }: {
  /** Classes for the mark, such as its place. */
  className?: string;
}) {
  return (
    <svg className={className} width={29} height={22} viewBox="0 0 29 22" fill="none" aria-hidden>
      <rect width={29} height={22} rx={3} fill="#202225" fillOpacity={0.8} />
      <path fill="#fff" d="M8.017 16.205c-.841 0-1.585-.217-2.233-.652-.648-.435-1.15-1.044-1.508-1.827-.358-.793-.537-1.702-.537-2.726 0-1.015.189-1.914.566-2.697.387-.783.942-1.397 1.667-1.842.735-.444 1.61-.667 2.625-.667.86 0 1.629.184 2.305.551.687.368 1.204.885 1.552 1.552l-1.639 1.174c-.493-.908-1.227-1.363-2.204-1.363-.889 0-1.57.29-2.044.87-.474.57-.71 1.378-.71 2.422 0 1.054.236 1.866.71 2.436.474.57 1.155.856 2.044.856.397 0 .76-.073 1.088-.218.338-.155.6-.363.783-.623v-1.247H8.177v-1.885h4.364v5.684h-1.711l-.275-.957c-.57.773-1.416 1.16-2.538 1.16ZM16.544 16.002h-2.117V5.997h2.117ZM20.693 16.002h-2.117V5.997h6.685v1.914h-4.568v2.378h3.712v1.914h-3.712Z" />
    </svg>
  );
}
