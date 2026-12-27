import { useState } from 'react';
import { cn } from '#utils';
import { AttachmentAltButton, AttachmentImageError } from '#components/attachment';
import { Spoiler } from '#components/spoiler';
import { ThumbnailNotFound } from '#components/thumbnail';
import { VideoPlayer } from '#components/video-player';

const ROWS = {
  single: 'inline-block w-fit max-w-full overflow-hidden rounded-[8px]',
  wide: 'max-h-[280px] *:max-h-[280px]',
  pair: 'grid-cols-2 max-h-[280px] *:max-h-[280px]',
  trio: 'grid-cols-[2fr_1fr] grid-rows-2 max-h-[350px] *:first:row-span-2',
  quad: 'grid-cols-2 grid-rows-2 max-h-[350px] *:max-h-[173px]',
  squares: 'grid-cols-3',
} as const;

type Layout = keyof typeof ROWS;

function videoClass(layout: Layout, index: number) {
  return cn(
    'rounded-[2px]',
    layout !== 'single' && 'size-full! min-h-0 max-h-[inherit] [&>img]:object-cover',
    layout === 'trio' && (index === 0 ? 'aspect-[397/350]!' : 'aspect-auto!'),
    layout === 'quad' && 'aspect-[298/173]!',
    (layout === 'pair' || layout === 'squares') && 'aspect-square!',
  );
}

interface PlacedImage extends MediaGalleryImage {
  readonly index: number;
}

/** More than four images: what does not fill a row of three comes first. */
function galleryRows(images: PlacedImage[]): { layout: Layout; images: PlacedImage[] }[] {
  const layout = (['single', 'pair', 'trio', 'quad'] as const)[images.length - 1];
  if (layout) return [{ layout, images }];
  const rest = images.length % 3;
  const rows = { layout: 'squares' as const, images: images.slice(rest) };
  if (rest === 0) return [rows];
  return [{ layout: rest === 1 ? 'wide' : 'pair', images: images.slice(0, rest) }, rows];
}

export interface MediaGalleryImage {
  /** The URL of the picture. An empty string shows the icon for a missing picture. */
  readonly src: string;
  /** The alt text, for screen readers. */
  readonly description?: string;
  /** Blurs this picture until it is clicked. */
  readonly spoiler?: boolean;
  /** Makes it a video of this many seconds, with a play button. `src` is then the picture that stands for it. */
  readonly durationSeconds?: number;
}

export interface MediaGalleryProps {
  /** Draws an ALT button for each description. On video it appears with the controls. */
  showAlt?: boolean;
  /** The pictures and videos, in order. A URL is enough when a picture needs no other fields. */
  images: readonly (string | MediaGalleryImage)[];
  /** Called with the place of the picture that was clicked, counted from 0. Discord then opens it over the whole window. */
  onOpen?: (index: number) => void;
  /** Classes for the box. */
  className?: string;
}

export function MediaGallery({ images, showAlt, onOpen, className }: MediaGalleryProps) {
  if (images.length === 0) return null;
  const single = images.length === 1;
  return (
    <div className={cn('dc-app-component max-w-[min(600px,100%)] overflow-hidden rounded-[8px]', single ? 'w-fit leading-none' : 'grid w-[600px] gap-1', className)}>
      {galleryRows(images.map((image, index) => ({ ...(typeof image === 'string' ? { src: image } : image), index }))).map(({ layout, images: row }, rowIndex) => (
        <div key={rowIndex} className={cn('grid min-w-0 gap-1', ROWS[layout])}>
          {row.map((image) => {
            const { index, src, description, spoiler, durationSeconds } = image;
            const key = `${index}:${src}`;
            const item = durationSeconds === undefined ? (
              <GalleryPicture key={key} image={image} layout={layout} showAlt={showAlt} onOpen={() => onOpen?.(index)} />
            ) : (
              <VideoPlayer key={key} poster={src} durationSeconds={durationSeconds} className={videoClass(layout, index)}>
                {showAlt && description && (
                  <span className="opacity-0 group-dc-hover/video:opacity-100 focus-within:opacity-100 [&_button]:top-1 [&_button]:bottom-auto">
                    <AttachmentAltButton>{description}</AttachmentAltButton>
                  </span>
                )}
              </VideoPlayer>
            );
            return spoiler ? <Spoiler key={key} className="min-h-0 w-full rounded-[2px] [&>div]:size-full [&>div]:max-h-[inherit]">{item}</Spoiler> : item;
          })}
        </div>
      ))}
    </div>
  );
}

interface GalleryPictureProps {
  image: PlacedImage;
  layout: Layout;
  showAlt?: boolean;
  onOpen: () => void;
}

// Discord shapes each cell from the image size clamped to the limits of a 600px gallery.
function pictureRatio(layout: Layout, index: number, width: number, height: number) {
  if (layout === 'squares') return 1;
  if (layout === 'single' || (layout === 'trio' && index > 0)) return undefined;
  if (layout === 'wide') return Math.min(600, width) / Math.min(350, height);
  const maxWidth = layout === 'trio' ? 397 : 298;
  const maxHeight = layout === 'trio' ? 350 : layout === 'quad' ? 173 : 298;
  return Math.min(width, maxWidth) / Math.min(height, maxHeight);
}

function GalleryPicture({ image: { src, index, description }, layout, showAlt, onOpen }: GalleryPictureProps) {
  const [failed, setFailed] = useState(false);
  const [size, setSize] = useState({ width: Infinity, height: Infinity });
  const ratio = pictureRatio(layout, index, size.width, size.height);
  const single = layout === 'single';
  const alt = description || 'Image';
  const box = cn('relative block min-h-0 min-w-0 overflow-hidden rounded-[3px]', single ? 'w-fit max-w-full' : 'h-full w-full max-h-[inherit]');
  return (
    <span className={box} style={{ aspectRatio: ratio }}>
      {!src ? <ThumbnailNotFound className={single ? 'size-[350px]' : 'size-full'} /> : failed ? (
        <AttachmentImageError alt={alt} className={single ? undefined : 'absolute inset-0 size-full!'} />
      ) : (
        <>
          <button type="button" aria-label={alt} onClick={onOpen} className={cn('dc-focus-ring block cursor-zoom-in', !single && 'absolute inset-0 size-full')}>
            <img
              src={src}
              alt={description ?? ''}
              className={cn('block object-cover', single ? 'max-h-[350px] max-w-full' : 'size-full', layout === 'quad' && 'object-top')}
              onLoad={({ currentTarget }) => setSize({ width: currentTarget.naturalWidth, height: currentTarget.naturalHeight })}
              onError={() => setFailed(true)}
            />
          </button>
          {showAlt && description && <AttachmentAltButton>{description}</AttachmentAltButton>}
        </>
      )}
    </span>
  );
}
