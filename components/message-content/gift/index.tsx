import type { ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { Icon } from '#components/icon';
import giftBoxImage from '#assets/gift-box.svg';

export interface GiftProps {
  /** The large line, such as `A wild gift appears!` */
  title: string;
  /** What the gift is, and who sent it. Not shown when you are `unverified`. */
  children?: ReactNode;
  /** The URL of the picture of a game. Without it, the gift box of Nitro is drawn. An `expired` gift has neither. */
  image?: string;
  /** `open` can be accepted. `claimed` and `expired` turn the button off, and `expired` hides the picture. */
  state?: 'open' | 'claimed' | 'expired';
  /** You sent it. An `expired` gift then has a button for your gift inventory. */
  own?: boolean;
  /** The text of the button. Without it, that is Accept, Claimed for a `claimed` gift, or Launch Game with `launchable`. */
  actionLabel?: string;
  /** You own the game and can play it, so the button stays on. */
  launchable?: boolean;
  /** Adds a Gift Back button, and lets the card grow with its text. */
  giftBack?: boolean;
  /** Writes In library beside the button, for a game you accepted. */
  inLibrary?: boolean;
  /** Set to false if this account cannot redeem the gift, for example because of an existing subscription. */
  redeemable?: boolean;
  /** Writes in how many hours it expires. It is only shown while the gift is `open`. */
  hoursLeft?: number;
  /** The line at the right for a gift with more than one copy, such as `3 of 10 copies left`. */
  copiesLeft?: string;
  /** Your account is not verified: the button is off, and the text asks you to verify it. */
  unverified?: boolean;
  /** Whether the picture is at the right in place of the top. Without it, that depends on the room: it moves to the right above 660 pixels. */
  horizontal?: boolean;
  /** Called by the first button, whatever it says. */
  onAction?: () => void;
  /** Called by the Gift Back button of `giftBack`. */
  onGiftBack?: () => void;
  /** Called by In library, which `inLibrary` adds. */
  onOpenLibrary?: () => void;
  /** Called by the link that `unverified` adds. */
  onVerify?: () => void;
  /** Classes for the outer box. */
  className?: string;
}

export function GiftLoading({ horizontal, className }: {
  /** Uses the shape of a card with the picture at the right. Without it, that depends on the room. */
  horizontal?: boolean;
  /** Classes for the outer box. */
  className?: string;
}) {
  const card = <div aria-label="Loading" className={cn('w-[250px] rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-high p-1 transition-colors duration-200 hover:bg-dc-background-surface-higher', horizontal === undefined ? SHAPES.expired.tile : horizontal ? SHAPES.horizontal.tile : SHAPES.vertical.tile, horizontal !== undefined && className)} />;
  return horizontal === undefined ? <div className={cn('@container w-full', className)}>{card}</div> : card;
}

const SHAPES = {
  vertical: { tile: 'h-[310px] flex-col', media: 'h-32', box: 'bottom-[18px] left-[33px] w-[174px]' },
  horizontal: { tile: 'h-[183px] w-[670px] flex-row-reverse', media: 'w-[305px]', box: 'bottom-6 left-9 w-[234px]' },
  expired: { tile: 'h-[310px] flex-col @min-[660px]:h-[183px] @min-[660px]:w-[670px] @min-[660px]:flex-row-reverse', media: '', box: '' },
  auto: {
    tile: 'h-[310px] flex-col @min-[661px]:h-[183px] @min-[661px]:min-h-0 @min-[661px]:w-[670px] @min-[661px]:flex-row-reverse',
    media: 'h-32 @min-[661px]:h-auto @min-[661px]:w-[305px]',
    box: 'bottom-[18px] left-[33px] w-[174px] @min-[661px]:bottom-6 @min-[661px]:left-9 @min-[661px]:w-[234px]',
  },
} as const;

export function Gift({ title, children, image, state = 'open', own, launchable, actionLabel = launchable && state !== 'expired' ? 'Launch Game' : state === 'claimed' ? 'Claimed' : 'Accept', giftBack, inLibrary, redeemable = true, hoursLeft, copiesLeft, unverified, horizontal, onAction, onGiftBack, onOpenLibrary, onVerify, className }: GiftProps) {
  const isExpired = state === 'expired';
  const isDisabled = isExpired ? !own : !launchable && (unverified || inLibrary || !redeemable || state !== 'open');
  const automatic = isExpired ? SHAPES.expired : SHAPES.auto;
  const shape = horizontal === undefined ? automatic : horizontal ? SHAPES.horizontal : SHAPES.vertical;
  const expiry = !inLibrary && hoursLeft !== undefined && state === 'open' && <>Expires in {hoursLeft} {hoursLeft === 1 ? 'hour' : 'hours'}</>;
  const tile = (
    <section
      className={cn(
        'flex w-[250px] overflow-hidden rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-high p-1 text-dc-text-strong transition-colors duration-200 hover:bg-dc-background-surface-higher',
        shape.tile,
        giftBack && 'h-auto',
        giftBack && (horizontal ? 'min-h-[183px]' : 'min-h-[310px]'),
        giftBack && horizontal === undefined && '@min-[661px]:h-auto @min-[661px]:min-h-[183px]',
        horizontal !== undefined && className,
      )}
    >
      {!isExpired && (
        <div className={cn('relative shrink-0 overflow-hidden', shape.media, image && !horizontal && 'h-[134.4px]')}>
          {image ? <img className="size-full object-cover object-top" src={image} alt="" /> : <img className={cn('absolute', shape.box)} src={giftBoxImage} alt="" />}
        </div>
      )}
      <div className="flex min-h-0 min-w-0 flex-auto flex-col p-3">
        <h3 className="text-[18px]/[1.2] font-semibold">{title}</h3>
        <div className="mt-2 flex-auto overflow-hidden text-[15px]/[1.3] text-dc-text [&_strong]:font-semibold">
          {unverified ? <><button type="button" className="dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline" onClick={onVerify}>Verify your account</button> before claiming this gift.</> : children}
          {giftBack && expiry && <div className="mt-1 text-dc-text-muted">{expiry}</div>}
        </div>
        <div className="mt-3 flex items-end justify-between gap-2">
          <div className={cn('flex', giftBack && 'flex-wrap gap-2')}>
            <Button variant={giftBack && isDisabled ? 'secondary' : 'primary'} size="sm" disabled={isDisabled} onClick={onAction}>{isExpired && own ? 'Gift Inventory' : actionLabel}</Button>
            {giftBack && <Button variant={isDisabled ? 'primary' : 'secondary'} size="sm" icon="gift" onClick={onGiftBack}>Gift Back</Button>}
            {inLibrary && !isExpired && (
              <button type="button" className={cn('dc-focus-ring flex cursor-pointer items-center rounded-[4px] font-medium text-white/60 dc-light:text-[#84858d]', !giftBack && 'ml-2.5')} onClick={onOpenLibrary}>
                <Icon name="inventory" size={24} className="mr-1.5" />In library
              </button>
            )}
          </div>
          {(copiesLeft || (!giftBack && expiry)) && (
            <div className="text-right text-[12px]/[16px] font-medium text-[#84858d]">
              {copiesLeft && <div>{copiesLeft}</div>}
              {!giftBack && expiry && <div>{expiry}</div>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
  return horizontal === undefined ? <div className={cn('@container w-full', className)}>{tile}</div> : tile;
}
