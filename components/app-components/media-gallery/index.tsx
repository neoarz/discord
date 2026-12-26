import { useState } from 'react';
import { cn } from '#utils';
import { AttachmentAltButton } from '#components/attachment';
import { Spoiler } from '#components/spoiler';
import { ThumbnailNotFound } from '#components/thumbnail';
import { VideoPlayer } from '#components/video-player';

const GALLERY_CLASS: Readonly<Record<number, string>> = {
  1: 'inline-block w-fit max-w-full overflow-hidden rounded-[8px] *:max-h-[350px] *:w-auto *:max-w-full',
  2: 'w-full grid-cols-2 *:h-full *:max-h-[280px]',
  3: 'h-[350px] w-full grid-cols-[2fr_1fr] grid-rows-2 *:size-full *:min-h-0 *:first:row-span-2',
  4: 'w-full grid-cols-2 *:aspect-square *:max-h-[173px] *:w-full',
};
const ROW_CLASS = 'w-full grid-cols-3 *:aspect-square *:size-full';
const WIDE_CLASS = 'w-full *:max-h-[280px] *:w-full';

interface PlacedImage extends MediaGalleryImage {
  /** Its place in the whole gallery. */
  readonly index: number;
}

/** More than four images: what does not fill a row of three comes first. */
function galleryRows(images: readonly PlacedImage[]): { className: string | undefined; images: readonly PlacedImage[] }[] {
  const layout = GALLERY_CLASS[images.length];
  if (layout) return [{ className: layout, images }];
  const rest = images.length % 3;
  const rows = { className: ROW_CLASS, images: images.slice(rest) };
  if (rest === 0) return [rows];
  return [{ className: rest === 1 ? WIDE_CLASS : GALLERY_CLASS[rest], images: images.slice(0, rest) }, rows];
}

export interface MediaGalleryImage {
  /** The URL of the picture. If it does not load, an icon takes its place. */
  readonly src: string;
  /** The alt text, for screen readers. */
  readonly description?: string;
  /** Blurs this picture until it is clicked. */
  readonly spoiler?: boolean;
  /** Makes it a video of this many seconds, with a play button. `src` is then the picture that stands for it. */
  readonly durationSeconds?: number;
}

export interface MediaGalleryProps {
  /** Draws an ALT button on every picture that has a `description`. */
  showAlt?: boolean;
  /** The pictures and videos, in order. A URL is enough when a picture needs no other fields. */
  images: readonly (string | MediaGalleryImage)[];
  /** Called with the place of the picture that was clicked, counted from 0. Discord then opens it over the whole window. */
  onOpen?: (index: number) => void;
  /** Classes for the box. */
  className?: string;
}

export function MediaGallery({ images, showAlt, onOpen, className }: MediaGalleryProps) {
  return (
    <div className={cn('max-w-[min(600px,100%)] overflow-hidden rounded-[8px]', images.length === 1 ? 'w-fit leading-none' : 'grid gap-1', className)}>
      {galleryRows(images.map((image, index) => ({ ...(typeof image === 'string' ? { src: image } : image), index }))).map((row, rowIndex) => (
        <div key={rowIndex} className={cn('grid gap-1', row.className)}>
          {row.images.map(({ index, src, description = '', spoiler, durationSeconds }) => {
            const key = `${index}:${src}`;
            const className = spoiler ? 'size-full max-h-[inherit]' : undefined;
            const item = durationSeconds === undefined
              ? <GalleryPicture key={key} src={src} alt={description} showAlt={showAlt} className={className} onOpen={() => onOpen?.(index)} />
              : <VideoPlayer key={key} poster={src} durationSeconds={durationSeconds} className={cn('rounded-none', images.length > 1 && 'size-full! min-h-0', className)} />;
            return spoiler ? <Spoiler key={key} className="*:inert:size-full">{item}</Spoiler> : item;
          })}
        </div>
      ))}
    </div>
  );
}

interface GalleryPictureProps {
  src: string;
  alt: string;
  showAlt?: boolean;
  className?: string;
  onOpen: () => void;
}

function GalleryPicture({ src, alt, showAlt, className, onOpen }: GalleryPictureProps) {
  const [missing, setMissing] = useState<string>();
  if (missing === src) return <span className={cn('flex items-center overflow-hidden', className)}><ThumbnailNotFound className="size-[350px]" /></span>;
  const described = showAlt && alt;
  const picture = <img className={cn('cursor-zoom-in object-cover', described ? 'block size-full max-h-[inherit]' : className)} src={src} alt={alt} onClick={onOpen} onError={() => setMissing(src)} />;
  if (!described) return picture;
  return (
    <span className={cn('relative block min-w-0', className)}>
      {picture}
      <AttachmentAltButton>{alt}</AttachmentAltButton>
    </span>
  );
}
