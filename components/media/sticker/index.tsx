import { useState } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { EmojiPopoutPanel } from '#components/emoji-popout';
import { Icon } from '#components/icon';
import { Tooltip } from '#components/tooltip';

export interface StickerProps {
  /** The name in the tooltip. */
  name: string;
  /** The URL of the picture. */
  src: string;
  /** The width and height in pixels. In a message it is 160. */
  size?: number;
  /** Classes for the button around the picture. */
  className?: string;
  /** Called when it is clicked. */
  onClick?: () => void;
}

export function Sticker({ name, src, size = 160, className, onClick }: StickerProps) {
  return (
    <Tooltip delay={300} label={<StickerLabel name={name} />}>
      <button type="button" aria-label={`Sticker, ${name}`} className={cn('dc-focus-ring relative block cursor-pointer rounded-[4px]', className)} style={{ width: size, height: size }} onClick={onClick}>
        <StickerAsset key={src} src={src} size={size} />
      </button>
    </Tooltip>
  );
}

function StickerAsset({ src, size }: { src: string; size: number }) {
  const [state, setState] = useState<'loading' | 'shown' | 'failed'>('shown');
  return (
    <>
      {state === 'failed' ? (
        <span className="flex size-full flex-col items-center justify-center bg-dc-interactive-background-active text-[14px]/[18px] text-dc-text mask-(image:--dc-image-sticker-mask) mask-size-[100%_100%]">
          <Icon name="sticker-sad" size={20} />
          {size > 32 && <span className="mt-1">Uh Oh!</span>}
        </span>
      ) : (
        <img
          ref={(image) => { if (image && !image.complete) setState('loading'); }}
          className="size-full object-contain"
          src={src}
          alt=""
          onLoad={() => setState('shown')}
          onError={() => setState('failed')}
        />
      )}
      {state === 'loading' && <span className="absolute inset-0 bg-dc-interactive-background-active mask-(image:--dc-image-sticker-mask) mask-size-[100%_100%]" />}
    </>
  );
}

function StickerLabel({ name }: { name: string }) {
  return (
    <span className="flex flex-col items-center">
      <span className="inline-flex gap-1 font-semibold"><Icon name="sticker-small" size={16} className="mr-0.5" />{name}</span>
      <span className="font-normal text-dc-text-muted">Click to learn more</span>
    </span>
  );
}

export interface StickerPackPopoutProps {
  /** The name of the sticker, at the top. */
  name: string;
  /** The name of the pack it belongs to. */
  packName: string;
  /** The URLs of other stickers in the pack. The first three are drawn. */
  images: readonly string[];
  /** Says that the pack is no longer available, and removes the button that shows more stickers. */
  unavailable?: boolean;
  /** Called by the button that shows more stickers. */
  onViewMore?: () => void;
}

/** What opens when you click a sticker of one of Discord's own packs. For a server's sticker, use `EmojiPopout`. */
export function StickerPackPopout({ name, packName, images, unavailable, onViewMore }: StickerPackPopoutProps) {
  return (
    <EmojiPopoutPanel label={name} className="flex box-content flex-col p-4">
      <strong className="text-[16px]/[20px] font-semibold text-dc-text-strong">{name}</strong>
      <span className="text-[14px]/[18px]">This is a <strong className="font-semibold">{packName}</strong> sticker.{unavailable && ' They are no longer available.'}</span>
      <ul className="my-2 flex justify-between">
        {images.slice(0, 3).map((src) => <li key={src} className="relative size-20"><StickerAsset src={src} size={80} /></li>)}
      </ul>
      {!unavailable && <Button variant="secondary" size="sm" onClick={onViewMore}>View More Stickers</Button>}
    </EmojiPopoutPanel>
  );
}
