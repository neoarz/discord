import { useState, type ReactNode } from 'react';
import { cn } from '#utils';
import { AttachmentAltButton, AttachmentImageError } from '#components/attachment';
import { Icon } from '#components/icon';
import { Markdown } from '#components/markdown';
import { MediaGallery } from '#components/media-gallery';

export { EmbedStore, type EmbedStoreProps } from './embed-store';

export interface EmbedImage {
  /** The URL of the picture. */
  readonly src: string;
  /** What the picture shows, for screen readers. */
  readonly description?: string;
}

export interface EmbedField {
  /** The bold line above the value. */
  readonly name: string;
  /** The text, in Discord Markdown. */
  readonly value: string;
  /** Shares a row with the inline fields beside it, up to three. */
  readonly inline?: boolean;
}

export interface EmbedProps {
  /** Any CSS color for the left edge. White gives the normal gray, as in Discord. */
  color?: string;
  /** The website of a link, above everything else. */
  provider?: {
    /** The name of the website. */
    readonly name: string;
    /** Makes the name a link. */
    readonly url?: string;
  };
  /** The person or app at the top. */
  author?: {
    /** Plain text beside the picture. */
    readonly name: string;
    /** A small round picture before the name. */
    readonly iconUrl?: string;
    /** Makes the name a link. */
    readonly url?: string;
  };
  /** The large line at the top. */
  title?: string;
  /** Makes the title a link. */
  url?: string;
  /** Leaves the title and description as plain text. Defaults to true for a provider, video or player. */
  plain?: boolean;
  /** The main text, in Discord Markdown unless `plain` is set. */
  description?: string;
  /** Names with a value, below the description. */
  fields?: readonly EmbedField[];
  /** Shows ALT buttons on pictures that have a description. */
  showAlt?: boolean;
  /** The URL of a small picture in the top right corner, at most 80 pixels wide and tall. */
  thumbnail?: string | EmbedImage;
  /** The URL of a large picture below the text, at most 400 by 300 pixels. */
  image?: string | EmbedImage;
  /** Several large pictures in a grid, in place of `image`. Discord draws up to four, as for a post with more than one photo. */
  images?: readonly (string | EmbedImage)[];
  /** A VideoPlayer or an AudioPlayer in place of the picture, such as after a click on the play button. */
  player?: ReactNode;
  /** Draws a play button over `image`, and one that opens the video in the browser. */
  video?: {
    /** The page that opens in the browser. */
    readonly url: string;
    /** Called by the play button. */
    readonly onPlay?: () => void;
  };
  /** The small line at the bottom. */
  footer?: {
    /** Plain text. */
    readonly text: string;
    /** A small round picture before the text. */
    readonly iconUrl?: string;
  };
  /** The time at the end of the footer, as you want it written, such as `Today at 11:36 AM`. */
  timestamp?: string;
  /** Called with the URL of the large or small picture that was clicked. Discord then opens it over the whole window. */
  onImageClick?: (src: string) => void;
  /** Called by the button that removes the embed. It is shown while you point at the embed, and only when this is set. */
  onRemove?: () => void;
  /** Classes for the outer box. */
  className?: string;
}

const COLUMNS = 12;
const FIELDS_PER_ROW = 3;

/** Places fields on a 12 column grid: neighboring inline fields share a row of up to three. */
function fieldColumns(fields: readonly EmbedField[]): string[] {
  const rows: EmbedField[][] = [];
  for (const field of fields) {
    const row = rows.at(-1);
    if (field.inline && row?.[0]?.inline && row.length < FIELDS_PER_ROW) row.push(field);
    else rows.push([field]);
  }
  return rows.flatMap((row) => {
    const span = COLUMNS / row.length;
    return row.map((_, index) => `${index * span + 1} / ${(index + 1) * span + 1}`);
  });
}

