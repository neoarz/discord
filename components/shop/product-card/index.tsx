import { useId, useState, type ComponentProps, type ReactNode } from 'react';
import { cn } from '#utils';
import { Badge } from '#components/badge';
import { Button } from '#components/button';
import { Icon, type IconName } from '#components/icon';
import { Tooltip } from '#components/tooltip';
import { WishlistButton } from '#components/wishlist-button';

const STATES = {
  owned: 'Acquired',
  'bundle-owned': 'Bundle unavailable',
  unavailable: 'Not Available',
  free: 'Free',
  nitro: 'Included with Nitro',
} as const;

export interface ProductCardPriceProps {
  /** The price with its currency, such as `$4.99`. */
  price?: string;
  /** The price before a discount, crossed out. */
  fullPrice?: string;
  /** Percent off, in green behind the price, with the Nitro wheel before it. It is not drawn below 5 or together with `fullPrice`. */
  discount?: number;
  /** The membership behind the discount. Xbox Game Pass uses a tag in place of the Nitro wheel. */
  discountSource?: 'nitro' | 'xbox';
  /** Draws the Nitro wheel before the price, for the price Nitro members pay. With `state="nitro"` it says you have Nitro, so the button does not ask you to get it. */
  nitro?: boolean;
  /** The price in Orbs. It is drawn in place of `price`. */
  orbPrice?: number;
  /** Draws the price in gray, when you do not have enough Orbs. */
  insufficientOrbs?: boolean;
  /** Puts `fullPrice` above the price in place of before it. */
  stacked?: boolean;
  /** Draws a text in place of the price, such as "Acquired" for `owned`. */
  state?: keyof typeof STATES;
  /** Classes for the price. */
  className?: string;
}

export function ProductCardPrice({ price, fullPrice, discount, discountSource, nitro, orbPrice, insufficientOrbs, stacked, state, className }: ProductCardPriceProps) {
  const showDiscount = !fullPrice && discount !== undefined && discount >= 5;
  if (state) return <span className={cn('truncate font-dc text-[16px]/[20px]', state === 'free' || state === 'nitro' ? 'font-semibold text-dc-text-strong' : 'font-medium text-dc-text-muted', className)}>{STATES[state]}</span>;
  return (
    <span className={cn('inline-flex min-w-0 items-center gap-2 font-dc text-[16px]/[20px] font-semibold whitespace-nowrap text-dc-text-strong', stacked && fullPrice && 'flex flex-col items-start gap-0', insufficientOrbs && 'text-dc-text-muted', className)}>
      {fullPrice && <s className="max-w-full truncate font-medium text-dc-text-muted">{fullPrice}</s>}
      <span className="inline-flex max-w-full min-w-0 items-center gap-1">
        {orbPrice !== undefined ? <Icon name="orbs" size={18} /> : (nitro || showDiscount) && <Tooltip label={discountSource === 'xbox' ? 'Shop discount included with Xbox Game Pass' : 'Nitro subscribers get a discount on this decoration'}><Icon name={discountSource === 'xbox' ? 'tag' : 'nitro-wheel'} size={18} /></Tooltip>}
        <span className="truncate">
          {orbPrice ?? price}
          {showDiscount && <span className="text-dc-text-feedback-positive"> (-{discount}%)</span>}
        </span>
      </span>
    </span>
  );
}

export interface ProductCardVariant {
  /** The name of the color, read by screen readers. Every variant needs a different one. */
  readonly label: string;
  /** Any CSS color. */
  readonly color: string;
  /** Draws a check in the circle. */
  readonly owned?: boolean;
  /** The price and availability of this color, in place of the card's price. */
  readonly offer?: Omit<ProductCardPriceProps, 'stacked' | 'className'>;
  /** Starts this color with a filled heart. */
  readonly wishlisted?: boolean;
  /** Overrides the automatic check color for hex colors. True draws it in black. */
  readonly light?: boolean;
}

export interface ProductCardVariantsProps {
  /** The colors, one circle for each. */
  variants: readonly ProductCardVariant[];
  /** The label of the color with a ring, when you keep it yourself. Without it, the first unowned color has the ring, or the first color if you own them all. */
  selected?: string;
  /** Draws them small and close together until you point at the card. */
  collapsed?: boolean;
  /** The most circles to draw. When there are more colors, the last circle is a plus. Without it, every color is drawn. */
  maxVisible?: number;
  /** Called with the label of the color you click. */
  onSelect?: (label: string) => void;
  /** Called with the label of the color under the pointer, and with nothing when the pointer leaves it. */
  onPreview?: (label?: string) => void;
  /** Called by the plus. */
  onMore?: () => void;
}

