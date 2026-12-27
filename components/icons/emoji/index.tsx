import { useState, type KeyboardEvent, type ReactNode } from 'react';
import { cn, isImageUrl } from '#utils';
import { Icon, isIconName } from '#components/icon';
import { Popout } from '#components/popout';
import { Tooltip } from '#components/tooltip';

export { EMOJI_SECTIONS } from './emoji-sections';

const TWEMOJI_URL = 'https://cdn.jsdelivr.net/gh/jdecked/twemoji@17.0.2/assets/svg';
const ZERO_WIDTH_JOINER = '\u200d';

function twemojiUrl(emoji: string): string {
  // Twemoji file names drop the variation selector unless the emoji is a joined sequence.
  const normalized = emoji.includes(ZERO_WIDTH_JOINER) ? emoji : emoji.replaceAll('\ufe0f', '');
  return `${TWEMOJI_URL}/${Array.from(normalized, (part) => part.codePointAt(0)?.toString(16)).join('-')}.svg`;
}

export interface EmojiProps {
  /** A Unicode emoji, the image URL of a custom emoji, or an [icon name](/components/icon) such as `lock`. */
  value: string;
  /** The name without colons, such as `wave`. Adds the tooltip that emoji in messages have, with a large picture. */
  name?: string;
  /** What opens beside the emoji on a click, usually an [Emoji Popout](/components/emoji-popout). Only works together with `name`. */
  popout?: ReactNode;
  /** Loads the picture once it is near the visible part of the page, for long lists. */
  lazy?: boolean;
  /** Classes for the picture. */
  className?: string;
}

const TOOLTIP_DELAY_MS = 300;

export function Emoji({ value, name, popout, lazy, className }: EmojiProps) {
  const [isOpen, setIsOpen] = useState(false);
  if (/^[\u2122\u00a9\u00ae]\ufe0f?$/.test(value)) return <span className={className}>{value}</span>;
  if (!name) return <EmojiImage value={value} lazy={lazy} className={className} />;
  const tooltip = (
    <Tooltip
      ariaHidden
      delay={TOOLTIP_DELAY_MS}
      className="max-w-[272px] text-left"
      label={isOpen ? null : (
        <span className="flex items-center gap-2">
          <EmojiImage value={value} className="size-12! shrink-0" />
          <span className="min-w-0 flex-1">
            <span className="block truncate">:{name}:</span>
            {popout && <span className="block font-normal text-dc-text-subtle">Click to learn more</span>}
          </span>
        </span>
      )}
    >
      <span role={popout ? 'button' : undefined} tabIndex={0} aria-label={`:${name}:`} className={cn('inline-block dc-focus-ring', popout && 'cursor-pointer')} onKeyDown={popout ? clickOnKey : undefined}>
        <EmojiImage value={value} lazy={lazy} className={className} />
      </span>
    </Tooltip>
  );
  if (!popout) return tooltip;
  return <Popout content={popout} align="center" animation={isImageUrl(value) ? 'fade' : 'slide'} onOpenChange={setIsOpen}><span className="inline-block">{tooltip}</span></Popout>;
}

function clickOnKey(event: KeyboardEvent<HTMLElement>) {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  event.currentTarget.click();
}

/** The picker draws a picture even for signs shown as text in messages. */
export function EmojiImage({ value, lazy, className }: Omit<EmojiProps, 'name' | 'popout'>) {
  const classes = cn('dc-emoji inline size-[1.375em] object-contain align-bottom', className);
  if (isIconName(value)) return <Icon name={value} className={classes} />;
  const isUrl = isImageUrl(value);
  return <img draggable={false} loading={lazy ? 'lazy' : undefined} className={classes} src={isUrl ? value : twemojiUrl(value)} alt={isUrl ? '' : value} />;
}