export function Embed({ color, provider, author, title, url, description, fields = [], showAlt, thumbnail, image: givenImage, images = [], player, video, plain = Boolean(provider || video || player), footer, timestamp, onImageClick, onRemove, className }: EmbedProps) {
  const { src: image, description: imageDescription = '' } = toImage(givenImage);
  const { src: thumbnailSrc, description: thumbnailDescription = '' } = toImage(thumbnail);
  const ImageTarget = onImageClick ? 'button' : 'div';
  const isGallery = images.length > 0 && !player && !video;
  const columns = fieldColumns(fields);
  const [media, setMedia] = useState<{ src: string; width: number; failed: boolean }>();
  const current = media?.src === image ? media : undefined;
  const maxWidth = !isGallery && current && (video || player || current.width >= 300) ? current.width + 32 : undefined;
  const card = (
    <article
      className={cn(
        'grid w-fit max-w-[521px] overflow-hidden wrap-break-word [unicode-bidi:plaintext] rounded-[4px] border border-l-4 border-dc-border-subtle border-l-dc-border-normal bg-dc-embed-background pt-0.5 pr-4 pb-4 pl-3 text-[14px]/[18px]',
        '[&_blockquote]:max-w-full [&_pre]:max-w-full [&_code]:box-decoration-clone [&_.dc-emoji]:size-[18px] [&_:is(h1,h2,h3)_.dc-emoji]:size-[1.375em] *:mt-2 *:min-w-0',
        '*:[unicode-bidi:plaintext] *:text-start [&_a]:[unicode-bidi:plaintext] [&_a]:text-start [&_div>span]:[unicode-bidi:plaintext] [&_div>span]:text-start',
        isGallery && 'w-full max-w-[520px]',
        thumbnail && 'grid-cols-[minmax(0,1fr)_min-content] *:col-start-1',
        !onRemove && className,
      )}
      style={{ borderLeftColor: color && !/^#(?:fff|ffffff)$/i.test(color) ? color : undefined, maxWidth }}
    >
      {provider && (
        <div className="text-[12px]/[16px] font-(--dc-weight-body) dc-light:font-medium">
          {provider.url ? <a className="dc-focus-ring rounded-[4px] text-dc-interactive-text hover:text-dc-interactive-text-hover hover:underline" href={provider.url}>{provider.name}</a> : provider.name}
        </div>
      )}
      {author && (
        <div className="flex items-center font-semibold text-dc-text-strong dc-light:font-medium">
          {author.iconUrl && <img className="mr-2 size-6 shrink-0 rounded-full object-contain" src={author.iconUrl} alt="" />}
          <span className="min-w-0 flex-1 leading-[22px]">{author.url ? <a className="dc-focus-ring rounded-[4px] hover:underline" href={author.url}>{author.name}</a> : author.name}</span>
        </div>
      )}
      {title && <EmbedTitle url={url} plain={plain}>{title}</EmbedTitle>}
      {description && (plain ? <div className="font-(--dc-weight-body) whitespace-pre-line">{description}</div> : <Markdown type="embed" className="font-(--dc-weight-body) whitespace-pre-line">{description}</Markdown>)}
      {fields.length > 0 && (
        <div className="grid gap-2">
          {fields.map((field, index) => (
            <div key={index} className="min-w-0" style={{ gridColumn: columns[index] }}>
              <Markdown type="embed-title" className="mb-0.5 text-start [unicode-bidi:plaintext] font-semibold whitespace-normal text-dc-text-strong">{field.name}</Markdown>
              <Markdown type="embed-field" className="text-start [unicode-bidi:plaintext] whitespace-pre-line">{field.value}</Markdown>
            </div>
          ))}
        </div>
      )}
      {player && <div className={cn('mt-4!', thumbnail && 'col-span-2')}>{player}</div>}
      {isGallery && (
        <div className={cn('mt-4!', thumbnail && 'col-span-2')}>
          <MediaGallery images={images} showAlt={showAlt} onOpen={(index) => {
            const { src } = toImage(images[index]);
            if (src) onImageClick?.(src);
          }} />
        </div>
      )}
      {image && !player && !isGallery && (
        <div className={cn('relative mt-4! overflow-hidden rounded-[4px]', thumbnail && 'col-span-2')}>
          {current?.failed ? <AttachmentImageError className="w-full! max-w-[400px] rounded-[4px]" /> : (
            <ImageTarget type={onImageClick ? 'button' : undefined} className="dc-focus-ring block max-w-full -outline-offset-4" onClick={onImageClick && (() => onImageClick(image))}>
              <img
                className={cn('max-h-[300px] max-w-[min(100%,400px)]', onImageClick && 'cursor-zoom-in')}
                src={image}
                alt={imageDescription || title || 'Image'}
                onLoad={({ currentTarget: img }) => setMedia({ src: image, width: Math.round(Math.min(400, img.naturalWidth, 300 * img.naturalWidth / img.naturalHeight)), failed: false })}
                onError={() => setMedia({ src: image, width: 400, failed: true })}
              />
            </ImageTarget>
          )}
          {showAlt && imageDescription && !current?.failed && <AttachmentAltButton>{imageDescription}</AttachmentAltButton>}
          {video && !current?.failed && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="flex h-12 rounded-[24px] bg-black/60 p-3 text-white *:pointer-events-auto *:cursor-pointer *:opacity-60 *:transition-opacity *:duration-250 *:hover:opacity-100 *:active:translate-y-px">
                <button type="button" aria-label="Play" className="dc-focus-ring rounded-[4px]" onClick={video.onPlay}><Icon name="play" size={24} className="mr-[-1px] ml-px" /></button>
                <a aria-label="Open Link" className="dc-focus-ring rounded-[4px]" href={video.url} target="_blank" rel="noreferrer"><OpenIcon /></a>
              </div>
            </div>
          )}
        </div>
      )}
      {(footer || timestamp) && (
        <div className={cn('flex items-center text-[12px]/[16px] font-medium', thumbnail && 'col-span-2')}>
          {footer?.iconUrl && <img className="mr-2 size-5 shrink-0 rounded-full object-contain" src={footer.iconUrl} alt="" />}
          <span className="min-w-0">
            {footer?.text}
            {footer && timestamp && <span className="mx-1 inline-block">•</span>}
            {timestamp}
          </span>
        </div>
      )}
      {thumbnail && (
        <div className="relative col-start-2! row-start-1 row-end-[8] ml-4 self-start justify-self-end">
          <ImageTarget type={onImageClick ? 'button' : undefined} className="dc-focus-ring block rounded-[4px]" onClick={onImageClick && (() => thumbnailSrc && onImageClick(thumbnailSrc))}>
            <img className={cn('max-h-20 w-max max-w-20 rounded-[4px]', onImageClick && 'cursor-zoom-in')} src={thumbnailSrc} alt={thumbnailDescription || 'Image'} />
          </ImageTarget>
          {showAlt && thumbnailDescription && <AttachmentAltButton>{thumbnailDescription}</AttachmentAltButton>}
        </div>
      )}
    </article>
  );
  if (!onRemove) return card;
  return (
    <div className={cn('group/embed relative w-fit max-w-full', className)}>
      {card}
      <button
        type="button"
        aria-label="Remove all embeds"
        onClick={onRemove}
        className="dc-focus-ring absolute -top-0.5 -right-5 cursor-pointer rounded-[4px] p-0.5 text-dc-interactive-text opacity-0 group-focus-within/embed:opacity-100 group-hover/embed:opacity-100 hover:text-dc-interactive-text-hover"
      >
        <Icon name="x-small" size={16} />
      </button>
    </div>
  );
}

function toImage(image: string | EmbedImage | undefined): Partial<EmbedImage> {
  return typeof image === 'string' ? { src: image } : (image ?? {});
}

function OpenIcon() {
  return (
    <svg className="mx-0.5 mr-1 block size-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path transform="translate(3 4)" d="M16 0H2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4v-2H2V4h14v10h-4v2h4c1.1 0 2-.9 2-2V2a2 2 0 0 0-2-2zM9 6l-4 4h3v6h2v-6h3L9 6z" />
    </svg>
  );
}

function EmbedTitle({ url, plain, children }: { url: string | undefined; plain: boolean; children: string }): ReactNode {
  const className = 'text-[16px]/[22px] font-semibold whitespace-normal';
  const title = plain ? <div className={className}>{children}</div> : <Markdown type={url ? 'embed-title-link' : 'embed-title'} className={className}>{children}</Markdown>;
  if (url) return <a className="dc-focus-ring block rounded-[4px] text-dc-text-link hover:underline" href={url}>{title}</a>;
  return <div className="text-dc-text-strong">{title}</div>;
}
