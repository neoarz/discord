import { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '#utils';
import { AttachmentAltButton } from '#components/attachment';
import { Icon } from '#components/icon';
import { Spoiler } from '#components/spoiler';
import { Tooltip } from '#components/tooltip';

const SIZES = { sm: 'size-10', md: 'size-[60px]', lg: 'size-[85px]' } as const;
const RESPONSIVE = { 'auto-md': ['sm', 'md'], 'auto-lg': ['md', 'lg'] } as const;
/** A thumbnail is large in a wider message, if this much is left beside the edges of a Container and a leading Thumbnail. */
const NARROW_MESSAGE = 480;
const LEAST_ROOM = 440;
const CONTAINER_EDGES = 34;
const LEADING_GAP = 12;

export interface ThumbnailProps {
  /** The URL of the picture. If it does not load, an icon takes its place. */
  src: string;
  /** The alt text, for screen readers. */
  description?: string;
  /** Draws an ALT button that opens the `description`. */
  showAlt?: boolean;
  /** The side of the square: 40, 60 or 85 pixels. `auto-lg` is 85 in a wide message and 60 in a narrow one, `auto-md` is 60 and 40. */
  size?: keyof typeof SIZES | keyof typeof RESPONSIVE;
  /** Blurs it until it is clicked. */
  spoiler?: boolean;
  /** More classes for the box around the picture. */
  className?: string;
  /** Called when the picture is clicked. Discord then opens it over the whole window. */
  onOpen?: () => void;
}

export function Thumbnail({ src, description = '', showAlt, size = 'auto-lg', spoiler, className, onOpen }: ThumbnailProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [isWide, setIsWide] = useState(false);
  const [missing, setMissing] = useState<string>();

  useLayoutEffect(() => {
    const thumbnail = ref.current;
    const container = thumbnail?.closest('[data-discord-container]');
    const section = thumbnail?.closest('[data-discord-section]');
    const message = (container ?? section ?? thumbnail)?.parentElement;
    if (!message) return;
    const leading = section?.querySelector<HTMLElement>(':scope > [data-discord-thumbnail]');
    const measure = () => {
      const besideLeading = leading && leading !== thumbnail ? leading.offsetWidth + LEADING_GAP : 0;
      const room = message.clientWidth - (container ? CONTAINER_EDGES : 0) - besideLeading;
      setIsWide(message.clientWidth > NARROW_MESSAGE && room >= LEAST_ROOM);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(message);
    if (leading) observer.observe(leading);
    return () => observer.disconnect();
  }, []);

  const box = SIZES[size === 'auto-md' || size === 'auto-lg' ? RESPONSIVE[size][isWide ? 1 : 0] : size];
  const picture = missing === src ? (
    <ThumbnailNotFound className={cn('rounded-[8px]', box)} />
  ) : (
    <>
      <img className={cn('block cursor-zoom-in rounded-[8px] object-cover', box)} src={src} alt={description} onClick={onOpen} onError={() => setMissing(src)} />
      {showAlt && description && <AttachmentAltButton size="sm">{description}</AttachmentAltButton>}
    </>
  );
  return <span ref={ref} data-discord-thumbnail="" className={cn('relative block shrink-0', box, className)}>{spoiler ? <Spoiler>{picture}</Spoiler> : picture}</span>;
}

export function ThumbnailNotFound({ className }: {
  /** More classes for the box. Set its size here. */
  className?: string;
}) {
  return (
    <Tooltip label="Image not found" side="bottom">
      <span className={cn('flex items-center justify-center bg-black/4 text-dc-background-mod-strong', className)}><Icon name="image-not-found" size={32} /></span>
    </Tooltip>
  );
}