const SELECTED_VARIANT = {
  expanded: 'shadow-[inset_0_0_0_2px_var(--dc-background-base-low),0_0_0_1px_var(--dc-button-outline-primary-text),0_0_0_2px_var(--dc-background-base-low)]',
  collapsed: 'size-5 shadow-[inset_0_0_0_1px_var(--dc-button-outline-primary-text),inset_0_0_0_3px_var(--dc-background-base-low),0_0_0_2px_var(--dc-background-base-low)] group-dc-hover/product:shadow-[inset_0_0_0_2px_var(--dc-background-base-low),0_0_0_1px_var(--dc-button-outline-primary-text),0_0_0_2px_var(--dc-background-base-low)]',
} as const;

const HOVERED_VARIANT = 'hover:shadow-[inset_0_0_0_2px_var(--dc-background-base-low),0_0_0_1px_var(--dc-button-outline-primary-text),0_0_0_2px_var(--dc-background-base-low)] focus-visible:shadow-[inset_0_0_0_2px_var(--dc-background-base-low),0_0_0_1px_var(--dc-button-outline-primary-text),0_0_0_2px_var(--dc-background-base-low)]';

function selectedColor(variants: readonly ProductCardVariant[], selected?: string) {
  return variants.find(({ label }) => label === selected) ?? variants.find(({ owned }) => !owned) ?? variants[0];
}

