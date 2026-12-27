import type { ComponentProps, ReactNode } from 'react';
import { cn } from '#utils';
import { Emoji } from '#components/emoji';
import { Icon, type IconName } from '#components/icon';

const SIZES = {
  xs: { box: 'min-h-6 gap-1 rounded-[4px] px-2 text-[12px]/[16px]', removable: 'pr-1', icon: 12, image: 'size-3', remove: 'h-full' },
  sm: { box: 'min-h-[30px] gap-1 py-1 rounded-[4px] px-2 text-[14px]/[18px]', removable: 'pr-1', icon: 16, image: 'size-3', remove: 'h-full' },
  md: { box: 'min-h-10 gap-2 py-1 rounded-[8px] px-3 text-[16px]/[20px]', removable: 'pr-2', icon: 18, image: 'size-4', remove: 'h-[calc(100%-8px)]' },
} as const;

export interface TagProps {
  /** Its height: 24, 30 or 40 pixels. */
  size?: keyof typeof SIZES;
  /** `filter` has round ends. */
  variant?: 'filter';
  /** An icon before the text. */
  icon?: IconName;
  /** An emoji before the text, or the URL of a custom one. */
  emoji?: string;
  /** The URL of a round picture before the text. */
  avatar?: string;
  /** The URL of a picture before the text that is not cut round. */
  image?: string;
  /** Any CSS color for a dot before the text, as on the tag of a role. */
  color?: string;
  /** Draws it in the color of a chosen tag. */
  selected?: boolean;
  /** Dims it. Its buttons cannot be clicked. */
  disabled?: boolean;
  /** Cuts off a long text at the width of the row, as in a [Select](/components/select). */
  truncated?: boolean;
  /** In a [Tag Group](/components/tag-group), the tag itself is a focusable grid row. */
  role?: 'row';
  /** The tab order of the tag or its button. With `onRemove` alone, that is the remove button. */
  tabIndex?: number;
  /** Makes the tag a button and is called by a click on it. */
  onClick?: ComponentProps<'button'>['onClick'];
  /** Called by the remove button, shown only when this is set. */
  onRemove?: () => void;
  /** Classes for the outer element. */
  className?: string;
  /** The text of the tag. */
  children: string;
}

export function Tag({ size = 'md', variant, icon, emoji, avatar, image, color, selected, disabled, truncated, role, tabIndex, onClick, onRemove, className, children }: TagProps) {
  const { box, removable, icon: iconSize, image: imageSize, remove } = SIZES[size];
  const content: ReactNode = (
    <>
      {icon && <Icon name={icon} size={iconSize} />}
      {emoji && <Emoji value={emoji} className="size-[1em] shrink-0" />}
      {avatar && <img src={avatar} alt="" className={cn('shrink-0 rounded-full bg-black object-cover', imageSize)} />}
      {image && <img src={image} alt="" className={cn('shrink-0 object-contain', imageSize)} />}
      {color && <span className={cn('shrink-0 rounded-full border border-dc-text-strong', imageSize)} style={{ backgroundColor: color }} />}
      <span className={cn('font-normal', truncated && 'truncate')}>{children}</span>
    </>
  );
  const look = cn(
    'inline-flex items-center border border-dc-control-secondary-border bg-dc-control-secondary-background font-dc whitespace-nowrap text-dc-control-secondary-text transition-colors duration-50 ease-in hover:duration-150 hover:ease-out',
    box,
    truncated && 'max-w-full min-w-0',
    onRemove && removable,
    variant === 'filter' && 'rounded-full',
    selected && 'border-dc-togglebutton-border-selected bg-dc-togglebutton-background-selected',
    onClick && !disabled && [
      'cursor-pointer active:border-dc-togglebutton-border-selected active:bg-dc-control-secondary-background-active',
      selected ? 'hover:bg-dc-togglebutton-background-selected-hover active:bg-dc-togglebutton-background-selected-active' : 'hover:bg-dc-control-secondary-background-hover',
    ],
    disabled && 'cursor-not-allowed opacity-50',
  );
  if (!role && onClick && !onRemove) {
    return (
      <button type="button" aria-pressed={selected} disabled={disabled} tabIndex={tabIndex} className={cn(look, 'outline-offset-1 outline-dc-border-focus focus-visible:outline-1', className)} onClick={onClick}>
        {content}
      </button>
    );
  }
  const removeButton = onRemove && (
    <button
      type="button"
      aria-label={`Remove ${children}`}
      disabled={disabled}
      tabIndex={!role && onClick ? -1 : tabIndex}
      className={cn('relative flex aspect-square shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-transparent text-dc-icon transition-colors duration-50 ease-in enabled:hover:duration-150 enabled:hover:ease-out -outline-offset-1 outline-dc-border-focus focus-visible:outline-2 enabled:hover:border-dc-control-icon-only-border-hover enabled:hover:bg-dc-control-icon-only-background-hover disabled:cursor-not-allowed disabled:opacity-50', remove)}
      onClick={(event) => {
        if (role) event.stopPropagation();
        onRemove();
      }}
    >
      <Icon name="x-small" size={iconSize} />
    </button>
  );
  if (role) {
    return (
      <span
        role={role}
        aria-label={children}
        aria-selected={onClick ? selected : undefined}
        aria-disabled={disabled || undefined}
        aria-description={onRemove && !disabled ? 'Press Delete to remove tag.' : undefined}
        tabIndex={tabIndex}
        className={cn(look, 'outline-offset-1 outline-dc-border-focus focus-visible:outline-1', className)}
        onClick={disabled ? undefined : onClick}
      >
        <span role="gridcell" className="contents">{content}{removeButton}</span>
      </span>
    );
  }
  return (
    <span
      tabIndex={onClick || onRemove || disabled ? undefined : tabIndex}
      className={cn(look, 'outline-offset-1 outline-dc-border-focus focus-visible:outline-1', onClick && 'relative has-[[aria-pressed]:focus-visible]:outline-1', className)}
    >
      {onClick ? (
        <button type="button" aria-pressed={selected} disabled={disabled} tabIndex={tabIndex} className="flex min-w-0 cursor-[inherit] items-center gap-[inherit] outline-none after:absolute after:inset-0" onClick={onClick}>
          {content}
        </button>
      ) : content}
      {removeButton}
    </span>
  );
}