function isLight(color: string) {
  const hex = color.trim().match(/^#([a-f\d]{3,4}|[a-f\d]{6}(?:[a-f\d]{2})?)$/i)?.[1];
  if (!hex) return false;
  const rgb = parseInt(hex.length < 5 ? hex.slice(0, 3).replace(/./g, '$&$&') : hex.slice(0, 6), 16);
  return 0.299 * (rgb >> 16) + 0.587 * ((rgb >> 8) & 255) + 0.114 * (rgb & 255) > 0.7 * 255;
}

export function ProductCardVariants({ variants, selected, collapsed = false, maxVisible = variants.length, onSelect, onPreview, onMore }: ProductCardVariantsProps) {
  const [picked, setPicked] = useState<string>();
  const [focused, setFocused] = useState<number>();
  const hasMore = variants.length > maxVisible;
  const shown = hasMore ? variants.slice(0, maxVisible - 1) : variants;
  const current = selectedColor(variants, selected ?? picked);
  const at = current ? variants.indexOf(current) : -1;
  const tabStop = Math.min(focused ?? at, shown.length - (hasMore ? 0 : 1));
  const overflowSelected = at >= shown.length;
  const selectedClass = collapsed ? SELECTED_VARIANT.collapsed : SELECTED_VARIANT.expanded;

  function select(label: string) {
    setPicked(label);
    onSelect?.(label);
  }

  const grow = 'transition-[width,height] duration-250 ease-[ease]';
  const dot = cn('dc-focus-ring relative flex shrink-0 cursor-pointer items-center justify-center rounded-full shadow-[0_0_0_2px_var(--dc-background-base-low)] transition-all duration-250 ease-[ease]', collapsed ? 'size-4 group-dc-hover/product:size-5' : 'size-5');
  const overlap = collapsed && '-ml-0.5 group-dc-hover/product:ml-0';
  return (
    <span
      className={cn('flex shrink-0 items-center transition-[gap] duration-250 ease-[ease]', collapsed ? 'group-dc-hover/product:gap-1.5 group-dc-hover/product:p-0.5' : 'flex-wrap gap-1.5 p-0.5')}
      onClick={(event) => event.stopPropagation()}
      onBlur={() => setFocused(undefined)}
      onKeyDown={(event) => {
        const buttons = event.currentTarget.querySelectorAll('button');
        const next = { ArrowLeft: tabStop - 1, ArrowRight: tabStop + 1, Home: 0, End: buttons.length - 1 }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        event.stopPropagation();
        buttons[next]?.focus();
      }}
    >
      {shown.map(({ label, color, owned, light }, i) => (
        <Tooltip key={label} label={owned ? 'Acquired' : undefined}>
          <button type="button" aria-label={owned ? `${label}, Acquired` : label} aria-pressed={i === at} tabIndex={i === tabStop ? 0 : -1} onFocus={() => setFocused(i)} className={cn(dot, i > 0 && overlap, HOVERED_VARIANT, i === at && selectedClass)} style={{ backgroundColor: color, zIndex: variants.length - Math.abs(at - i) }} onClick={() => select(label)} onPointerEnter={() => onPreview?.(label)} onPointerLeave={() => onPreview?.()}>
            {owned && <Icon name="checkmark-small-bold" className={cn(grow, (light ?? isLight(color)) ? 'text-black' : 'text-white', collapsed ? 'size-3 group-dc-hover/product:size-4' : 'size-4')} />}
          </button>
        </Tooltip>
      ))}
      {hasMore && (
        <button type="button" aria-label="See more variants" aria-pressed={overflowSelected} tabIndex={shown.length === tabStop ? 0 : -1} onFocus={() => setFocused(shown.length)} style={{ zIndex: overflowSelected ? variants.length + 1 : 0 }} className={cn(dot, overlap, 'bg-dc-control-overlay-secondary-background text-white shadow-[0_0_0_1px_var(--dc-control-overlay-secondary-border-hover),0_0_0_2px_var(--dc-background-base-low)]', HOVERED_VARIANT, overflowSelected && selectedClass)} onClick={onMore}>
          <Icon name="plus-small" className={cn(grow, collapsed ? 'size-3.5 group-dc-hover/product:size-4.5' : 'size-4.5')} />
        </button>
      )}
    </span>
  );
}

export interface ProductCardProps extends Omit<ProductCardPriceProps, 'stacked' | 'className'> {
  /** The name of the product. It is cut off when it does not fit. */
  name: string;
  /** A badge in the top corner, such as `New`, `3 days left` or `Orbs Exclusive`. */
  badge?: string;
  /** An icon before the text of the badge. */
  badgeIcon?: IconName;
  /** The colors it comes in, as circles at the right. From five on, three and a plus are drawn. */
  variants?: readonly ProductCardVariant[];
  /** The label of the color with a ring, when you keep it yourself. Without it, the first unowned color has the ring, or the first color if you own them all. */
  selectedVariant?: string;
  /** For a preview that fills the card: the preview stays still when you point at the card, and the text stands on a fade. */
  bundle?: boolean;
  /** The number before a bundle name, such as "3pc". */
  itemCount?: number;
  /** Starts with the heart filled. An empty heart is shown only while you point at the card. */
  wishlisted?: boolean;
  /** Set it to `false` for a gray heart, for a product that cannot be on a wishlist. */
  wishlistable?: boolean;
  /** Wait for a wishlist change to finish before accepting another click. */
  wishlistBusy?: boolean;
  /** Set this to false for an acquired bundle that needs Edit User Profile instead of Use Now. */
  canUseNow?: boolean;
  /** Shows a spinner on the main button. */
  loading?: boolean;
  /** Prevents a click on the main button while another claim is in progress. */
  disabled?: boolean;
  /** The text of the button. Without it, the button writes its own, such as "Buy for $4.99". */
  buttonLabel?: string;
  /** Shows the gift button. A product that costs only Orbs, is free or comes with Nitro never has one. */
  giftable?: boolean;
  /** Draw the hover state, for screenshots. */
  hovered?: boolean;
  /** Classes for the card. */
  className?: string;
  /** The preview in the middle. An `img` with `absolute inset-0` fills the card. */
  children: ReactNode;
  /** Called by the main button with the selected color. Defaults to onClick. */
  onAction?: (variant?: string) => void;
  /** Opens details from the card or the plus after the colors. */
  onClick?: () => void;
  /** Called with the label of the color you click. Change the preview to it. */
  onSelectVariant?: (label: string) => void;
  /** Called with the label of the color under the pointer, and with nothing when the pointer leaves it. Show that color until then. */
  onPreviewVariant?: (label?: string) => void;
  /** Called by the heart, with `true` when it is filled now. */
  onWishlist?: (wishlisted: boolean) => void;
  /** Called by the gift button. */
  onGift?: () => void;
}

const BUNDLE_FADE = cn(
  'absolute inset-x-0 bottom-0 h-[100px] [--dc-fade:var(--dc-background-base-lowest)] dc-light:[--dc-fade:#fff]',
  'bg-[linear-gradient(to_top,rgb(from_var(--dc-fade)_r_g_b/.92)_0,rgb(from_var(--dc-fade)_r_g_b/.9)_15%,rgb(from_var(--dc-fade)_r_g_b/.85)_30%,rgb(from_var(--dc-fade)_r_g_b/.72)_42%,rgb(from_var(--dc-fade)_r_g_b/.58)_50%,rgb(from_var(--dc-fade)_r_g_b/.38)_58%,rgb(from_var(--dc-fade)_r_g_b/.15)_66%,rgb(from_var(--dc-fade)_r_g_b/0)_74%)]',
  'after:absolute after:inset-0 after:opacity-0 after:transition-opacity after:duration-300 after:ease-[ease] group-dc-hover/product:after:opacity-100',
  'after:bg-[linear-gradient(to_top,var(--dc-fade)_52%,rgb(from_var(--dc-fade)_r_g_b/.95)_62%,rgb(from_var(--dc-fade)_r_g_b/.78)_72%,rgb(from_var(--dc-fade)_r_g_b/.4)_82%,rgb(from_var(--dc-fade)_r_g_b/.12)_91%,rgb(from_var(--dc-fade)_r_g_b/0)_100%)]',
);

const CARD = 'relative flex h-full min-h-[246px] w-full min-w-[246px] overflow-hidden rounded-[8px] border-2 border-dc-border-muted bg-dc-background-base-low';

export function ProductCard({ name, badge, badgeIcon, variants, selectedVariant, bundle, itemCount, wishlisted, wishlistable = true, wishlistBusy, canUseNow, loading, disabled, buttonLabel, giftable = true, hovered, className, children, onClick, onAction, onSelectVariant, onPreviewVariant, onWishlist, onGift, ...basePrice }: ProductCardProps) {
  const description = useId();
  const [picked, setPicked] = useState<{ name: string; label: string }>();
  const [wishlist, setWishlist] = useState<Record<string, boolean>>({});
  const variant = variants && selectedColor(variants, selectedVariant ?? (picked?.name === name ? picked.label : undefined));
  const sku = JSON.stringify([name, variant?.label]);
  const productLabel = variant && variant.label !== 'Original' ? `${name} (${variant.label})` : name;
  const price = { ...(variant?.offer ?? basePrice) };
  if (variant?.owned) price.state = 'owned';
  const action = { ...price, canUseNow, label: buttonLabel };
  const unlock = price.state === 'nitro' && !price.nitro;
  const showGift = giftable && (price.orbPrice === undefined || price.price !== undefined) && price.state !== 'free' && price.state !== 'nitro';
  return (
    <article
      data-discord-hovered={hovered || undefined}
      className={cn('group/product', CARD, 'cursor-pointer font-dc transition-colors duration-200 dc-hover:border-dc-border-subtle', className)}
    >
      <div className={cn('absolute inset-0 flex items-center justify-center px-2 pb-14 transition-[translate] duration-250 ease-[ease]', !bundle && 'group-dc-hover/product:-translate-y-1.5')}>{children}</div>
      {bundle ? <div className={BUNDLE_FADE} /> : <div className="absolute inset-x-0 bottom-0 h-[146px] bg-[linear-gradient(to_top,var(--dc-background-base-lowest),color-mix(in_oklab,var(--dc-background-base-lowest)_80%,transparent)_30%,transparent)] dc-light:bg-[linear-gradient(to_top,#fff_0,#ffffffd6_40%,#fff0_100%)]" />}
      <div className="relative flex min-w-0 flex-1 flex-col">
        <button type="button" aria-label={productLabel} aria-describedby={description} className="dc-focus-ring absolute inset-0 cursor-pointer" onClick={onClick} />
        <div className="flex items-start justify-between gap-2 p-3">
          {badge && <Badge variant="inverted" icon={badgeIcon} className="self-start">{badge}</Badge>}
          {price.state !== 'owned' && <WishlistButton
            key={sku}
            aria-label={`Wishlist, ${productLabel}`}
            aria-busy={wishlistBusy}
            selected={wishlist[sku] ?? variant?.wishlisted ?? wishlisted ?? false}
            disabled={!wishlistable}
            onChange={(value) => {
              setWishlist((previous) => ({ ...previous, [sku]: value }));
              onWishlist?.(value);
            }}
            className="relative ml-auto not-aria-pressed:not-group-dc-hover/product:pointer-events-none not-aria-pressed:not-group-dc-hover/product:opacity-0"
          />}
        </div>
        <div className="mt-auto p-3">
          <div className="flex items-end justify-between gap-3">
            <div id={description} className="flex min-w-0 flex-col">
              <h3 className="truncate text-[16px]/[20px] font-medium text-dc-text-strong dc-light:text-shadow-[0_0_4px_var(--dc-background-base-low)]">{bundle && itemCount !== undefined && itemCount > 0 && <strong className="font-semibold">{itemCount}pc </strong>}{name}</h3>
              <div className="grid grid-rows-[1fr] content-end pt-1 transition-[grid-template-rows,padding-top,opacity] duration-250 ease-[ease] group-dc-hover/product:grid-rows-[0fr] group-dc-hover/product:pt-0 group-dc-hover/product:opacity-0">
                <div className="flex min-h-0 overflow-hidden"><ProductCardPrice stacked={variants !== undefined} {...price} /></div>
              </div>
            </div>
            {variants && <ProductCardVariants variants={variants} selected={variant?.label} maxVisible={4} collapsed onSelect={(label) => {
              setPicked({ name, label });
              onSelectVariant?.(label);
            }} onPreview={onPreviewVariant} onMore={onClick} />}
          </div>
          <div className="grid translate-y-1/5 grid-rows-[0fr] content-end opacity-0 transition-[grid-template-rows,padding-top,opacity,translate] duration-250 ease-out group-dc-hover/product:translate-y-0 group-dc-hover/product:grid-rows-[1fr] group-dc-hover/product:pt-1.5 group-dc-hover/product:opacity-100">
            <div className="flex min-h-0 min-w-0 gap-2 overflow-hidden group-dc-hover/product:overflow-visible" onClick={(event) => event.stopPropagation()}>
              <Button variant={unlock ? 'expressive' : 'primary'} icon={unlock ? 'nitro-wheel' : undefined} size="md" className="min-w-0 flex-1" aria-label={`${actionLabel(action)}, ${productLabel}`} loading={loading} disabled={disabled} onClick={() => onAction ? onAction(variant?.label) : onClick?.()}><ProductCardAction {...action} /></Button>
              {showGift && <Button variant="primary" size="md" icon="gift" label="Send a gift" aria-label={`Send a gift, ${productLabel}`} onClick={onGift} />}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

const SKELETON_PULSE = 'motion-safe:animate-[dc-product-skeleton_2s_ease-in-out_infinite_alternate_backwards] nth-of-type-[5n+2]:[animation-delay:.4s] nth-of-type-[5n+3]:[animation-delay:.8s] nth-of-type-[5n+4]:[animation-delay:1.2s] nth-of-type-[5n+5]:[animation-delay:1.6s]';

export function ProductCardSkeleton({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div aria-hidden className={cn(CARD, 'flex-col items-start justify-end gap-2 p-4 *:h-6 *:rounded-[4px] *:bg-dc-icon-muted *:opacity-10', SKELETON_PULSE, className)} {...props}>
      <span className="w-3/5" />
      <span className="w-2/5" />
    </div>
  );
}

export interface ProductCardActionProps extends Pick<ProductCardPriceProps, 'price' | 'orbPrice' | 'insufficientOrbs' | 'state' | 'nitro'> {
  /** Set this to false to edit the profile instead of applying an acquired item. */
  canUseNow?: boolean;
  /** Your own text, in place of the one it writes from the price. */
  label?: string;
}

function actionLabel({ label, price, orbPrice, insufficientOrbs, state, nitro, canUseNow = true }: ProductCardActionProps) {
  if (label) return label;
  if (state === 'owned') return canUseNow ? 'Use Now' : 'Edit User Profile';
  if (state === 'nitro' && !nitro) return 'Unlock with Nitro';
  if (state === 'free' || state === 'nitro') return 'Add to your collection';
  if (state) return 'View Details';
  if (insufficientOrbs) return price && orbPrice !== undefined ? 'Payment Options' : 'View Details';
  if (orbPrice === undefined) return price === undefined ? 'View Details' : `Buy for ${price}`;
  return `Redeem ${orbPrice} Orbs`;
}

export function ProductCardAction(props: ProductCardActionProps) {
  const { orbPrice, label, state, insufficientOrbs } = props;
  if (label || state || insufficientOrbs || orbPrice === undefined) return actionLabel(props);
  return <span className="flex items-center gap-1">Redeem <Icon name="orbs" size={18} /> {orbPrice}</span>;
}
